/* Hoe vaak geeft de app een uitslag die er niet is? Met verzonnen mensen en de echte code uit index.html.
   node tests/toeval.js proef 1 800 8 .3    proef zonder effect: begin, aantal, weken, hoe vaak je het normaal doet
   node tests/toeval.js week 4 500 .4 0     maand zonder verschil: begin, aantal, hoe hard dagen op elkaar lijken, hoeveel zwaarder 1 week was */
const laad=require('./app.js'),{toeval}=laad;const w=process.argv[2],z=+process.argv[3],N=+process.argv[4];
const A=laad('S,trialRes,mrep,add,today,mon');const{R,G}=toeval(z);const S=A.S;const clip=(v)=>Math.max(1,Math.min(5,Math.round(v)));
A.opDag(2026,12,31);
if(w==='proef'){const n=+process.argv[5];let y=0,k=0,few=0;for(let i=0;i<N;i++){S.days={};const st='2026-06-01',base=+process.argv[6];let e=0;const plan=Array.from({length:n/2},()=>R()<.5?'AB':'BA').join('');for(let d=0;d<n*7+2;d++){const id=A.add(st,d),W=plan[Math.floor(d/7)];e=.4*e+G()*.85;const dr=W==='A'?0:R()<base;S.days[id]={d:id,sleep:clip(3.4+e),energy:3,mood:3,tens:3,vk:true,rest:true,tag:dr?['Alcohol']:undefined}}
 S.conf={trial:null,parts:{}};A.vers();const r=A.trialRes({k:'alc',start:st,plan});if(r.same||r.few)k++;else if(r.yes)y++}console.log('proef',n,'weken, basis',process.argv[6],'geen uitslag',(k/N*100).toFixed(1)+'%','vals',(y/N*100).toFixed(1)+'%')}
else{let y=0,m=0;for(let i=0;i<N;i++){S.days={};S.conf={parts:{}};S.weeks={};S.months={};const q=+process.argv[5]||.4,ef=+process.argv[6]||0;const e={m:0,e:0,t:0};for(let d=1;d<32;d++){const id='2026-12-'+String(d).padStart(2,'0');const c=G()*.5;for(const k in e)e[k]=q*e[k]+(G()*.7+c)*Math.sqrt(1-q*q);const b=ef&&d>13&&d<21?-ef:0;S.days[id]={d:id,mood:clip(3.5+b+e.m),energy:clip(3.3+b+e.e),tens:clip(2.6-b-e.t),sleep:3,rest:true,vk:true}}
 A.vers();const r=A.mrep('2026-12');if(r.wv){y++;if(r.W.at(-1).w==='2026-12-14')m++}}console.log('week herhaling',process.argv[5],'effect',process.argv[6]||0,'getoond',(y/N*100).toFixed(1)+'%','juist',(m/N*100).toFixed(1)+'%')}
