'use strict';
// Cada partida vive en memoria. Al LMS solo llegan puntos de entrada comunes a todas las ramas.
function crearAventura({i,app,el,button,modal,menu,status,bookmark,finish}){
 const contacts={
  clase:['2.º B · Sin profes','26 participantes · Grupo','2B','#5b5092'],
  dani:['Álex · Primo','Chat privado','Á','#a34633'],
  nora:['Nora','Compañera de radio','N','#905728','ondas3'],
  ines:['Inés','Amiga de clase','I','#80457c','aula0'],
  hugo:['Hugo','Compañero de radio','H','#206b75','pasillo0'],
  radio:['Radio Recreo','Nora, Inés y tú · Grupo','FM','#a34436'],
  equipo:['Infantil · Los Halcones','Grupo de Álex','FC','#286854']
 };
 let page,canvas,card,left,s={},books={},owner='Hugo',active,context,muted=false,stored=0;
 const chapter=[['La prueba de sonido','El móvil de Hugo','El móvil de Nora','El día siguiente'],['En el mismo equipo','La cita','Pedir ayuda','Volver a jugar'],['El baile','La ubicación','Al otro lado','La fiesta']][i];
 const add=(parent,tag,cls,txt)=>{const a=el(tag,cls,txt);parent.append(a);return a};
 const btn=(parent,label,fn,cls='do',pic)=>{const b=button(label,fn,cls,pic);parent.append(b);return b};
 function tones(tune){
  if(muted)return;
  try{
   context??=new AudioContext();if(context.state==='suspended')context.resume();
   tune.forEach((f,i)=>{
    const o=context.createOscillator(),g=context.createGain(),t=context.currentTime+i*.112;
    o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.07,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.22);
    o.connect(g);g.connect(context.destination);o.start(t);o.stop(t+.23)
   })
  }catch{}
 }
 const tune=()=>tones([392,523,659,784,659,523]);
 function art(parent,key,cls=''){
  const pos=+key.at(-1),node=add(parent,'div','drawing '+cls);
  node.style.backgroundImage='url("art/'+key.slice(0,-1)+'.webp")';
  node.style.backgroundPosition=(pos%2?100:0)+'% '+(pos>=2?100:0)+'%';return node
 }
 const retratos={Dani:['noche2','#ffad9e'],Pablo:['limites0','#8cd8ff'],Lara:['islas0','#65e2ce'],Mateo:['equipo1','#ffca73']};
 function puntoDeVista(){
  if(!i)return;
  const brand=app.querySelector('.brand'),[pic,color]=retratos[owner];
  if(s.end){
   brand.style.removeProperty('color');brand.classList.remove('identidad');brand.replaceChildren(el('b','',i===1?'La partida':'Siempre en línea'));
   app.style.setProperty('--tone',i===1?'#65e2ce':'#d2acff');delete page.dataset.pov;return
  }
  app.style.setProperty('--tone',color);brand.style.color=color;
  page.style.setProperty('--turn',color);
  if(page.dataset.pov!==owner){
   if(page.dataset.pov)page.classList.add('relevo');
   page.dataset.pov=owner;
   page.setAttribute('aria-label','Juegas como '+owner);
   const live=document.getElementById('live');if(live)live.textContent='Ahora juegas como '+owner;
  }
  if(brand.dataset.pov===owner)return;
  brand.dataset.pov=owner;brand.classList.add('identidad');brand.replaceChildren();
  const head=add(brand,'span','face');art(head,pic);
  add(brand,'b','','Juegas como '+owner)
 }
 function stage(mode,key,place,who=owner){
  page.replaceChildren();page.className='case '+mode;puntoDeVista();
  left=add(page,'div','cinema');const still=add(left,'div','shot');art(still,key,key==='equipo3'?'clubScene':'');page.dataset.still=key;
  const c=add(left,'div','slate');add(c,'span','',who);add(c,'b','',place);
  card=add(left,'section','linebox');canvas=mode.startsWith('mobile')?add(page,'section','mobileUi'):null;
  page.focus({preventScroll:true});
  if(!s.end&&stored!==s.part+1){stored=s.part+1;bookmark(stored)}
  const foot=app.querySelector('.casefoot');foot.firstChild.textContent=String(s.part+1).padStart(2,'0')+'   /   '+chapter[s.part];
  foot.querySelector('.status').replaceWith(status());
 }
 function say(name,txt){
  const b=add(card,'div','speechbox');if(page.classList.contains('panorama')){
   if((name==='Hugo'&&!txt.startsWith('«Buenos días'))||name==='Mamá'||name==='Papá'||name==='Mateo'||name.includes('Orientadora')||name==='Eva')b.classList.add('rightTip');
   if(['Agente','Tutora'].includes(name))b.classList.add('alTelefono')
  }
  add(b,'b','',name);add(b,'div','',txt);return b
 }
 function actions(items){
  const rack=add(card,'div','decide');
  for(const [name,fn] of items)btn(rack,name,fn);
 }
 function scene(key,place,who,txt,items){
  stage('panorama',key,place);say(who,txt);actions(items)
 }
 function opening(){
  s={part:0};owner='Hugo';
  scene('pasillo3','Lunes · 08:05 · Radio del instituto','Nora','Hugo, hoy ensayamos tu primera vez al micro. Después de la música, di «Buenos días, segundo B». ¿Listo?',[
   ['Encender la mesa de sonido',()=>{tune();soundcheck()}]
  ]);
 }
 function soundcheck(){
  scene('radio0','Prueba de sonido · Fuera de antena','Hugo','«Buenos días, segundo… ¡beeeee!». Se me ha escapado un gallo. Nora y yo no podemos parar de reír.',[
   ['«Nora, ¿eso se ha grabado?»',()=>{tones([392,392,440,523,988]);consent()}]
  ]);
 }
 function consent(){
  scene('ondas3','En el estudio','Nora','Sí. ¡Pareces una cabra! Quedaría genial al empezar el programa. ¿Te apetece que lo ponga?',[
   ['«Sí, pero solo el viernes».',()=>promise(true)],['«Uf, bórralo, porfa».',()=>promise(false)]
  ]);
 }
 function promise(yes){
  s.take=yes;
  scene('pasillo2','Antes de entrar en clase','Nora',yes?'El viernes, entonces. Si cambias de idea, me lo dices.':'Ya está borrado. Se queda entre tú y yo. Vamos, que llegamos tarde.',[['Ir al recreo',hall]]);
 }
 function hall(){
  scene('pasillo1','11:24 · Pasillo del gimnasio','Hugo','He oído un golpe. Dos chicos salen corriendo y otro guarda el móvil. Aquí está prohibido usarlo. Esa mochila es de Nora.',[
   ['Buscar a Nora',()=>witness(true)],['Avisar a la profe de guardia',()=>witness(false)]
  ]);
 }
 function witness(find){
  s.guard=!find;
  scene(find?'aula2':'pasillo1','En el recreo',find?'Leo':'Profe de guardia',find?'Se la ha llevado la profe. ¿No has visto cómo la han empujado? Uno de tercero lo tiene grabado.':'Gracias por avisar, Hugo. Nora ya está con su tutora. Voy a buscar a esos chicos. Luego te preguntaré qué has visto.',[
   ['Abrir el mensaje de clase al llegar a casa',()=>startPhone(false)]
  ]);
 }
 const book=()=>books[owner];
 // Día de la historia. El lunes de la primera semana vale 0.
 // Al abrir un historial se recalculan Hoy y Ayer, sin consultar el reloj del dispositivo.
 let hoy=0;
 const semana=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
 function dia(n){hoy=n}
 function etiqueta(fecha){
  const nombre=semana[fecha%7],hace=hoy-fecha;
  if(hace===0)return 'Hoy · '+nombre.toLowerCase();
  if(hace===1)return 'Ayer · '+nombre.toLowerCase();
  if(hace<7)return nombre;
  return nombre+' · Hace '+(hace===7?'una semana':hace%7===0?hace/7+' semanas':hace+' días')
 }
 function log(id,from,msg,time,kind='',fecha=hoy){
  const list=book()[id]??={entries:[],count:0};
  list.entries.push({from,msg,time,kind,fecha});if(from!==owner)list.count++;
 }
 function startPhone(fresh){
  if(fresh)s={};s.part=1;owner='Hugo';books={Hugo:{},Nora:{}};active='clase';
  log('radio','Nora','¡Viernes a las once! Mi primera entrevista en directo. Hugo, cuento contigo para la música.','08:02');
  log('radio','Hugo','Hecho. ¿Me mandas la foto para el cartel?','08:03');
  log('radio','Nora','Aquí va. Solo para el cartel de la radio, ¿vale?','08:04','photo');
  log('radio','Inés','¿La de tu perfil?','08:05');
  log('radio','Nora','No tengo perfil. Además, ¡esa foto la hicimos ayer!','08:06');
  book().radio.count=0;
  log('clase','Leo','Lo del gimnasio. Me lo acaba de pasar uno de tercero.','15:46');
  log('clase','Leo','Vídeo del recreo · 0:12','15:46','clip');
  log('clase','Inés','Es Nora. ¡Quitadlo!','15:47');
  log('clase','Leo','Pero si lo ha subido ella también. Mirad su perfil.','15:47');
  log('clase','Leo','Nora · @nora.en.radio','15:47','profile');
  log('dani','Álex','Primo, ¿qué ha pasado en tu insti? Dicen que hay un vídeo. ¿Me lo pasas?','15:48');
  s.phase='hugo';tones([659,784]);draw()
 }
 function face(parent,id){
  const [,,label,color,pic]=contacts[id];
  const a=add(parent,'span','face',pic?'':label);a.style.backgroundColor=color;
  if(pic){art(a,pic);a.classList.add('av'+id)}
 }
 function contact(parent,id,action,preview=false){
  const c=el(action?'button':'div','contact');parent.append(c);
  if(action)c.onclick=action;face(c,id);const t=add(c,'div','channelName');
  add(t,'strong','',contacts[id][0]);
  const b=book()[id],last=b?.entries.at(-1);
  add(t,'small','',preview?(last?.msg||contacts[id][1]):contacts[id][1]);
  if(preview&&b?.count)add(c,'b','unread',String(b.count));
  return c
 }
 function openChat(id){if(i)return archivo(id);active=id;draw()}
 function wall(place,caption,key=owner==='Nora'?'ondas1':'pasillo0'){
  stage('mobile',key,place);say(owner,caption);
 }
 function inbox(){
  const h=add(canvas,'div','phoneTop');
  add(h,'strong','',owner+' · Chats');
  const list=add(canvas,'div','threads');
  for(const id of Object.keys(book()).sort((a,b)=>Number(!!book()[b].count)-Number(!!book()[a].count))){
   contact(list,id,()=>openChat(id),true)
  }
  add(list,'p','noteLine','Conversaciones ficticias · Solo tú ves este móvil.')
 }
 function thread(list){
  list.count=0;const top=add(canvas,'div','phoneTop');
  const back=btn(top,'Chats',()=>openChat(null),'returnBtn','prev');
  const num=Object.values(book()).filter(b=>b.count>0).length;
  if(num)add(back,'b','unread',String(num));
  contact(top,active);
  const feed=add(canvas,'div','feed');feed.setAttribute('role','log');feed.setAttribute('aria-label','Conversación con '+contacts[active][0]);
  let last,fecha,grupo;
  for(const m of list.entries){
   if(m.fecha!==fecha){
    fecha=m.fecha;last=null;
    grupo=add(feed,'div','chatDay');
    add(grupo,'span','dateChip',etiqueta(fecha))
   }
   const mine=m.from===owner,b=add(grupo,'div','textMsg '+(mine?'mine':'')+' '+m.kind);
   if(m.from!==last&&['clase','radio','equipo','baile','isla'].includes(active))add(b,'strong','sender',mine?'Tú':m.from);
   if(m.kind==='once')add(b,'b','oneView','①  Abierta');
   if(m.kind==='sealed')add(b,'b','oneView','Sin vista previa');
   if(m.kind==='photo'){const fig=add(b,'div','inChat');art(fig,'ondas3')}
   if(m.kind==='clip')add(b,'i','hiddenVid','Imagen oculta');
   add(b,'span','',m.msg);add(b,'small','when',m.time+(mine?'  ✓✓':''));last=m.from
  }
  const rack=add(canvas,'div','replies');
  requestAnimationFrame(()=>{feed.scrollTop=feed.scrollHeight});
  return rack
 }
 function choices(rack,arr){
  for(const [msg,fn,type] of arr){
   const send=type==='say';
   btn(rack,msg,fn,'reply '+(send?'send':'actBtn'),send?'chat':type||'next')
  }
 }
 function jump(id){return ['Abrir · '+contacts[id][0],()=>openChat(id)]}
 function draw(){
  if(s.phase==='nora')return noraPhone();
  const start='En el vídeo empujan a Nora, le tiran la mochila y le gritan que se vuelva a su país. Ella pide que paren. ¿Por qué iba a subirlo ella?';
  const thought=active==='radio'?'Reconozco la foto. Voy a mirar cuándo la mandó Nora al grupo de la radio.':
    active==='nora'&&s.truth&&!s.listened?'Nora quiere saber si lo he pasado. La conozco desde primero. ¿Qué le digo?':
    active==='dani'&&s.shared===undefined?'Álex y yo nos contamos todo. Hasta hoy nunca he dudado en pasarle algo.':
    active==='ines'?'No quiero que la tomen conmigo. Inés también lo vio. Quizá podamos hablar con alguien juntos.':
    s.told?'Ya he hablado con Inés. Ahora necesitamos a alguien que pueda ayudarnos a quitar la cuenta falsa.':
    s.shared===true&&!s.repaired?'Álex lo ha pasado al equipo. Su portero va a otro instituto. ¿Hasta dónde habrá llegado?':
    s.truth&&!s.told?'Nora me ha dicho que la cuenta es falsa. ¿Cómo paro el rumor sin contar lo que me ha dicho en privado?':
    s.shared===false?'Mi primo ya sabe lo que pasó. No ha necesitado ver el vídeo.':start;
  wall('Lunes · En casa',s.thought||thought,!active?'ecos1':active==='clase'&&!s.told||active==='dani'&&s.shared?'ecos0':'pasillo0');s.thought='';
  if(!active)return inbox();
  const rack=thread(book()[active]);
  if(active==='radio'){
   if(s.checking&&!s.truth){
    choices(rack,[['Contrastar la foto y la hora',compare],jump('clase')])
   }else choices(rack,[jump('clase')]);return
  }
  if(active==='clase'){
   if(!s.shared&&s.shared!==false&&!s.truth){
    choices(rack,[jump('dani'),['Ver el perfil que puso Leo',profile],['«Borra eso, Leo».',protest,'say']].slice(0,s.protested?2:3));return
   }
   if(!s.truth){choices(rack,[['Ver el perfil que puso Leo',profile],['Escribir a Nora',askNora]]);return}
   if(s.shared===undefined){choices(rack,[jump('dani')]);return}
   if(!s.listened){choices(rack,[jump('nora')]);return}
   if(s.shared&&!s.repaired){choices(rack,[jump('dani')]);return}
   if(!s.told){
    choices(rack,[[s.compared?'«Esa foto era para un cartel. Nora no ha subido nada».':'«Esa cuenta se hace pasar por Nora. Borrad el vídeo».',()=>correct(true),'say'],['Hablar solo con Inés',()=>correct(false)]]);return
   }
   if(!s.public){choices(rack,[['«Esa cuenta es falsa. No lo paséis».',()=>correct(true),'say'],jump('ines')]);return}
  }
  if(active==='dani'&&s.shared===undefined){
   choices(rack,[['Reenviar el vídeo a Álex',confirmShare,'next'],['«La han empujado. No te lo voy a pasar».',()=>share(false),'say'],...(!s.truth?[['Preguntar antes a Nora',askNora]]:[])]);return
  }
  if(active==='dani'&&s.shared&&!s.repaired){
   choices(rack,[['Eliminar mi envío para todos',remove],['«Álex, bórralo del equipo. Me he equivocado».',repair,'say']].slice(s.removed?1:0));return
  }
  if(active==='nora'&&!s.truth){choices(rack,[['«Nora, ¿estás bien? ¿Es tuya esa cuenta?»',answer,'say']]);return}
  if(active==='nora'&&!s.listened){
   choices(rack,[[s.shared?'«Yo se lo pasé a mi primo. Lo siento».':'«No lo he pasado. ¿Quieres que te llame?»',()=>listen(true),'say'],['«Yo no lo grabé».',()=>listen(false),'say']]);return
  }
  if(active==='ines'&&!s.public&&!s.helped){
   choices(rack,[['«Inés, ¿se lo cuentas conmigo a la tutora?»',ally,'say'],jump('clase')]);return
  }
  if(s.shared===undefined){choices(rack,[jump('dani')]);return}
  if(!s.truth){
   choices(rack,[['Abrir el perfil de Nora que envió Leo',profile],['Escribir a Nora',askNora]]);return
  }
  if(!s.listened){choices(rack,[jump('nora')]);return}
  if(s.shared&&!s.repaired){choices(rack,[jump('dani')]);return}
  if(!s.told){choices(rack,[jump('clase')]);return}
  if(!s.public&&!s.helped){choices(rack,[jump('ines')]);return}
  choices(rack,[[s.evaded?'Decirle a Nora lo que hice':'Dejar el móvil y hablar con mamá',adult],...(s.public?[]:[jump('clase')])]);
 }
 function protest(){
  s.protested=true;log('clase','Hugo','Borra eso, Leo.','15:48');log('clase','Inés','Ya somos dos. Leo, quítalo.','15:48');
  log('clase','Leo','Vale, lo quito. Pero ya está en su perfil.','15:49');
  Object.assign(book().clase.entries[1],{msg:'Mensaje eliminado',kind:''});
  s.thought='Leo lo ha quitado del grupo. Mi móvil ya tenía una copia.';draw()
 }
 function profile(){
  wall('Perfil compartido por Leo','Es la foto que usamos en la radio del instituto. Alguien ha puesto el vídeo como si Nora lo hubiera subido.');
  const f=add(canvas,'div','phoneTop');btn(f,'Volver',()=>s.truth?adult():openChat('clase'),'returnBtn','prev');add(f,'strong','','Perfil público');
  const panel=add(canvas,'div','profileCard');face(panel,'nora');add(panel,'h2','','Nora');add(panel,'p','','@nora.en.radio');
  add(panel,'small','','Se unió hoy · 1 publicación');add(panel,'p','obscure','Vídeo del gimnasio · 0:12');
  const rack=add(canvas,'div','replies');
  choices(rack,s.truth?[['Denunciar la cuenta falsa',report]]:[['Buscar la foto en Radio Recreo',()=>{s.checking=true;openChat('radio')}],['Preguntar por el chat de siempre',askNora]]);
 }
 function compare(){
  s.compared=true;
  wall('Dos mensajes · Una misma foto','La foto es la misma. Esta mañana Nora dijo que no tenía perfil. La cuenta se creó hoy. Eso no demuestra que sea suya.');
  const h=add(canvas,'div','phoneTop');add(h,'strong','','¿De dónde sale la foto?');
  const panel=add(canvas,'div','matches');
  for(const [t,b] of [['08:04 · Radio Recreo','Nora pidió que la usáramos solo para el cartel.'],['15:47 · 2.º B · Sin profes','Leo la ha visto en una cuenta nueva con el vídeo.']]){
   const pic=add(panel,'div','match');art(pic,'ondas3');const words=add(pic,'div','');add(words,'b','',t);add(words,'p','',b)
  }
  choices(add(canvas,'div','replies'),[['Preguntárselo a Nora en privado',askNora]]);
 
 }
 function askNora(){
  if(!book().nora)log('nora','Nora','Te he dejado los cascos en el estudio. ¡Hasta mañana!','14:37');
  s.thought='Este es el chat de siempre con Nora. ¿Cómo se lo pregunto sin enviarle otra vez el vídeo?';openChat('nora')
 }
 function answer(){
  log('nora','Hugo','Nora, ¿estás bien? ¿Es tuya la cuenta @nora.en.radio?','15:51');
  log('nora','Nora','¿Qué? No. Han cogido mi foto. Ni siquiera tengo cuenta ahí.','15:52');
  log('nora','Nora',s.shared?'Mi prima está en el equipo de Álex. Le ha llegado por él. ¿Se lo has mandado tú?':'Hasta mi vecino lo ha visto. ¿Tú también lo has pasado?','15:52');
  s.truth=true;draw()
 }
 function listen(honest){
  const msg=honest?(s.shared?'Yo se lo pasé a mi primo. Lo siento.':'No lo he pasado. ¿Quieres que te llame?'):'Yo no lo grabé.';
  const t=book().nora.entries.at(-1).time>='15:56'?'15:57':'15:53';
  log('nora','Hugo',msg,t);s.honest=honest;
  log('nora','Nora',!honest?'No te he preguntado eso, Hugo.':s.shared?'Esta mañana te pregunté antes de usar tu voz. ¿Por qué tú no me preguntaste a mí?':'Gracias. Ahora no me apetece hablar. ¿Puedes decir que esa cuenta no es mía?',t==='15:57'?t:'15:54');
  if(!honest){
   s.thought='He contestado a otra cosa. Todavía puedo decirle la verdad.';s.listened=true;
   s.evaded=true
  }else s.listened=true;
  draw()
 }
 function confirmShare(){
  modal('¿Mandárselo a Álex?',['Vídeo del recreo · 12 segundos. Solo se simula el envío dentro de la historia.'],[['Reenviar a mi primo',()=>share(true)]])
 }
 function share(yes){
  s.shared=yes;
  const t=s.listened?'15:55':s.truth?'15:53':'15:50';
  log('dani','Hugo',yes?'Vídeo del recreo · 0:12':'La han empujado. No te lo voy a pasar.',t,yes?'clip':'');
  if(yes){
   log('dani','Álex','Lo he puesto en el grupo del equipo. El portero dice que conoce a Nora.',t);
   if(s.truth){log('nora','Nora','Mi prima me dice que Álex lo ha enviado a su equipo. ¿Qué ha pasado, Hugo?','15:56');s.evaded=!!s.listened}
  }else log('dani','Álex','Vale. Pensaba que era una broma. No voy a pedirlo en el equipo.',t);
  tones([660,530]);draw()
 }
 function remove(){
  s.removed=true;const m=book().dani.entries.find(m=>m.kind==='clip');m.msg='Has eliminado este mensaje';m.kind='';
  log('dani','Álex','Ya lo había reenviado. ¿Lo quito yo también?',s.truth?'15:56':'15:51');
  s.thought='Ha desaparecido de nuestro chat. En el de fútbol sigue ahí.';draw()
 }
 function repair(){
  s.repaired=true;const t=s.truth?'15:57':'15:51';log('dani','Hugo','Álex, bórralo del equipo. Me he equivocado.',t);
  log('dani','Álex','Hecho. He pedido que no lo pasen. El portero ya se lo había enviado a un amigo.',t);
  s.thought='Ojalá pudiera volver diez minutos atrás. Puedo pedir que lo quiten, pero no sé cuántas copias quedan.';draw()
 }
 function correct(pub){
  s.told=true;s.public=pub;
  if(pub){
   log('clase','Hugo',s.compared?'Esa foto era para un cartel. Nora no ha subido nada. Borrad el vídeo.':'Esa cuenta se hace pasar por Nora. Borrad el vídeo.',s.helped?'16:01':'15:58');
   log('clase','Leo',s.compared?'Ah, vi la foto en el cartel junto a la biblioteca. Cualquiera pudo copiarla. Voy a quitarlo.':'Pues yo creía que era ella. Voy a quitar lo que puse.',s.helped?'16:01':'15:59');
   log('clase','Inés','He cerrado el grupo un rato. Voy a avisar a la tutora.',s.helped?'16:01':'15:59');
   for(const m of book().clase.entries)if(m.kind){m.msg='Mensaje eliminado';m.kind=''}
   s.thought='Inés es la administradora. Ya no entran más mensajes en clase. La cuenta falsa sigue ahí.';openChat('clase')
  }else{
   log('ines','Hugo','La cuenta no es suya. No quiero que Leo se meta conmigo también.','15:58');
   log('ines','Inés','Te entiendo. En clase siguen diciendo que lo subió ella. ¿Y si vamos juntos a pedir ayuda?','15:59');openChat('ines')
  }
 }
 function ally(){s.helped=true;log('ines','Hugo','Inés, ¿se lo cuentas conmigo a la tutora?','16:00');log('ines','Inés','Sí. Yo la aviso ya. Luego vamos juntos.','16:01');draw()}
 function adult(){
  if(s.evaded){
   s.evaded=false;s.honest=true;
   log('nora','Hugo',s.shared?'Te debo una explicación. Yo se lo mandé a Álex. Le he pedido que lo quite. Lo siento.':'No lo he enviado. Perdona por no haberte contestado antes.','16:02');
   log('nora','Nora','Gracias por decírmelo. Necesito estar un rato sin el móvil.','16:03');
   s.thought='Me ha costado escribirlo. Voy a pedir ayuda para que quiten la cuenta.';openChat('nora');return
  }
  scene('radio1','16:05 · En casa de Hugo','Mamá',s.shared?'Gracias por contarme que lo enviaste tú también. Ahora vamos a avisar al instituto. ¿Me ayudas a localizar la cuenta falsa?':'Voy a llamar al instituto. ¿Puedes enseñarme dónde está la cuenta falsa sin abrir el vídeo?',[
   ['Localizar la cuenta con mamá',profile],['Llamar primero al instituto',()=>handoff(false)]
  ])
 }
 function report(){
  wall('Con mamá · Avisar a la aplicación','La aplicación necesita saber qué pasa con esta cuenta. Mamá se queda conmigo mientras mando el aviso.');
  const top=add(canvas,'div','phoneTop');add(top,'b','','Denunciar · @nora.en.radio');
  const panel=add(canvas,'div','profileCard');face(panel,'nora');add(panel,'h2','','¿Qué está ocurriendo?');
  add(panel,'p','','La aplicación revisará tu aviso. No hace falta enviar ninguna imagen.');
  const rack=add(canvas,'div','replies');
  choices(rack,[['Se hace pasar por otra persona',()=>handoff('cuenta')],['Comparte una agresión',()=>handoff('vídeo')]])
 }
 function handoff(reason){
  s.report=reason;
  scene('ecos2','16:12 · Al teléfono con el instituto','Tutora',(reason?'He anotado que habéis denunciado '+(reason==='cuenta'?'la cuenta':'el vídeo')+'. ':'Voy a pedir que revisen la cuenta falsa. ')+'Dirección ha activado el protocolo de acoso y ha avisado a la policía. Estoy en contacto con la familia de Nora.',[
   ['Ver esa tarde desde el otro móvil',()=>switchSide(false)]
  ])
 }
 function switchSide(fresh){
  if(fresh){s={};books={Nora:{}}}
  s.part=2;s.phase='nora';s.thought='';owner='Nora';active=null;
  stage('panorama','ondas1','15:46 · La misma tarde');
  say('Nora','Soy Nora. Quiero preparar la entrevista del viernes. Llevo diez minutos leyendo la misma pregunta. No paran de llegar mensajes.');
  actions([['Mirar mi móvil',incoming]])
 }
 function incoming(){
  const group=books.Hugo?.clase?.entries||[];
  if(group.length){
   // Solo aparecen las intervenciones públicas, nunca el chat privado del primo.
   for(const m of group)log('clase',m.from,m.msg,m.time,m.kind,m.fecha)
  }else{
   log('clase','Leo','Lo del gimnasio.','15:46');log('clase','Leo','Vídeo del recreo · 0:12','15:46','clip');log('clase','Inés','Es Nora. ¡Quitadlo!','15:47')
  }
  if(!s.public)log('clase','Lucas','¿Entonces lo ha subido ella?','16:00');
  const hugo=books.Hugo?.nora?.entries||[];
  for(const m of hugo)log('hugo',m.from,m.msg,m.time,m.kind,m.fecha);
  if(book().hugo)book().hugo.count=0;
  if(book().clase)book().clase.count=s.public?1:2;
  log('ines','Inés','Nora, ¿quieres que pase a buscarte mañana? También puedo ir a tu casa esta tarde.','16:05');
  if(s.shared){
   contacts.prima=['Vera · Prima','Los Halcones','V','#5c5b99'];
   log('prima','Vera','Lo he visto en el grupo de fútbol. Ya lo han quitado, pero un chico de otro instituto me pregunta por ti.','16:06')
  }
  const texts=['¿Eres tú la del vídeo?',s.public?'Inés ha cerrado el grupo.':'¿Por qué has subido eso?',s.shared?'¿Juegas en Los Halcones? Me lo han enviado desde otro instituto.':'¿Qué pasó en el gimnasio?'];
  wall('16:06 · En mi cuarto','Yo solo quería que me dejaran pasar. Ahora, cada vez que vibra el móvil, pienso que lo ha visto alguien más.');
  const screen=add(canvas,'div','screenLock');add(screen,'strong','','16:06');add(screen,'small','','Lunes · Móvil de Nora');
  texts.forEach((v,i)=>{const a=add(screen,'div','push');a.style.setProperty('--delay',i*.36+'s');add(a,'b','',i===1?'2.º B · Sin profes':'Número desconocido');add(a,'div','',v)});
  const rack=add(canvas,'div','replies');btn(rack,'Silenciar avisos',()=>{s.quiet=true;draw()},'reply actBtn','pause');tones([740,590,740])
 }
 function noraPhone(){
  wall('16:08 · En mi cuarto',s.thought||(s.companion?'Por fin hay alguien conmigo. ¿Qué quiero que pase mañana?':'Ya no suena. Ahora quiero leer a quien yo elija. Inés se ha ofrecido a venir.'),s.companion?'ecos3':'radio2');s.thought='';
  if(!active)return inbox();
  const rack=thread(book()[active]);
  if(active!=='ines'){
   if(active==='hugo'&&!s.boundary){
    choices(rack,[['«Mañana no quiero que habléis de mí en la radio».',()=>{s.boundary=true;log('hugo','Nora','Mañana no quiero que habléis de mí en la radio.','16:09');log('hugo','Hugo','Vale. Se lo digo a Inés.','16:09');draw()},'say'],jump('ines')]);
   }else choices(rack,[jump('ines')]);
   return
  }
  if(!s.companion){
   choices(rack,[['«¿Puedes venir ahora? Se lo contamos a mi madre».',()=>support('ines'),'say'],['«Me quedo con mamá. ¿Me esperas mañana en la puerta?»',()=>support('madre'),'say']]);return
  }
  choices(rack,[['Hablar con mamá',mother]]);
 }
 function support(who){
  s.companion=who;const together=who==='ines';
  log('ines','Nora',together?'¿Puedes venir ahora? Se lo contamos a mi madre.':'Me quedo con mamá. ¿Me esperas mañana en la puerta?','16:10');
  log('ines','Inés',together?'Salgo ya con mi padre. Llevo tu cuaderno de la radio.':'Sí. A las ocho menos diez estoy allí. ¿Quieres que entremos por la puerta pequeña?','16:11');draw()
 }
 function mother(){
  scene('radio3',s.companion==='ines'?'En casa · Con Inés y mamá':'En casa · Con mamá','Nora','Mamá, llevan semanas esperándome a la salida. Hoy me han grabado. Me da vergüenza volver. ¿Puedes contárselo a mi tutora conmigo?',[
   ['Escuchar a mamá',()=>scene('radio2','Por la tarde · Llamada a la tutora','Mamá','Claro. No tienes la culpa de la agresión ni de los insultos racistas. La directora ya ha llamado. Vamos a contarle también lo de las otras veces.',[['Ir al instituto con Inés',()=>tomorrow(false)]])]
  ])
 }
 function tomorrow(fresh){
  if(fresh)s={};s.part=3;owner='Nora';
  scene('aula3','Martes · Tutoría','Tutora',(s.public?'Inés cerró el grupo. ':s.helped?'Inés y Hugo me pidieron ayuda. ':'Ya hemos hablado con las familias. ')+'Dirección y yo hemos organizado quién te acompañará en el recreo. No vamos a poner el vídeo en clase ni tienes que hablar con ellos.',[
   ['«Hoy prefiero que pongan música».',()=>request('musica')],['«Quiero presentar yo. Sin hablar del vídeo».',()=>request('micro')]
  ])
 }
 function request(value){
  s.wish=value;owner='Hugo';
  scene('pasillo2','Antes del recreo · El banco del patio','Nora',(s.shared?'Hugo, sigo enfadada por lo de tu primo. ':s.shared===false?'Hugo, gracias por no pasar el vídeo. ':'Hugo, necesito pedirte un favor. ')+(value==='micro'?'Quiero presentar el programa. Si me quedo en blanco, pon la música, ¿vale?':'Hoy no quiero salir al micro. Pon solo música, por favor.'),[
    ['Preparar la emisión',()=>{s.playlist=[];studio()}]
  ])
 }
 function studio(){
  stage('mobile studio','pasillo3','10:52 · Radio Recreo');
  say('Hugo',s.wish==='micro'?'Nora quiere presentar y tener música de reserva. Voy a preparar los dos cortes.':'Nora me ha pedido solo música. Tengo que elegir qué va a sonar en el recreo.');
  const rack=add(canvas,'div','mixer');
  const bar=add(rack,'div','dial');add(bar,'b','','RADIO RECREO');add(bar,'em','','FUERA DE ANTENA');
  add(rack,'h2','','¿Qué va a sonar?');
  add(rack,'p','','Toca una pista para añadirla o quitarla. La clase aún no oye nada.');
  const tracks=[['micro','Nora · Buenos días, segundo B'],['tema','Música · La vuelta al patio'],['nota','Mensaje privado de Nora']];
  tracks.forEach(([key,name])=>{
    const yes=s.playlist.includes(key);
    const line=btn(rack,name,()=>{
     if(yes)s.playlist=s.playlist.filter(i=>i!==key);else s.playlist.push(key);
     if(key==='tema'&&!yes)tune();s.tip='';studio()
    },'track '+(yes?'armed':''),yes?'check':'next');
    line.setAttribute('aria-pressed',String(yes));line.dataset.track=key;
   });
  if(s.tip){const hint=add(rack,'p','studioHint',s.tip);hint.setAttribute('role','status')}
  const row=add(rack,'div','mixControls');
  btn(row,'Escuchar la prueba',preview,'do','play');
 }
 function preview(){
  const notes=s.playlist;
  if(!notes.length)s.tip='La mesa está vacía. Elige algo para escuchar.';
  else if(notes.includes('nota'))s.tip='Oigo la voz de Nora hablando conmigo en privado. Esto era para mí. Voy a sacarlo de la mesa.';
  else if(s.wish==='musica'&&notes.includes('micro'))s.tip='Suena la voz de Nora. Hoy quiere descansar. Puedo quitar esa pista.';
  else if(s.wish==='micro'&&!notes.includes('micro'))s.tip='Solo suena música. Nora quería volver a presentar.';
  else if(!notes.includes('tema'))s.tip='Nora empieza a hablar y luego hay silencio. Me falta la música de reserva.';
  else{
   tune();
   scene(s.wish==='micro'?'ondas3':'aula0','11:00 · En el aire',s.wish==='micro'?'Nora':'Hugo',s.wish==='micro'?'Buenos días, segundo B. Hoy tengo una pregunta. Si pudierais elegir una sola canción para el recreo, ¿cuál pondríais?':'He dejado los micros apagados. En el patio, Nora y su amiga Inés están escuchando la canción que eligieron juntas.',[['Escuchar a Nora unos días después',epilogue]]);return
  }
  studio()
 }
 function epilogue(){
  const result=s.report==='cuenta'?'La aplicación retiró la cuenta que se hacía pasar por mí.':s.report==='vídeo'?'Retiraron el vídeo de aquel perfil. La tutora nos ayudó a denunciar también la cuenta falsa.':'El instituto pidió que retiraran la cuenta falsa.';
  scene('ondas3','Viernes · En el estudio','Nora',result+' Hoy vuelvo al estudio. Tengo una sorpresa para Hugo.',[['Encender el micro',()=>scene('pasillo3','Viernes · En directo','Nora',s.take?'Hugo, ¿sigues queriendo que pongamos lo de la cabra? Tú decides.':'Mi invitado ha elegido una canción que canta su padre cuando friega los platos. Hugo, el micro es tuyo.',s.take?[['«¡Ponlo!»',()=>{tones([392,392,440,523,988]);end()}],['«Hoy no, gracias».',end]]:[['«Buenos días, segundo B».',end]])]])
 }

 function end(){
  cierre('Nora','Después del recreo',[
   ['ondas1','Por la noche',s.shared?'Hasta los del equipo de mi prima me habían visto en el suelo. Hugo pidió que lo borraran. Aun así me daba miedo abrir el móvil.':s.shared===false?'Álex supo lo que me hicieron sin verme en el suelo. Me alivió saber que Hugo no se lo había pasado. Aun así, me asustaba cada aviso.':'Me daba miedo mirar los mensajes. Hasta cuando alguien me preguntaba si estaba bien, pensaba que otra persona había visto el vídeo.'],
   ['pasillo1','Al volver al instituto',(s.companion==='ines'?'Inés vino a casa y me ayudó a contarlo. ':s.companion==='madre'?'Inés me esperaba en la puerta. ':'Mi tutora me esperaba. ')+(s.public?'Hugo dijo en el grupo que la cuenta era falsa. Por fin alguien me creyó.':s.helped?'Inés y Hugo pidieron ayuda en privado. Aún había gente que pensaba que yo había subido el vídeo.':'Le conté a mi tutora dónde me esperaban. Ya no tenía que pasar sola por allí.')],
   [s.wish==='micro'?'ondas3':'pasillo2','Una semana después',s.wish==='micro'?'Al abrir el micro me temblaba la voz. Hugo tenía la música preparada por si paraba. Esa vez fui yo quien decidió qué iba a escuchar todo el instituto.':'El martes pedí solo música. Me hicieron caso. Necesitaba que me dejaran elegir cuándo volver a hablar. Algunos días aún me cuesta cruzar ese pasillo.']
  ])
 }
 function skip(){
  const next=i?()=>arrancar(s.part+1):[()=>startPhone(true),()=>switchSide(true),()=>tomorrow(true),menu][s.part];
  modal('¿Dejamos esta escena?',['Puedes salir cuando quieras. No hace falta explicar por qué.'],s.part===3||s.end?[['Volver al menú',menu]]:[['Saltar al capítulo siguiente',next],['Volver al menú',menu]])
 }
 function open(n){
  const first=!page;
  if(first){page=el('section','case');page.tabIndex=-1;page.setAttribute('aria-label',historias[i].title)}
  app.append(page);
  const footer=add(app,'footer','casefoot');add(footer,'b','',chapter[s.part||0]);
  const music=btn(footer,'Sonido',null, 'btn');music.onclick=()=>{muted=!muted;if(!muted)tones([523]);soundLabel()};
  function soundLabel(){music.textContent=muted?'Activar sonido':'Silenciar';music.setAttribute('aria-pressed',String(muted))}
  soundLabel();footer.append(status());
  if(!first){puntoDeVista();page.focus();footer.firstChild.textContent=chapter[s.part];return}
  if(i)return arrancar(Math.max(0,n-1));
  if(n===2)startPhone(true);else if(n===3)switchSide(true);else if(n===4)tomorrow(true);else opening()
 }
 let actual;
 function cierre(name,title,frames){
   s.end=true;puntoDeVista();finish();
   const foot=app.querySelector('.casefoot');foot.firstChild.textContent='Fin · '+historias[i].title;
   foot.querySelector('.status').replaceWith(status());
   cerrarHistoria({i,page,name,title,frames,menu,add,art,btn,modal})
 }
 function archivo(id){
  if(id===actual.id)return verChat();
  wall(actual.place,'Estoy leyendo mis mensajes anteriores. Puedo volver a la conversación cuando quiera.',actual.key);
  if(!id){inbox();return}
  active=id;
  choices(thread(book()[id]),[['Volver a '+contacts[actual.id][0],verChat]])
 }
 function verChat(){
  const {id,key,place,caption,items}=actual;
  active=id;wall(place,caption,key);choices(thread(book()[id]),items)
 }
 function chat(id,key,place,caption,messages,items){
  for(const [from,msg,time,kind,fecha] of messages)log(id,from,msg,time,kind,fecha);
  actual={id,key,place,caption,items};verChat()
 }
 function cambiar(person){owner=person;books[owner]??={}}
 function panel(key,place,caption,title,text){
  wall(place,caption,key);
  const zone=add(canvas,'div','mixer puzzle');add(zone,'h2','',title);add(zone,'p','',text);
  return zone
 }
 // Dos interlocutores ven el mismo hilo con las burbujas a su lado correspondiente.
 function compartirHilo(origen,chatOrigen,id){
  const hilo=books[origen]?.[chatOrigen];
  if(hilo)book()[id]={entries:hilo.entries,count:0}
 }
 function partida(num,persona,fecha){
  s.part=num;cambiar(persona);dia(fecha);
 }
 const ui={contacts,partida,dia,compartirHilo,scene,chat,cambiar,tones,btn,add,art,log,panel,cierre,modal};
 const caps=i===1?crearPartida(ui):i===2?crearLinea(ui):null;
 function arrancar(k){s={part:k};books={};actual=null;caps[k](true)}
 return {open,skip}
}
