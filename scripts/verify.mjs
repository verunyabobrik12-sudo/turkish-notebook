import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {createPreviewServer} from './preview.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const qa=path.join(root,'qa');await fs.mkdir(qa,{recursive:true});
const links=path.join(process.env.LOCALAPPDATA,'ms-playwright/.links');
let core;
for(const name of await fs.readdir(links)){const candidate=(await fs.readFile(path.join(links,name),'utf8')).trim();try{await fs.access(path.join(candidate,'index.mjs'));core=candidate;break;}catch{}}
if(!core)throw new Error('Installed playwright-core not found; no packages were installed.');
const {chromium}=await import(pathToFileURL(path.join(core,'index.mjs')).href);
const remote=process.env.TURKISH_VERIFY_URL?.replace(/\/$/,'');
const server=remote?null:createPreviewServer();if(server)await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin=remote||`http://127.0.0.1:${server.address().port}`;
let browser;
const errors=[],checks=[];
function checked(name){checks.push(name);console.log('OK '+name);}
try{
 browser=await chromium.launch({headless:true,channel:'msedge'});
 const context=await browser.newContext({viewport:{width:1440,height:1040},deviceScaleFactor:1});
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
 async function go(hash){await page.goto(origin+'/'+hash);await page.waitForSelector('main h1');}
 async function noOverflow(label){assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`Horizontal overflow: ${label}`);}
 await go('#start');await page.locator('.intro-illustration img').evaluate(img=>img.decode());await noOverflow('desktop start');await page.screenshot({path:path.join(qa,'desktop-start.png'),fullPage:true});checked('Plain course first page and generated illustration');
 for(const section of ['#dialogues/1','#sounds','#grammar','#practice','#dictionary','#notes','#sources']){await go(section);assert((await page.locator('main').innerText()).length>150);await noOverflow(section);}
 checked('Every section renders without horizontal overflow');
 for(let id=1;id<=8;id++){await go('#dialogues/'+id);await page.locator('audio').evaluate(audio=>audio.load());await page.waitForFunction(()=>{const a=document.querySelector('audio');return Number.isFinite(a.duration)&&a.duration>0;},{timeout:15000});if(await page.locator('.dialogue-art').count())await page.locator('.dialogue-art').evaluate(img=>img.decode());if(id===1){await page.getByText('Открыть реплики',{exact:true}).click();assert(await page.getByText('Benim adım Murat, sizin adınız ne?',{exact:true}).isVisible());await page.locator('select[data-rate]').selectOption('0.75');assert.equal(await page.locator('audio').evaluate(a=>a.playbackRate),.75);await page.screenshot({path:path.join(qa,'desktop-dialogue.png'),fullPage:true});}}
 checked('All eight recordings have duration; transcript and playback speed work');
 await go('#grammar');await page.locator('#stem-select').selectOption('ünlü');assert(await page.locator('#stem-table').getByText('ünlüyüm',{exact:true}).isVisible());await page.locator('[data-object="0"]').click();assert(await page.getByText('Bu kalem.',{exact:true}).isVisible());await page.screenshot({path:path.join(qa,'desktop-grammar.png'),fullPage:true});checked('Conjugation selector and illustrated object reveal');
 await go('#dictionary');await page.locator('#dictionary-search').fill('ковёр');assert.equal(await page.locator('.dictionary-list dt').count(),1);assert.equal(await page.locator('.dictionary-list dt').innerText(),'halı');await page.locator('#toggle-translations').click();assert.equal(await page.locator('.dictionary-list dd').evaluate(el=>getComputedStyle(el).visibility),'hidden');checked('Dictionary search and translation hiding');
 await go('#notes');const note='Моя проверочная заметка: iyiyim, sağlık.';await page.locator('#notes-text').fill(note);await page.reload();await page.waitForSelector('#notes-text');assert.equal(await page.locator('#notes-text').inputValue(),note);await page.locator('#font-toggle').click();await page.reload();await page.waitForSelector('body.large-text');checked('Notes and text size survive reload');await page.locator('#font-toggle').click();
 await go('#practice/listen');for(const answer of [1,0,1,1]){await page.locator(`input[name="choice"][value="${answer}"]`).check();await page.locator('#check-answer').click();assert(await page.locator('#answer-feedback').getByText('Верно',{exact:true}).isVisible());await page.locator('#next-question').click();}assert(await page.getByText('На этом всё',{exact:true}).isVisible());assert.equal(await page.locator('#answer-form').count(),0);checked('Listening module ends after four questions');
 async function inputModule(id,answers,wrongLast=false){await go('#practice/'+id);for(let i=0;i<answers.length;i++){await page.locator('#answer-input').fill(answers[i]);await page.locator('#check-answer').click();const expected=wrongLast&&i===answers.length-1?'Сравни с ответом':'Верно';assert(await page.locator('#answer-feedback').getByText(expected,{exact:true}).isVisible(),`${id} ${i+1}`);await page.locator('#next-question').click();}assert(await page.getByText('На этом всё',{exact:true}).isVisible());}
 await inputModule('reply',['Ben de memnun oldum.','Güle güle!','Benim adım Veronika','Nasılsınız?','Teşekkür ederım'],true);assert.equal(await page.evaluate(()=>window.TurkishNotebook.getState().exercises.reply.answers.r5),'review');assert.equal(await page.evaluate(()=>window.TurkishNotebook.normalize('İYİYİM!')),'iyiyim');checked('Written answers accept punctuation and Turkish case, distinguish dotted i');
 await go('#practice/plural');await page.locator('#answer-input').fill('kaleml');await page.locator('[data-char="i"]').click();assert.equal(await page.locator('#answer-input').inputValue(),'kalemli');checked('Turkish keyboard inserts a character into the answer field');
 await inputModule('plural',['kalemler','masalar','silgiler','halılar','gözlükler','saatler']);checked('All illustrated plural questions and exception saatler');
 await inputModule('suffix',['öğretmenim','doktorsun','avukatız','öğretmensiniz','ünlüyüm','doktor']);checked('Personal endings and accepted singular predicate with onlar');
 await go('#practice/order');for(let i=0;i<6;i++)await page.locator(`[data-order="${i}"]`).click();await page.locator('#check-order').click();assert(await page.getByText('Верно, разговор собран',{exact:true}).isVisible());assert.equal(await page.locator('[data-order]').count(),0);checked('Dialogue ordering and finite completion');
 await go('#practice/vowels');for(const letter of ['i','a','ö','ı','ü','o','e','u'])await page.locator(`input[name="vowel-${letter}"][value="${'aıou'.includes(letter)?'back':'front'}"]`).check();await page.locator('#check-sort').click();assert(await page.getByText('8 из 8 верно',{exact:true}).isVisible());assert.equal(await page.evaluate(()=>Object.values(window.TurkishNotebook.getState().exercises).filter(x=>x.complete).length),6);checked('Vowel sorting and progress across all six modules');
 await page.setViewportSize({width:390,height:844});for(const hash of ['#start','#dialogues/6','#sounds','#grammar','#practice','#practice/plural','#dictionary','#notes']){await go(hash);await noOverflow('mobile '+hash);}await go('#start');await page.screenshot({path:path.join(qa,'mobile-start.png'),fullPage:true});await go('#practice/plural');await page.screenshot({path:path.join(qa,'mobile-exercise.png'),fullPage:true});checked('Mobile layout at 390 px across all sections');
 await page.setViewportSize({width:320,height:720});for(const hash of ['#start','#dialogues/1','#grammar','#practice/order','#practice/vowels','#dictionary']){await go(hash);await noOverflow('small mobile '+hash);}checked('Small-screen layout at 320 px');
 assert.deepEqual(errors,[],'Browser errors');checked('No browser JavaScript errors or failed resources');
 const report={checkedAt:new Date().toISOString(),origin,checks,errors,site:'appgprj_6b12ba2c32a481918a6ed6e36d9e95d4'};await fs.writeFile(path.join(qa,'report.json'),JSON.stringify(report,null,2));
 console.log(JSON.stringify({passed:checks.length,screenshots:qa}));
}finally{if(browser)await browser.close();if(server)await new Promise(resolve=>server.close(resolve));}
