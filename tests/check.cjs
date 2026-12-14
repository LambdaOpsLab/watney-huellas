// Prueba local del HTML estático. No usa red ni instala paquetes.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'..','docs','index.html'),'utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(t=>t[1]);
assert.equal(ids.length,new Set(ids).size);
for(const [,ref] of html.matchAll(/href="#([^"]+)"/g))assert(ids.includes(ref),ref);
assert(!/localStorage|sessionStorage|fetch\(|sendBeacon|XMLHttpRequest|active_ms|WATNEY-Huellas-M0.json|\.sqlite|indexedDB|document\.cookie/i.test(html));
assert(!/<(?:script|iframe|link|img)[^>]+(?:src|href)="https?:/i.test(html));
const code=html.split('<script>')[1].split('</script>')[0];
const canvas={fillRect(){},strokeRect(){},save(){},restore(){},translate(){},scale(){},createRadialGradient(){return{addColorStop(){}}}};
const elements=Object.fromEntries(ids.map(id=>[id,{style:{},setAttribute(n,v){this[n]=v},getContext(){return canvas},showModal(){this.open=true},close(){this.open=false},setPointerCapture(){}}]));
const table=[...html.split('<tbody>')[1].split('</tbody>')[0].matchAll(/<td>(\d+)<\/td><td>(\d+)<\/td><td>(Llegó|Falló)<\/td>/g)].map(m=>m.slice(1));
assert.equal(table.length,8);
const context=vm.createContext({document:{getElementById:id=>elements[id]},assert,table,console});
vm.runInContext(code,context,{timeout:5000});
vm.runInContext(`
let count=0,line=0;
for(let a of [0,1])for(let b of [0,1])for(let c of [0,1]){
 $('a'+a).onclick();$('b'+b).onclick();$('c'+c).onclick();
 assert.equal(sim.sectors.length,3);
 const end=sim.sectors[2].end;
 assert.equal(end.status,a&&!b&&!c?'agotado':'salida');
 assert.equal(sim.sectors[0].end.air,2);
 const row=table[line++];
 assert.equal(+row[0],sim.total);assert.equal(+row[1],end.air);assert.equal(row[2],end.status==='salida'?'Llegó':'Falló');
 for(let j=0;j<3;j++){
  $('t'+j).onclick();for(let i=0;i<sim.sectors[j].states.length;i++){$('progress').oninput({target:{value:i}});count++}
 }
 $('openGame').onclick();
 for(let j=0;j<3;j++){
  for(const key of routes[j][bits[j]])$('go'+key).onclick();
  assert.equal(playerState.air,sim.sectors[j].end.air);
  if(j<2)$('playNext').onclick()
 }
 assert.equal(totalSteps,sim.total);assert.equal(playerState.status,end.status);
 $('closeGame').onclick()
}
$('reset').onclick();assert.equal(sim.total,46);assert.equal(sim.bonus,2);assert.equal(count,351);
$('openGame').onclick();$('goO').onclick();assert.equal(totalSteps,0);
play.onkeydown({key:'ArrowRight',preventDefault(){}});assert.equal(totalSteps,1);
gameMap.onpointerdown({isPrimary:true,clientX:50,clientY:20,pointerId:1});
gameMap.onpointerup({clientX:80,clientY:20,pointerId:1});assert.equal(totalSteps,2);
$('playReset').onclick();assert.equal(totalSteps,0);
console.log('OK · 8 rutas, 351 posiciones y 8 partidas. DOM y lienzo simulados.');
`,context,{timeout:15000})
