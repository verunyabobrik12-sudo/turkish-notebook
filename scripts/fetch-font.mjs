import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dir=path.join(root,'dist/assets/fonts');await fs.mkdir(dir,{recursive:true});
const url='https://fonts.googleapis.com/css2?family=Golos+Text:wght@400..700&display=swap';
const r=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0 Chrome/130.0.0.0 Safari/537.36'},signal:AbortSignal.timeout(10000)});
if(!r.ok)throw new Error('Font stylesheet '+r.status);
let css=await r.text();const fonts=[...new Set([...css.matchAll(/https:\/\/fonts\.gstatic\.com\/[^)\s]+/g)].map(m=>m[0]))];
for(let i=0;i<fonts.length;i++){const response=await fetch(fonts[i],{signal:AbortSignal.timeout(10000)});if(!response.ok)throw new Error('Font download '+response.status);const filename=`golos-${i}.woff2`;await fs.writeFile(path.join(dir,filename),Buffer.from(await response.arrayBuffer()));css=css.replaceAll(fonts[i],filename);}
await fs.writeFile(path.join(dir,'fonts.css'),css);const license=await fetch('https://raw.githubusercontent.com/google/fonts/main/ofl/golostext/OFL.txt',{signal:AbortSignal.timeout(10000)});if(license.ok)await fs.writeFile(path.join(dir,'OFL-GolosText.txt'),await license.text());console.log('Self-hosted font files: '+fonts.length);
