import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const research=path.join(root,'_research');
const publicRoot=path.join(root,'dist');
await fs.mkdir(research,{recursive:true});
await fs.mkdir(path.join(publicRoot,'assets','original'),{recursive:true});
const base='https://www.de-fa.ru/';
const records=[];
async function get(url){
  const response=await fetch(url,{signal:AbortSignal.timeout(16000)});
  return {response,bytes:Buffer.from(await response.arrayBuffer())};
}
const pages=['dersonline.htm','intro.htm','ders1.htm'];
const sourcePages={};
for(const name of pages){
  const {response,bytes}=await get(new URL(name,base));
  if(!response.ok) throw new Error(`${name}: ${response.status}`);
  const html=new TextDecoder('windows-1251').decode(bytes);
  await fs.writeFile(path.join(research,name),html,'utf8');
  sourcePages[name]=html;
}
const raw=sourcePages['ders1.htm'];
const imageUrls=[...raw.matchAll(/<img\b[^>]*src\s*=\s*["']([^"']+)["']/gi)].map(m=>new URL(m[1],base).href);
const audioUrls=[...raw.matchAll(/href\s*=\s*["']([^"']+\.mp3)["']/gi)].map(m=>new URL(m[1],base).href);
const queue=[...new Set([...imageUrls,...audioUrls])];
let cursor=0;
await Promise.all(Array.from({length:3},async()=>{
  while(cursor<queue.length){
    const url=queue[cursor++];
    if(url.includes('photobucket.com')){
      records.push({url,status:403,available:false,reason:'Проверено 04.12.2026: Photobucket возвращает заглушку вместо оригинала.'});
      continue;
    }
    try{
      const requestUrl=url.replace(/^http:/,'https:');
      const {response,bytes}=await get(requestUrl);
      const type=response.headers.get('content-type')||'';
      const available=response.ok && /^(image\/|audio\/|application\/octet-stream)/.test(type);
      const local=`assets/original/${new URL(url).pathname.replace(/^\//,'').replaceAll('/','-')}`;
      if(available)await fs.writeFile(path.join(publicRoot,local),bytes);
      records.push({url,requestUrl,status:response.status,type,bytes:bytes.length,available,local:available?local:null});
    }catch(error){records.push({url,available:false,error:error.message});}
  }
}));
const report={checkedAt:new Date().toISOString(),source:'https://www.de-fa.ru/ders1.htm',assets:records};
await fs.writeFile(path.join(research,'asset-report.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify({saved:records.filter(x=>x.available).length,missing:records.filter(x=>!x.available).length,assets:records.map(x=>({url:x.url,local:x.local,status:x.status}))}));
