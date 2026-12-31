import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const [dir,phase]=process.argv.slice(2);
assert(dir && process.execArgv.includes('--localstorage-file='+path.join(dir,'isolated.db')));
const fp=n=>path.join(dir,n);
const check=(label,actual,expected)=>{assert.deepEqual(actual,expected,label);console.log('PASS '+label)};
const xmlPython=`
import xml.etree.ElementTree as ET,sys,json
def obj(e):
 return [e.tag.split('}')[-1],{k.replace('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}','r:'):v for k,v in e.attrib.items()},''.join(e.itertext()),list(map(obj,e))]
print(json.dumps(obj(ET.fromstring(sys.stdin.buffer.read()))))
`;
// DOMParser substitute for Node. Only the element-name selectors used by readSheet.
class XMLNode {
 constructor([tag,attrs,text,kids]){this.tag=tag;this.attrs=attrs;this.textContent=text;this.kids=kids.map(x=>new XMLNode(x))}
 getAttribute(k){return this.attrs[k]??null}
 querySelectorAll(t){return this.kids.flatMap(c=>c.tag===t?[c]:c.querySelectorAll(t))}
 querySelector(t){return this.querySelectorAll(t)[0]??null}
}
class DOMParser{
 parseFromString(s){return new XMLNode(JSON.parse(execFileSync(process.env.CG_PYTHON,['-B','-c',xmlPython],{input:s,encoding:'utf8'})))}
}
const folder={name:'Atelier fictif',year:2026};
const id=JSON.stringify(['atelier fictif',2026]);
if(phase==='import'){
 assert.equal(localStorage.length,0);
 localStorage.cgFolders=JSON.stringify([folder,{name:'Autre',year:2026}]);
 localStorage.cgSelected=id;
 localStorage.setItem('cg13:["autre",2026]:capgestion','témoin');
}
const elements=new Map();
function el(key){
 if(!elements.has(key))elements.set(key,{value:key==='period'?'-1':key==='limit'?'50000':'',innerHTML:'',textContent:'',selectedIndex:0,hidden:false,classList:{toggle(){}},showModal(){this.open=true},close(){this.open=false},scrollIntoView(){},dataset:{}});
 return elements.get(key);
}
const document={getElementById:el,querySelectorAll:q=>Array.from({length:q==='nav button'?6:4},(_,i)=>el(q+i))};
let download,reloads=0;
const alerts=[];
const context=vm.createContext({document,window:{scrollTo(){}},location:{reload(){reloads++}},localStorage,alert:x=>alerts.push(x),console,DOMParser,TextDecoder,Blob,Response,DecompressionStream,TransformStream,URL:{createObjectURL:b=>{download=b;return 'blob:test'}},setTimeout(){}});
const run=s=>vm.runInContext(s,context);
run(fs.readFileSync('index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1]);
const snap=()=>JSON.parse(run('JSON.stringify(snapshot())'));
const file=n=>new File([fs.readFileSync(fp(n))],n);
async function load(key,n){
 const target={files:[file(n)],value:n};
 await el(key).onchange({target});
 assert.equal(target.value,'');
}
const backup='saved.json';
const saved=()=>JSON.parse(fs.readFileSync(fp(backup),'utf8'));
check('dossier actif '+phase,snap().company,folder.name);
if(phase==='import'){
 for(const name of ['budget.xlsx','shared.xlsx']){
  await load('file',name);
  assert.equal(el('error').textContent,'');
  const inputs=[...el('edit').innerHTML.matchAll(/value="([^"]*)"/g)].map(m=>m[1]);
  assert.equal(inputs.length,96);
  el('edit').rows=[{},...Array.from({length:12},(_,i)=>({querySelectorAll:()=>inputs.slice(i*8,i*8+8).map(value=>({value}))}))];
  run('save()');
  check('budget '+name,snap().budget[0],[25000.25,26000,10000,10750,1000,1200,4000,3700]);
 }
 await load('file','formula.xlsx');
 check('formule refusée',el('error').textContent.includes('formules'),true);
 for(const name of ['journal.xlsx','mac.xlsx']){
  await load('ledgerfile',name);
  assert.equal(el('lerror').textContent,'');
  check('date '+name,el('raw').value.split('\n')[1].split(';')[0],'2026-01-02');
  run('applyLog()');
  assert.equal(el('lerror').textContent,'');
  check('journal '+name,run('ledger.length'),8);
 }
 await load('balFile','balance.xlsx');run('applyBal()');
 check('bilan et résultat en centimes',JSON.parse(run('JSON.stringify([bal.assets,bal.net])')),[1180000,180000]);
 run("update14(b=>{b.opening=40000;b.people.push({kind:'Client',name:'Contact fictif',info:'',address:'',ice:''})})");
 document.createElement=()=>({click(){this.clicked=true}});
 run('exportBackup()');
 fs.writeFileSync(fp(backup),await download.text());
 check('JSON exporté conforme',saved(),snap());
 const orig=saved();
 run("data[0][0]=99;currentStore().setItem('capgestion',JSON.stringify(data));$('raw').value=rawLog.replace('AC001','TEST');applyLog();$('balInput').value=balraw.replace('Banque','Banque modifiée');applyBal();update14(b=>{b.opening=-15000;b.people=[]})");
 for(const k of ['budget','journal','balance','business'])check('modification '+k,JSON.stringify(orig[k])!==JSON.stringify(snap()[k]),true);
 fs.writeFileSync(fp('changed.json'),JSON.stringify(snap()));
}else if(phase==='modified'){
 const changed=JSON.parse(fs.readFileSync(fp('changed.json')));
 check('modifications relues dans un autre processus',snap(),changed);
 fs.writeFileSync(fp('bad.json'),JSON.stringify({...saved(),company:'Autre'}));
 await load('restoreFile','bad.json');
 check('autre entreprise refusée',alerts.pop()?.includes('Entreprise différente'),true);
 check('refus sans mutation',snap(),changed);
 await load('restoreFile',backup);
 check('prévisualisation',el('restoreDialog').open,true);
 check('aucune mutation avant confirmation',snap(),changed);
 run('commitBackup()');check('rechargement demandé',reloads,1);
}else{
 check('restauration exacte après réouverture du stockage',snap(),saved());
 check('trésorerie restaurée en centimes',run('audit14(business).cash'),40000);
}
check('autre dossier intact '+phase,localStorage.getItem('cg13:["autre",2026]:capgestion'),'témoin');
assert.deepEqual(alerts,[]);
