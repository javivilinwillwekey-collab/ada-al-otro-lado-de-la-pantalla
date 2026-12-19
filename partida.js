'use strict';
function crearPartida({contacts,partida,dia,compartirHilo,log,scene,chat,cambiar,tones,btn,add,art,panel,cierre}){
 Object.assign(contacts,{
  isla:['Isla de las nubes','Equipo · Partida en línea','IN','#525094','islas1'],
  mateo:['Mateo','Amigo de clase','M','#38648e','equipo1'],
  lara:['Lara','Amiga de clase','L','#b84460','islas0'],
  papa:['Papá','Familia','P','#253357'],
  tia:['Tía Sol','Familia','S','#813267'],
  bruma:['Bruma','Nico · Chat privado','B','#645483','islas1']
 });
 // Tres viernes distintos en el chat con Mateo.
 const inicioJuego=4,confesion=inicioJuego+21,viernesCita=confesion+7;
 let f={};
 function inicio(){
  f={};partida(0,'Lara',inicioJuego);
  scene('islas0','Viernes · En casa de Lara','Lara','Soy Lara. Tengo trece años y me falta un salto para ganar la partida. Mateo, mi amigo de clase, está al otro lado del puente. Y al otro lado de mis cascos.',[
   ['Entrar en el equipo',equipo]
  ])
 }
 function equipo(){
  chat('isla','islas1','La isla de las nubes','Mateo se ha caído. Luego me he caído yo en el mismo sitio. Mira quién se queda fuera del equipo.',[
   ['Capitán','Mateo, repite. Casi lo tenías.','18:02'],['Mateo','Perdón. Voy otra vez.','18:03'],
   ['Capitán','Lara, fuera. La próxima solo chicos.','18:03'],['Bruma','Os habéis caído los dos. ¿Por qué la echas solo a ella?','18:04']
  ],[['«¿Y si cambiamos de jefe de equipo?»',()=>equipo2(true),'say'],['Escribir a Mateo en privado',()=>equipo2(false)]])
 }
 function equipo2(publico){
  f.publico=publico;
  if(publico)chat('isla','islas2','Chat del juego','Capitán puede expulsarme con un botón. No me apetece suplicarle que me deje volver.',[
   ['Lara','¿Y si cambiamos de jefe de equipo?','18:05'],['Mateo','Pues yo también me salgo. Lara, hacemos otro equipo.','18:05']
  ],[['Aceptar la invitación de Mateo',conocer]]);
  else chat('mateo','islas2','Por privado','Mateo sabe que me hace ilusión terminar el juego. ¿Por qué no ha dicho nada?',[
   ['Lara','¿Me vas a dejar fuera tú también?','18:05'],['Mateo','Me he quedado callado para que no me eche. Perdona. Voy a salir y montamos otro equipo.','18:06']
  ],[['Crear un equipo con Mateo',conocer]])
 }
 function conocer(){
  scene('apoyo0','Esa tarde · Un nuevo equipo','Lara','Bruma se unió a nosotros. Dijo que se llamaba Nico y tenía catorce años. Lo único que vi fue su personaje, un zorro rojo. Acabamos los tres jugando hasta la cena.',[
   ['Ver qué pasó las semanas siguientes',secreto]
  ])
 }
 function secreto(){
  dia(confesion);
  chat('mateo','islas0','Tres semanas después','Ya somos doce en el equipo. Nico y yo hablamos a diario. Se acordó de mi examen y me regaló un traje para mi personaje. A veces entro solo para ver si está.',[
   ['Mateo','Cada vez que sale Bruma te pones a sonreír. ¿Pasa algo?','19:07']
  ],[['«Creo que me gusta. No te rías».',()=>respuesta(true),'say'],['«Ya te lo contaré. Ahora me da corte».',()=>respuesta(false),'say']])
 }
 function respuesta(share){
  f.share=share;
  chat('mateo','apoyo0','En mi cuarto',share?'Me ha dado un poco de vergüenza decírselo. Mateo se ha puesto serio.':'No se lo he contado. Me preocupa que el lunes lo sepa toda la clase.',[
   ['Lara',share?'Creo que me gusta. No te rías.':'Ya te lo contaré. Ahora me da corte.','19:08'],
   ['Mateo',share?'No me río. ¿Lo conoces de fuera del juego?':'Vale. Lo que me cuentes se queda entre nosotros.','19:09'],
   ...(share?[['Lara','Solo del juego. Pero hablamos un montón.','19:10']]:[])
  ],[['Volver a la partida el viernes siguiente',()=>cita(false)]])
 }
 function cita(fresh){
  if(fresh)f={};partida(1,'Lara',viernesCita);
  chat('bruma','islas2','Viernes · 20:10','Anoche le mandé una foto íntima a Nico. De las que se borran al abrirlas. Ahora quiere quedar a solas.',[
   ['Lara','Foto · Una sola visualización','21:46','once',viernesCita-1],
   ['Bruma','¿Nos vemos esta noche? Solo tú y yo.','20:10']
  ],[['«No quiero quedar».',()=>limite(true),'say'],['Cerrar el chat sin contestar',()=>limite(false)]])
 }
 function limite(responde){
  if(responde)log('bruma','Lara','No quiero quedar.','20:11');
  scene('islas3','20:11 · En mi cuarto','Lara',responde?'Le he dicho que no. Sigue escribiendo. ¿Y si Mateo sabe quién es?':'Hasta ayer me hacía ilusión que me escribiera. Ahora me da miedo abrir el chat.',[
   ['Mirar lo que sé de Nico',perfil],['Preguntarle a Mateo',duda]
  ])
 }
 function perfil(){
  f.perfil=true;
  const zone=panel('equipo0','Cuenta de Bruma','La edad la ha puesto él. ¿Alguien del equipo lo conoce en persona?','Bruma · Perfil de jugador','Nico · 14 años');
  const face=add(zone,'div','badgePic');art(face,'islas1');
  add(zone,'p','studioHint','Amigo en común · Mateo');
  btn(zone,'Preguntar a Mateo si lo conoce',duda)
 }
 function duda(){
  chat('mateo','islas2','20:12',f.share?'Mateo sabe que Nico me gusta. Lo de la foto no se lo he contado.':'Mateo y yo conocemos a Bruma desde hace un mes.',[
   ['Lara',f.perfil?'Te veo en sus amigos. ¿Conoces a Nico en persona?':'El del zorro quiere quedar conmigo. ¿Lo conoces de verdad?','20:12'],
   ['Mateo','No. Lo conocí el día que te echaron, igual que tú. ¿Te está insistiendo?','20:13']
  ],[['«Sí, y me da miedo».',()=>amenaza(true),'say'],['Leer el aviso de Bruma',()=>amenaza(false)]])
 }
 function amenaza(avisado){
  f.avisado=avisado;
  if(!avisado)return aviso();
  chat('mateo','eco0','Por privado','Llega otro mensaje de Bruma.',[
   ['Lara','Sí, y me da miedo.','20:14'],['Mateo','No vayas. ¿Me quedo contigo por aquí?','20:14']
  ],[['Leer el aviso de Bruma',aviso]])
 }
 function aviso(){
  chat('bruma','apoyo1','20:15 · En mi cuarto','¿Cómo puede tenerla todavía? Si era una «foto bomba»…',[
   ['Bruma','Tengo una copia de tu foto. Si no vienes, se la paso a Mateo y al grupo.','20:15']
  ],[['Dejar de responder y llamar a papá',()=>apoyo('papa')],['Pedir a Mateo que se quede conmigo',companero]])
 }
 function companero(){
  f.amigo=true;
  chat('mateo','eco2','En mi cuarto',f.avisado?'Le digo que sí, que se quede.':'No sé ni por dónde empezar.',[
   ['Lara','Me amenaza con pasar una foto íntima si no voy. Tengo miedo.','20:16'],
   ['Mateo','Te creo. No necesito verla. Me quedo aquí. ¿A quién llamamos?','20:16']
  ],[['Llamar a mi tía Sol',()=>apoyo('tia')],['Llamar a papá',()=>apoyo('papa')]])
 }
 function apoyo(id){
  f.adulto=id;
  const pap=id==='papa';
  chat(id,'islas3','20:17 · Busco ayuda','No voy a esa cita. Necesito que alguien venga ya.',[
   ['Lara','Me amenazan con una foto. ¿Puedes venir a mi cuarto?','20:17'],
   [pap?'Papá':'Tía Sol',pap?'Voy ahora mismo. No le contestes.':'Estoy con tu padre en la cocina. Vamos los dos.','20:17']
  ],[['Abrir la puerta',()=>familia(false)]])
 }
 function familia(fresh){
  if(fresh)f={};partida(2,'Lara',viernesCita);
  scene('llamada0','20:19 · En casa','Lara','Papá, un chico del juego amenaza con pasar una foto íntima mía si no quedo con él esta noche.',[
   ['«Era de las que se borran. ¿Cómo la tiene?»',()=>padre(true)],
   ['«Me da miedo que ya la tenga todo el grupo».',()=>padre(false)]
  ])
 }
 function padre(unaVez){
  scene('apoyo3','Con papá','Papá',(unaVez?'Se borra del chat, Lara. Puede haber guardado una copia.':'Aún no lo sabemos. Hasta una «foto bomba» se puede copiar.')+' Él te está chantajeando. No es culpa tuya. Estoy contigo.',[
   ['Llamar a la policía con papá',agente]
  ])
 }
 function agente(){
  scene('llamada1','20:22 · Al teléfono','Agente','No vayas a la cita. Guardad los mensajes de amenaza, sin copiar la foto. ¿Qué cuenta te escribió?',[
   ['Dar el alias y la hora de la amenaza',()=>bloqueo(true)],
   ['Pedir a papá que lo cuente conmigo',()=>bloqueo(false)]
  ])
 }
 function bloqueo(sola){
  scene('eco0','20:28 · Cuenta denunciada y bloqueada','Lara',(sola?'Le he dado el nombre de Bruma y la hora.':'Papá me ha ayudado a contar lo que pasó.')+' Ya no puede escribirme. ¿Y Mateo?',[
   ['Pasar al móvil de Mateo',otroLado]
  ])
 }
 function otroLado(){
  cambiar('Mateo');compartirHilo('Lara','mateo','lara');
  chat('bruma','equipo1','20:31 · En casa de Mateo','Acabo de ver este aviso. Me llegó por privado. En el grupo no veo nada.',[
   ['Bruma','Es de Lara.','20:18'],['Bruma','Archivo recibido · Sin abrir','20:18','sealed']
  ],[['Avisar primero a mi madre',()=>testigo(false)],['Escribir primero a Lara en privado',()=>testigo(true)]])
 }
 function testigo(priv){
  f.priv=priv;
  chat('lara','llamada2','Mi chat con Lara',priv?'Prefiero que se entere por mí. Después aviso a mamá.':'Mamá está llamando a su padre. Yo escribo solo a Lara.',[
   ['Mateo','Bruma me mandó un archivo a las 20:18. No lo he abierto ni reenviado.','20:32'],
   ['Lara',f.amigo?'Gracias por quedarte. Ya hemos hablado con la policía.':'Estoy con papá. Pensaba que lo había visto todo el equipo. Gracias.','20:33']
  ],[[priv?'Avisar también a mi madre':'Volver con Lara y su padre',familias]])
 }
 function familias(){
  cambiar('Lara');
  scene('apoyo2','20:40 · En casa','Papá','Se lo envió antes de nuestra llamada. Ya hemos avisado a la policía y pedido que retiren el archivo.',[
   ['«Creía que podía fiarme de él».',riesgo]
  ])
 }
 function riesgo(){
  scene('apoyo3','Esa noche','Papá','Lo sé. Pero una vez que envías algo, ya no controlas quién lo ve. No hagas ni mandes fotos o vídeos íntimos, ni siquiera de una sola vez.',[
   ['Pedir que mi tutora lo sepa en privado',()=>regreso(false)]
  ])
 }
 function regreso(fresh){
  if(fresh)f={};partida(3,'Lara',viernesCita+21);
  scene('llamada3','Tres semanas después · Viernes','Papá','La policía ha confirmado que Nico era un adulto. Usó tu foto para chantajearte y se la envió a Mateo. Él no la abrió ni la pasó.',[
   ['«¿Se la ha pasado a alguien más?»',confianza]
  ])
 }
 function confianza(){
  scene('islas3','Después de comer','Lara','No hay constancia de otros envíos. Mi tutora está pendiente. Mateo me pregunta qué me apetece hacer hoy.',[
   ['Jugar con Mateo en el club',()=>jugar(true)],['Descansar del juego y quedar en casa',()=>jugar(false)]
  ])
 }
 function jugar(club){
  f.club=club;
  scene(club?'equipo3':'eco2','Ese viernes por la tarde','Lara',club?'Mateo me ha preguntado si quería jugar o hablar. Le he dicho que las dos cosas.':'Mateo ha venido a casa y mi gato se ha sentado encima de él. Hemos vuelto a reírnos.',[
   ['Una semana después',fin]
  ])
 }
 function fin(){
  cierre('Lara','Los viernes, otra vez',[
   ['apoyo1','Lo que creía',f.share?'A Mateo le conté que Nico me gustaba. Me costó mucho más decirle que me daba miedo.':'La foto ya no se veía en el chat. Pensé que nadie podía tenerla.'],
   ['llamada1','Aquella noche',f.priv===true?'Mateo me avisó en privado. No me pidió explicaciones. '+(f.adulto==='tia'?'Mi tía se quedó con papá y conmigo.':'Papá se quedó a mi lado.'):f.priv===false?'Mateo se lo dijo a su madre. Los dos me creyeron sin ver la foto.':'Mateo no abrió la foto. Las dos familias pidieron ayuda a la policía.'],
   [f.club?'eco3':'islas3','Ahora',f.club?'Me sigue dando un vuelco el estómago cuando llega una solicitud. Estoy volviendo a jugar a mi ritmo.':'Me tomé un descanso. Me hizo bien que siguieran contando conmigo fuera del juego.']
  ])
 }
 return [inicio,cita,familia,regreso]
}
