import fs from 'node:fs/promises';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const generated='C:/Users/User/.codex/generated_images/01a24015-174d-7110-b6c5-ebe310fed9b6';
const mapping={
 greeting:'exec-199351f4-2972-4c8a-93c3-57ce77e598dd.png',
 gym:'exec-a4674909-8a9a-452e-8d54-710bd460fceb.png',
 bus:'exec-77f55aea-8a65-451b-a4c6-f74a1fa12e7f.png',
 objects:'exec-4b042782-f9fd-4dac-a3b0-7bfeec041e7b.png'
};
const extraFile=path.join(root,'_research','art-additions.json');
try{Object.assign(mapping,JSON.parse(await fs.readFile(extraFile,'utf8')));}catch{}
await fs.mkdir(path.join(root,'dist/assets/generated'),{recursive:true});
for(const [name,filename]of Object.entries(mapping)){
 const input=path.isAbsolute(filename)?filename:path.join(generated,filename);
 const output=path.join(root,'dist/assets/generated',name+'.webp');
 const result=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',input,'-quality','84',output],{encoding:'utf8',windowsHide:true});
 if(result.status!==0)throw new Error(`Image conversion failed for ${name}: ${result.stderr||result.error}`);
 console.log(`${name}: ${(await fs.stat(output)).size} bytes`);
}
