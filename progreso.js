'use strict';
// Únicos datos persistentes: tres puntos de lectura y una máscara de finales leídos.
const progreso=(()=>{
 const key='ada.pantalla.v2', packaged=document.documentElement.dataset.edition==='scorm';
 let api,online=false,temp=false,closed=false,issue=false,raw='',committed=false;
 function find(w){
   for(let i=0;i<12 && w;i++){
     try{if(w.API?.LMSInitialize)return w.API;if(w===w.parent)break;w=w.parent}catch{break}
   }
 }
 const call=(name,...args)=>String(api[name](...args));
 const ok=(name,...args)=>call(name,...args)==='true';
 try{
   if(packaged){
     api=find(window)||find(window.opener);
     online=!!api && ok('LMSInitialize','');
     if(!online)throw Error();
     temp=['browse','review'].includes(call('LMSGetValue','cmi.core.lesson_mode'));
     raw=call('LMSGetValue','cmi.suspend_data');
     committed=['completed','passed'].includes(call('LMSGetValue','cmi.core.lesson_status'));
   }else raw=localStorage.getItem(key);
 }catch{issue=true}
 let data={v:4,p:[0,0,0],done:0};
 if(raw)try{
   const d=JSON.parse(raw);
   if(d.v===1){d.v=2;d.p=[0,0,0]}
   if(d.v===2){d.v=3;d.p[0]=0}
   if(d.v===3){d.v=4;d.p[1]=0;d.p[2]=0}
   if(d.v!==4||!Array.isArray(d.p)||d.p.length!==3||!d.p.every(n=>Number.isInteger(n)&&n>=0&&n<=4)||!Number.isInteger(d.done)||d.done<0||d.done>7)throw Error();
   data={v:4,p:d.p,done:d.done};
 }catch{temp=true;issue=true}
 if(committed)data.done=7;
 function save(){
   if(closed||temp)return !issue;
   const body=JSON.stringify(data);
   try{
     if(!packaged)localStorage.setItem(key,body);
     else{
       if(!online)throw Error();
       const complete=committed||data.done===7;
       const write=(k,v)=>{if(!ok('LMSSetValue','cmi.'+k,v))throw Error()};
       write('suspend_data',body);
       if(!committed)write('core.lesson_status',complete?'completed':'incomplete');
       write('core.exit',complete?'':'suspend');
       if(!ok('LMSCommit',''))throw Error();
       committed=complete;
     }
     issue=false;
   }catch{issue=true}
   return !issue;
 }
 function close(force=false){
   if(closed)return true;
   if(!save()&&!force)return false;
   if(online)try{if(!ok('LMSFinish','')&&!force)return false}catch{if(!force)return false}
   closed=true;return true;
 }
 function status(){
   return issue?'Sin guardado disponible':temp?'Vista temporal':packaged?'Progreso en el aula virtual':'Progreso en este dispositivo';
 }
 window.addEventListener('pagehide',e=>{if(e.persisted)save();else close(true)});
 return {data,save,close,status,packaged};
})();
