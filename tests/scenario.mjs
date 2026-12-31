// Execute the real application script from index.html in a minimal DOM fixture.
// This exercises the calculation and event-handler code, not actual browser rendering.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script,'application script present');
const elements=new Map();
function element(id){
  if(!elements.has(id)) elements.set(id,{
    value:id==='period'?'-1':id==='limit'?'50000':id.match(/^s[0-3]$/)?'0':'',
    selectedIndex:0,innerHTML:'',textContent:'',hidden:false,disabled:false,
    classList:{toggle(){}},showModal(){this.open=true},close(){this.open=false},
    scrollIntoView(){},click(){},dataset:{}
  });
  return elements.get(id);
}
const nav=Array.from({length:6},(_,i)=>element('nav'+i));
const tabs=Array.from({length:4},(_,i)=>element('tab'+i));
const context=vm.createContext({document:{getElementById:element,querySelectorAll:q=>q==='nav button'?nav:tabs},window:{scrollTo(){}},localStorage:{},console,alert(){}});
vm.runInContext(script,context,{filename:'index.html'});
const evaluate=code=>vm.runInContext(code,context);
const eq=(label,code,expected)=>{assert.deepEqual(JSON.parse(JSON.stringify(evaluate(code))),expected,label);console.log('PASS '+label)};

// Nouveau scénario fictif de reproduction. Les dates des pièces sont des entrées de test.
eq('résultat net exemple (DH)','bal.net/100',160000);
evaluate(`
 const demo14=blank14();
 demo14.people.push({name:'Client fictif',kind:'Client',address:'',ice:'',info:''});
 demo14.docs.push({type:'Devis',client:0,buyer:{...demo14.people[0]},date:active.year+'-01-02',
   issuer:'',note:'',source:null,lines:[{label:'Prestation',qty:1,price:100000,rate:2000}]});
 business=demo14;
`);
eq('devis HT, TVA et TTC (DH)','Object.values(price14(business.docs[0].lines)).map(v=>v/100)',[1000,200,1200]);
eq('devis hors ventes','audit14(business).sales',0);
const mem=new Map();
context.localStorage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)};
context.prompt=()=>evaluate('business.docs[0].date');
evaluate('convert14(0)');
eq('facture TTC (DH)','audit14(business).sales/100',1200);
eq('trésorerie avant paiement','audit14(business).cash',0);
evaluate(`
 $('direction14').value='Encaissement';
 $('invoice14').value='1';pickInvoice();
 $('amount14').value='400';$('moveDate14').value=business.docs[1].date;
 $('memo14').value='Acompte fictif';saveMove({preventDefault(){}});
`);
eq('encaissement (DH)','audit14(business).received/100',400);
eq('reste dû (DH)','audit14(business).due[1]/100',800);
eq('trésorerie (DH)','audit14(business).cash/100',400);
