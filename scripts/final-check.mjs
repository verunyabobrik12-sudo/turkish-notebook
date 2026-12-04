import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {createPreviewServer} from './preview.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const file=path.join(root,'dist/app.js');let app=await fs.readFile(file,'utf8');app=app.replace('preload="none"','preload="metadata"');await fs.writeFile(file,app);
const links=path.join(process.env.LOCALAPPDATA,'ms-playwright/.links');let core;for(const name of await fs.readdir(links)){const candidate=(await fs.readFile(path.join(links,name),'utf8')).trim();try{await fs.access(path.join(candidate,'index.mjs'));core=candidate;break;}catch{}}
const {chromium}=await import(pathToFileURL(path.join(core,'index.mjs')).href);const server=createPreviewServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
try{browser=await chromium.launch({channel:'msedge',headless:true});const page=await browser.newPage({viewport:{width:1440,height:1040}});await page.goto(`http://127.0.0.1:${server.address().port}/#start`);await page.waitForFunction(()=>document.querySelector('audio')?.duration>0);const duration=await page.locator('audio').evaluate(a=>a.duration);assert(duration>0);console.log(JSON.stringify({initialAudioDuration:duration}));await page.locator('.intro-illustration img').evaluate(img=>img.decode());await page.screenshot({path:path.join(root,'qa/desktop-start.png'),fullPage:true});await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(root,'qa/mobile-start.png'),fullPage:true});}finally{await browser?.close();await new Promise(r=>server.close(r));}
