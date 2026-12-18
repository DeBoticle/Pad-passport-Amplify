const fs=require('fs');
const {JSDOM}=require('/home/hatch/workspace/cross-test/node_modules/jsdom');
const html=fs.readFileSync(process.env.HOME+'/workspace/pad-passport-amplify/public/index.html','utf8');
const errors=[];
const vc=new (require('/home/hatch/workspace/cross-test/node_modules/jsdom').VirtualConsole)();
vc.on('jsdomError',e=>errors.push('jsdomError: '+(e.detail&&e.detail.message||e.message)));
vc.on('error',m=>errors.push('console: '+m));
const dom=new JSDOM(html,{runScripts:'dangerously',url:'file:///pad-passport.html',pretendToBeVisual:true,virtualConsole:vc,
 beforeParse(w){ w.URL.createObjectURL=()=>'blob:mock'; w.URL.revokeObjectURL=()=>{}; w.alert=()=>{}; w.confirm=()=>true; w.prompt=()=>'test';
  w.HTMLCanvasElement.prototype.getContext=()=>new Proxy({},{get:(t,p)=>p==='canvas'?{}:(()=>({width:10})),set:()=>true});
  w.navigator.clipboard={writeText:async()=>{}}; w.scrollTo=()=>{}; w.HTMLElement.prototype.scrollIntoView=()=>{};
 }});
const w=dom.window,d=w.document;
setTimeout(()=>{
 const btns=[...d.querySelectorAll('button')];
 console.log('buttons in DOM',btns.length);
 let fired=0,blocked=0,err=0; const log=[];
 btns.forEach((b,i)=>{
   const label=(b.textContent||'').trim().slice(0,50)||b.id||'(no label)';
   const before=errors.length;
   try{ b.click(); if(errors.length>before){err++;log.push('ERROR '+(i+1)+' '+label+' :: '+errors[errors.length-1].slice(0,160));} else {fired++;} }
   catch(e){err++;log.push('THROW '+(i+1)+' '+label+' :: '+e.message.slice(0,160));}
 });
 console.log('FIRED',fired,'ERROR',err);
 log.forEach(l=>console.log(l));
 console.log('page errors total',errors.length);
 errors.slice(0,15).forEach(e=>console.log('ERR:',e.slice(0,200)));
 console.log('body text chars',d.body.textContent.length);
 console.log('h1/h2:',[...d.querySelectorAll('h1,h2')].map(h=>h.textContent.trim()).slice(0,20).join(' | '));
},800);
