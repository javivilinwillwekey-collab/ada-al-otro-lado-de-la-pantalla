'use strict';
(()=>{
const $=q=>document.querySelector(q),app=$('#app'),box=$('dialog'),data=progreso.data;
const sesiones=[];
let idx=-1;
const story=()=>historias[idx];
const icons={pause:'M8 5v14M16 5v14',play:'M6 4l13 8-13 8z',prev:'M20 12H4 M11 5l-7 7 7 7',
 menu:'M3 4h7v7H3z M14 4h7v7h-7z M3 15h7v6H3z M14 15h7v6h-7z',
 full:'M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6',
 next:'M4 12h16 M13 5l7 7-7 7', skip:'M5 5l10 7-10 7z M19 5v14',
 back:'M3 10h11a5 5 0 010 10h-3 M9 4l-6 6 6 6', close:'M5 5l14 14M19 5L5 19',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 info:'M12 22a10 10 0 110-20 10 10 0 110 20 M12 11v6 M12 7v.3',
 quit:'M10 3H4v18h6 M9 12h12 M16 7l5 5-5 5', check:'M4 12l5 5L20 6',
 chat:'M3 4h18v13H9l-5 4v-4H3z M7 9h10M7 12h6'
};
const el=(tag,cls='',str='')=>{let e=document.createElement(tag);e.className=cls;e.textContent=str;return e};
function icon(name){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 path.setAttribute('d',icons[name]);svg.append(path);return svg
}
function button(text,run,cls='btn',pic){
 const b=el('button',cls);if(pic)b.append(icon(pic));b.append(el('span','',text));b.onclick=run;return b
}
function status(){const p=el('small','status',progreso.status());if(p.textContent.startsWith('Sin '))p.classList.add('error');return p}
function focusTitle(){
 const t=app.querySelector('.scene')||app.querySelector('h1');t.tabIndex=-1;t.focus({preventScroll:true});window.scrollTo(0,0)
}
function modal(title,body,buttons=[]){

 box.replaceChildren(el('h2','',title));box.firstChild.id='dialogTitle';
 for(const item of body)box.append(typeof item==='string'?el('p','',item):item);
 const bar=el('div','modalbuttons');
 for(const [name,run] of buttons)bar.append(button(name,()=>{box.close();run()},'btn primary'));
 bar.append(button(buttons.length?'Cancelar':'Cerrar',()=>box.close()));
 box.append(bar);box.showModal();bar.lastChild.focus()
}
const help=()=>modal('Puedes parar cuando quieras',[
 'Elige una frase debajo del chat para enviarla. Abre Chats para cambiar de conversación. Puedes leer lo anterior deslizando el chat. Con teclado usa Tab y Entrar. Al salir, se guarda el capítulo. Las decisiones solo duran mientras la página siga abierta.',
 'Si algo de esto te está pasando, puedes decir «Me ha pasado algo en internet y necesito que me escuches». Díselo en privado a una persona adulta de confianza. Si no te ayuda, busca a otra.',
 'No tienes que enseñar ni reenviar imágenes íntimas para pedir ayuda. Si hay chantaje, no pagues ni envíes nada más.',
 'En España, el 017 de INCIBE orienta sobre problemas en internet. Si hay peligro inmediato, llama al 112.',
 'Los personajes son ficticios. Las noticias del cierre son reales. Solo se guarda el capítulo. Sin nota.'])
function exit(){
 if(!progreso.close()){modal('No se pudo confirmar el guardado',['Puedes seguir jugando y volver a intentarlo.'],[['Salir sin guardar',()=>{progreso.close(true);bye()}]]);return}
 bye()
}
function bye(){
 idx=-1;app.className='bye';
 app.replaceChildren(el('h1','','Hasta la próxima'),el('p','',progreso.packaged?'Puedes cerrar esta ventana y volver desde la actividad.':'Puedes cerrar esta ventana.'),button('Volver a abrir',()=>location.reload(),'btn primary'));focusTitle()
}
function header(playing){
 const head=el('header'),brand=el('div','brand');let mark=el('img');mark.src='marca.svg';mark.alt='';
 brand.append(mark,el('b','',playing?story().title:'Programa ADA'));head.append(brand);
 let nav=el('nav');
 if(playing)nav.append(button('Historias',menu,'btn','menu'),button('Saltar escena',()=>sesiones[idx].skip(),'btn','skip'));
 if(!playing)nav.append(status());
 nav.append(button('Ayuda',help,'btn','info'));
 if(document.fullscreenEnabled)nav.append(button('Pantalla completa',async()=>{
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
   catch{modal('Pantalla completa',['El visor no permite ampliar la ventana. Puedes usar el zoom del navegador.'])}
 },'btn only','full'));
 nav.append(button('Salir',()=>modal('¿Salir de la historia?',[idx>=0?'Al volver, podrás repetir este capítulo. Para cuidar tu privacidad, tus decisiones no se guardan.':'Al volver podrás retomar la historia.'],[['Guardar y salir',exit]]),'btn','quit'));
 head.append(nav);app.append(head)
}
function creditos(){
 const firma=el('div','firma');
 firma.append(el('small','','Creación y dirección pedagógica'),el('strong','',document.querySelector('meta[name=author]').content),el('span','','IES Santo Domingo · El Ejido, Almería'));
 modal('Autoría y créditos',[firma,
 'Al otro lado de la pantalla es una aventura gráfica del Programa ADA para trabajar la convivencia digital y la igualdad en 1.º y 2.º de ESO.',
 'Las historias son ficticias. Los casos de prensa que se comentan al final son reales y se resumen con palabras propias.',
 'Guion, ilustraciones y desarrollo con asistencia de herramientas de OpenAI.'
 ])
}
function avisos(){
 const details=historias.map(s=>{
  const p=el('p');p.append(el('strong','',s.title),el('br'),s.aviso);return p
 });
 modal('Avisos de contenido',[...details,'No se muestran imágenes explícitas. Puedes saltar una escena o volver al menú en cualquier momento.'])
}
function menu(){
 app.style.removeProperty('--tone');
 idx=-1;app.className='home';app.replaceChildren();header(false);
 const hero=el('div','hero'),heading=el('h1','','Al otro lado de la ');heading.append(el('em','','pantalla'));
 hero.append(heading,el('p','','Elige una historia. Lo que hagas en un móvil puede cambiar lo que ocurre en otro.'));app.append(hero);
 const list=el('section','covers');
 historias.forEach((s,i)=>{
   const done=!!(data.done&(1<<i)),resume=data.p[i]>0;
   const wrap=el('div','wrap'),card=el('button','cover');wrap.style.setProperty('--tone',s.color);
   let pic=el('div','coverPic');pic.style.setProperty('--i',i);
   const desc=el('div','desc'),hero=el('strong','',s.title);
   const act=el('div','act',resume?'Retomar':done?'Jugar otra vez':'Jugar');act.append(icon('next'));
   desc.append(hero,el('p','',s.hook),el('small','theme',s.about),act);card.append(pic,el('b','sticker',s.who),desc);
   if(done)card.append(el('span','complete','✓ Final'));
   card.onclick=()=>begin(i,resume?data.p[i]:0);wrap.append(card);
   if(resume)wrap.append(button('Desde el principio',()=>modal('¿Reiniciar «'+s.title+'»?',['Volverás a la primera escena de esta historia. Los finales leídos se conservan.'],[['Reiniciar',()=>begin(i,0,true)]]),'btn reset','back'));
   list.append(wrap)
 });
 app.append(list);
 const foot=el('footer');foot.append(el('span','',data.done===7?'Las tres historias terminadas':'Ficción y casos reales · Puedes saltar escenas'),button('Avisos de contenido',avisos,'avisos','info'),button('Autoría y créditos',creditos,'avisos','book'));app.append(foot);focusTitle()
}

function begin(i,n=0,reset=false){
 idx=i;app.style.setProperty('--tone',story().color);app.className='reading piloto';app.replaceChildren();header(true);
 if(reset||!sesiones[i]||!data.p[i])sesiones[i]=crearAventura({i,app,el,button,modal,menu,status,
   bookmark:num=>{data.p[i]=num;progreso.save()},
   finish:()=>{data.p[i]=0;data.done|=1<<i;progreso.save()}
 });
 sesiones[i].open(reset?0:n);window.scrollTo(0,0)
}
menu()
})();
