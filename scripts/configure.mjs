import fs from 'node:fs';
const p='quartz.config.ts'; let s=fs.readFileSync(p,'utf8');
function set(key,value){const re=new RegExp(`(${key}:\\s*)["'][^"']*["']`); if(!re.test(s))throw Error('No se encontró '+key); s=s.replace(re,(_,a)=>a+JSON.stringify(value));}
set('pageTitle','Portafolio N.º 2'); set('locale','es-ES');
const base=process.env.QUARTZ_BASE_URL; if(base) set('baseUrl',base);
fs.writeFileSync(p,s);
