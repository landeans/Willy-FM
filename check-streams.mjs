// Prueba cada enlace de stations.js. Si alguno falla, escribe report.md.
import fs from 'fs';
const STATIONS=new Function(fs.readFileSync('stations.js','utf8')+';return STATIONS')();
const items=[];
for(const s of STATIONS){items.push(s);(s.locales||[]).forEach(l=>items.push(l))}
async function ok(url){const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
try{const r=await fetch(url,{signal:c.signal,headers:{'User-Agent':'Mozilla/5.0'}});if(!r.ok)return 'HTTP '+r.status;
if(url.includes('.m3u8')){const x=await r.text();return x.includes('#EXTM3U')?null:'lista no válida'}
const rd=r.body.getReader(),{value}=await rd.read();await rd.cancel();return value&&value.length?null:'sin datos'}
catch(e){return 'error: '+(e.name==='AbortError'?'tiempo agotado':e.message)}finally{clearTimeout(t)}}
const bad=[];
for(const s of items){for(const k of ['stream','stream2']){if(!s[k])continue;const e=await ok(s[k]);console.log(s.n,k,e||'OK');
if(e&&k==='stream'&&!(s.stream2&&!(await ok(s.stream2))))bad.push(`- **${s.n}** (${k}): ${e}`)}}
if(bad.length)fs.writeFileSync('report.md','Estos enlaces no han respondido en la revisión semanal:\n\n'+bad.join('\n')+'\n\nNota: la revisión se hace desde servidores en EE. UU., así que una emisora con bloqueo geográfico puede salir como fallo aunque en España funcione.\n');
