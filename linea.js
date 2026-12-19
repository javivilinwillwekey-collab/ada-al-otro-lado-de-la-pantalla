'use strict';
function crearLinea({contacts,partida,dia,compartirHilo,log,scene,chat,cambiar,tones,btn,add,panel,cierre}){
 Object.assign(contacts,{
  baile:['Vuelta y media','Eva, Pablo y tú · Grupo','VM','#71307d','plaza3'],
  eva:['Eva','Mejor amiga de Pablo','E','#147655','plaza1'],
  pablo:['Pablo','Tu novio','P','#3466a0','limites0'],
  pareja:['Dani','Tu novio','D','#864545','noche2']
 });
 const sabadoEnsayo=5,domingo=6,lunes=7,martes=8,miercoles=9,jueves=10,viernes=11;
 let f={};
 function inicio(){
  f={};partida(0,'Dani',sabadoEnsayo);
  scene('plaza3','Sábado · Ensayo en la plaza','Dani','Soy Dani, el de rojo. El sábado que viene actuamos en la fiesta del insti. Eva nos está enseñando el último paso.',[
   ['Probar el giro con Pablo, mi novio',baile]
  ])
 }
 function baile(){
  tones([293,392,493,587]);
  scene('puentes0','Al terminar el ensayo','Dani','¡Por fin nos sale! Pablo, el de azul, y yo llevamos tres meses juntos. El primer día que bailamos le pisé tres veces.',[
    ['Preparar el vídeo del grupo',()=>editar(0)]
  ])
 }
 function editar(toma){
  const zone=panel('noche0','En mi cuarto','Quiero subir el giro. Si queda bien, igual lo comparte la cuenta del insti.','Borrador · Solo lo ves tú','Elige la toma que quieres enseñar a Pablo y a Eva. Todavía no está publicada.');
  const desc=['Se me escapa la risa al fallar el giro.','Con el filtro casi no me reconozco. Salimos perfectos.'];
  for(const [k,v] of ['Ensayo con las risas','Giro con filtro'].entries()){
   const b=btn(zone,v,()=>editar(k),'track '+(k===toma?'armed':''),k===toma?'check':'next');b.setAttribute('aria-pressed',String(k===toma))
  }
  add(zone,'p','studioHint',desc[toma]);
  btn(zone,'Pasarlo al grupo del baile',()=>{f.filter=toma;grupo()})
 }
 function grupo(){
  chat('baile','noche2','Vuelta y media',f.filter?'El filtro me cambia la cara. A veces me da corte salir sin él.':'Me tropiezo al final y se nos escapa la risa.',[
   ['Dani','¿Subimos esta toma?','18:10'],['Eva',f.filter?'¿Y esa cara? Casi no se me ven las pecas.':'¡El final me encanta!','18:11'],['Pablo','Mejor no.','18:12']
  ],[['Preguntarle a Pablo por privado',()=>preguntar(false)],['«¿Te da vergüenza salir conmigo?»',()=>preguntar(true),'say']])
 }
 function preguntar(publico){
  f.grupo=publico;
  if(publico)chat('baile','puentes2','Grupo del baile','Al enviarlo me doy cuenta de que he metido a Eva en medio.',[
   ['Dani','¿Te da vergüenza salir conmigo?','18:13'],['Eva','¿De dónde ha salido eso?','18:13'],['Pablo','Dani, te estoy escribiendo por privado.','18:14']
  ],[['Abrir el chat de Pablo',aclarar]]);
  else aclarar()
 }
 function aclarar(){
  chat('pablo','plaza0','Chat privado',f.grupo?'Le he soltado eso delante de Eva sin saber qué pasaba.':'He pensado que quizá no quiere que se sepa que estamos juntos.',[
   ...(!f.grupo?[['Dani','¿Te molesta que salgamos juntos?','18:13']]:[]),
   ['Pablo','En el último giro sale mi hermana pequeña de uniforme. Mira detrás de mí.','18:14'],
   ['Pablo',f.grupo?'Me ha sentado mal lo del grupo. Pregúntame antes.':'A ti te ha salido genial. Solo quita ese trozo.','18:15']
  ],[[f.grupo?'Pedir disculpas y quitar el final':'Cortar antes del último giro',corregir],['Dejar el vídeo sin publicar',()=>publicar(false)]])
 }
 function corregir(){publicar(true)}
 function publicar(cut){
  f.cut=cut;
  chat('baile','noche1','Con Eva y Pablo',cut?'Ya no sale su hermana. Esta vez les enseño el giro tal cual.':'Cierro el borrador sin publicarlo. Queda entre nosotros.',[
   ['Dani',(f.grupo?'Perdona, Pablo. Me he adelantado. ':'')+(cut?'He recortado el final. ¿Así sí?':'Lo dejamos para ensayar y ya está.'),'18:18'],
   ['Pablo',cut?'Ahora sí.':'Vale. Gracias.','18:19'],['Eva',cut?'Por mí también.':'Mañana más.','18:19']
  ],[[cut?'Publicar el recorte acordado':'Guardar el móvil',evaCuenta]])
 }
 function evaCuenta(){
  dia(domingo);
  chat('eva','puentes1','Domingo · Me escribe Eva',f.cut?'El vídeo está lleno de «me gusta». Pero a Eva le pasa algo en el grupo de clase.':'Eva me escribe por algo que ha pasado en el grupo de clase.',[
   ['Eva','Cuando empezaste a salir con Pablo te felicitaron. Yo digo que me gusta alguien y ya van diciendo que cambio de novio cada dos días.','17:20'],
   ['Eva','Ahora quieren que suba un vídeo dándole un beso para demostrarlo. Paso.','17:21']
  ],[['«¿Quieres que diga algo en clase?»',()=>apoyar(true),'say'],['«¿Salimos a ensayar sin el móvil?»',()=>apoyar(false),'say']])
 }
 function apoyar(grupo){
  f.apoyo=grupo;
  chat('eva','plaza1','Domingo · Me escribe Eva','Eva es la mejor amiga de Pablo. Nos conocemos desde primaria.',[
   ['Dani',grupo?'¿Quieres que diga algo en clase?':'¿Salimos a ensayar sin el móvil?','17:22'],
   ['Eva',grupo?'Sí, diles que paren. Pero lo que te cuento aquí queda entre nosotros.':'Vale. Me apetece bailar sin grabar nada.','17:23']
  ],[[grupo?'Pedir que paren en el grupo de clase':'Ir a ensayar con Eva',()=>mapa(false)]])
 }
 // Solo mensajes comunes al reanudar, sin reconstruir las elecciones de la partida anterior.
 const historial=new Map([
  [lunes, [
   ['Pablo','Ya voy de camino. Hoy vuelvo andando.','20:03'],
   ['Dani','¿Me mandas la ubicación hasta que llegues?','20:04'],
   ['Pablo','Vale, hasta casa.','20:05'],
   ['Pablo','Ya he llegado. Buenas noches ❤️','20:12']
  ]],
  [martes, [
   ['Dani','¿Por qué has quitado la ubicación?','21:15'],
   ['Pablo','Era solo para volver a casa. Estoy ensayando.','21:16'],
   ['Dani','Si no pasa nada, ¿qué te cuesta ponerla?','21:16'],
   ['Pablo','No quiero. Déjame tocar tranquilo.','21:17']
  ]],
  [miercoles, [
   ['Dani','¿Vas a bajar a la plaza?','19:02'],
   ['Dani','¿Con quién vas?','19:09'],
   ['Pablo','Prefiero quedarme en casa antes que volver a discutir.','19:14'],
   ['Dani','¿Me mandas la ubicación para que me quede tranquilo?','21:46'],
   ['Dani','Estás en línea. ¿Por qué no contestas?','22:02']
  ]]
 ]);
 function mapa(fresh){
  if(fresh)f={};partida(1,'Dani',lunes);
  chat('pablo','plaza2','Lunes · Después de ensayar','Pablo, mi novio, vuelve solo. Ayer me pidió que le avisara al llegar. Me gustó que estuviera pendiente de mí.',historial.get(lunes),[['Ver qué pasó el martes',martesChat]])
 }
 function martesChat(){
  dia(martes);
  chat('pablo','noche2','Martes · 21:17','Hoy está en el ensayo de guitarra. Ayer podía ver dónde estaba. Hoy ya no.',historial.get(martes),[['Leer los mensajes del miércoles',mapaChat]])
 }
 function mapaChat(){
  dia(miercoles);
  log('baile','Eva','¿Mañana ensayamos a primera hora?','21:52');
  log('baile','Pablo','Sí, allí estaré.','21:53');
  chat('pablo','puentes2','Miércoles · 22:41','Si le pregunto es porque le quiero. A Eva le ha contestado en el grupo y a mí ni me habla.',historial.get(miercoles),[['«Mándame el mapa un minuto y ya».',()=>presion('mapa'),'say'],['Preguntar a Eva si está con él',()=>presion('eva')],['Dejar el mensaje sin enviar',()=>presion('parar')]])
 }
 function presion(r){
  f.insiste=r;
  if(r==='mapa')chat('pablo','noche2','22:43','Solo quería quedarme tranquilo. ¿Por qué le molesta tanto?',[
   ['Dani','Mándame el mapa un minuto y ya.','22:42'],['Pablo','Te he dicho que no. Estoy harto de tener que demostrar dónde estoy.','22:43']
  ],[['Apartar el móvil',noche]]);
  else if(r==='eva')chat('eva','puentes1','22:43 · Chat con Eva','Igual ha bajado a la plaza y no me lo quiere decir.',[
   ['Dani','¿Está Pablo contigo? Pásame una foto para que lo vea.','22:42'],
   ['Eva','No voy a hacerle una foto a escondidas. Mañana hablamos.','22:43']
  ],[['Dejar de escribir a Eva',noche]]);
  else scene('plaza2','22:43 · El borrador','Dani','He borrado lo que iba a mandar. Pero sigo mirando si aparece en línea.',[['Decidir qué hacer con los avisos',noche]])
 }
 function noche(){
  const zone=panel('noche1','Miércoles · Antes de dormir','Mañana ensayamos a primera hora. Cada vez que vibra el móvil pienso que es Pablo.','Avisos de esta noche','Grupo del baile · 18 mensajes. Chat de Pablo · Sin mensajes nuevos.');
  btn(zone,'Silenciar el grupo y dejar el móvil fuera',()=>manana(true),'track');
  btn(zone,'Esperar un rato con los avisos activos',()=>manana(false),'track')
 }
 function manana(descanso){
  f.sleep=descanso;dia(jueves);
  scene(descanso?'dia1':'dia0','Jueves · Primera hora','Dani',descanso?'He dormido bien. Eva y yo hemos llegado al ensayo los primeros. Pablo no ha venido. Nunca falta.':'Me quedé mirando el móvil hasta las dos. No me entero de nada en clase. Pablo ha faltado al ensayo.',[
   ['Ver la misma semana como Pablo',()=>semana(false)]
  ])
 }
 function semana(fresh){
  if(fresh)f={};partida(2,'Pablo',jueves);
  if(fresh){
   for(const [fecha,mensajes] of historial)for(const [de,txt,hora] of mensajes)log('pareja',de,txt,hora,'',fecha)
  }else compartirHilo('Dani','pablo','pareja');
  scene('semana1','Miércoles · Lo que pasó en casa','Pablo','Soy Pablo. Iba a salir. Ya tenía las llaves en la mano cuando mi novio, Dani, empezó a preguntar con quién iba. Las volví a dejar.',[
   ['Ver por qué falté al ensayo',()=>agenda(2)],
   ['Releer el chat desde mi móvil',espejo]
  ])
 }
 function espejo(){
  chat('pareja','limites0','Jueves · El móvil de Pablo','Ese «¿con quién vas?» lo leí justo antes de salir. Pensé que me tocaría justificar cada minuto.',[],[['Abrir mis notas de la semana',()=>agenda(2)]])
 }
 function agenda(k){
  const dias=[
   ['Lunes · De camino','plaza2','«Hasta casa».','Yo elegí compartir la ubicación en ese trayecto. Quería que supiera que había llegado bien.'],
   ['Martes · Guitarra','semana0','«¿Qué te cuesta ponerla?»','Dejé de tocar a mitad de una canción. No paraba de mirar el móvil por si Dani se enfadaba otra vez.'],
   ['Miércoles · Plaza','semana1','«¿Con quién vas?»','Me quedé en casa para evitar otra bronca. '+(f.insiste==='mapa'?'Aun así me volvió a pedir el mapa.':f.insiste==='eva'?'Luego supe que le pidió a Eva una foto para comprobarlo.':f.insiste==='parar'?'No insistió más esa noche. Yo ya había cancelado mis planes.':'Tenía miedo de que volviera a pedirme pruebas.')]
  ];
  const zone=panel(dias[k][1],'Jueves · Las notas de Pablo','Me he saltado el ensayo de esta mañana. Me daba miedo que Dani me montara una bronca delante de todos.','Mi semana · Pablo','¿Por dónde empiezo a contarlo?');
  dias.forEach(([label],n)=>{const b=btn(zone,label,()=>agenda(n),'track '+(k===n?'armed':''),k===n?'book':'next');b.setAttribute('aria-pressed',String(k===n))});
  add(zone,'strong','echo',dias[k][2]);add(zone,'p','studioHint',dias[k][3]);
  btn(zone,'Empezar por esta nota',()=>{f.nota=k;aliado()})
 }
 function aliado(){
  const mensaje=['Quiero contar que decir que sí una vez no significa que quiera hacerlo siempre.','Quiero volver a tocar sin estar pendiente del móvil.','Me da rabia quedarme en casa por miedo a que se enfade.'][f.nota];
  scene('semana2','Jueves · Antes de salir de casa','Pablo',mensaje+' Eva es mi mejor amiga. Voy a pedirle que me acompañe.',[
   ['Contárselo a Eva por chat',()=>hablar(true)],['Hablar con Eva en la puerta del instituto',()=>hablar(false)]
  ])
 }
 function hablar(chatAntes){
  f.chatAntes=chatAntes;
  if(chatAntes)chat('eva','plaza1','Jueves · Mi chat con Eva','Me cuesta explicarlo. Voy a empezar por lo de ayer.',[
    ['Pablo','No bajé por miedo a discutir con Dani. ¿Vienes conmigo a Orientación?','08:02'],
    ['Eva',f.insiste==='eva'?'Sí. No le dije dónde estabas. Te espero en la puerta.':'Claro. Estoy contigo. Te espero en la puerta.','08:03']
  ],[['Entrar con Eva',()=>orientacion(true)]]);
  else scene('aulas0','Jueves · En la puerta','Eva','Claro que voy contigo, Pablo. ¿Quieres que entre o te espero aquí al lado?',[
   ['Entrar con Eva',()=>orientacion(true)],['Pedirle que espere fuera',()=>orientacion(false)]
  ])
 }
 function orientacion(dentro=true){
  f.dentro=dentro;
  scene(dentro?'orienta1':'orienta0','Jueves · Orientación','Clara · Orientadora',(['Podías dejar de compartir la ubicación cuando quisieras.','Si has dejado de tocar por miedo a una bronca, eso me preocupa.','Te has quedado en casa por miedo a su reacción. Gracias por contármelo.'][f.nota])+' Vamos a ayudarte. ¿Qué quieres hacer el sábado?',[
   ['«Quiero tocar la guitarra».',()=>plan(true)],['«Prefiero estar con mis amigos entre el público».',()=>plan(false)]
  ])
 }
 function plan(tocar){
  f.guitarra=tocar;
  scene('aulas0','Al salir de Orientación','Pablo',(f.dentro?'Eva se ha quedado conmigo. ':'Eva me ha esperado fuera. ')+'Clara e Irene me ayudarán a hablar con mi familia y mi tutor. He pedido que Dani me deje espacio.',[
   ['Volver al móvil de Dani',()=>fiesta(false)]
  ])
 }
 function fiesta(fresh){
  if(fresh)f={};partida(3,'Dani',jueves);
  chat('eva','dia1','Jueves · Recreo','Pablo, mi novio, ha pedido que le deje espacio. Quiero arreglarlo antes del sábado.',[
   ['Dani','Eva, dile que me conteste. Solo quiero saber si está bien.','11:04'],
   ['Eva','No voy a llevarle mensajes. Te ha pedido que pares.','11:05']
  ],[['«Pero yo lo hago porque le quiero».',()=>limite(true),'say'],['«¿Y si la he liado?»',()=>limite(false),'say']])
 }
 function limite(via){
  log('eva','Dani',via?'Pero yo lo hago porque le quiero.':'¿Y si la he liado?','11:06');
  scene('dia1','En el patio','Eva',(via?'Dani, yo también le quiero. ':'Podemos pedir ayuda. ')+'¿Cuántas veces le preguntaste con quién iba? Últimamente ni viene a la plaza. Antes no faltaba nunca.',[
    ['Pedir ayuda en Orientación',consulta]
  ])
 }
 function consulta(){
  dia(viernes);
  scene('orienta2','Viernes · Dani en Orientación','Dani','El lunes le pedí la ubicación para saber si llegaba bien. El martes me dijo que no. '+(f.insiste==='eva'?'Y el miércoles le pedí a Eva que le hiciera una foto.':'Aun así seguí preguntándole dónde estaba.'),[
    ['«Pensaba que así le cuidaba».',()=>reparar(true)],['«Me daba miedo que prefiriera a otra persona».',()=>reparar(false)]
  ])
 }
 function reparar(cuida){
  scene('orienta3','En privado','Irene · Orientadora',(cuida?'¿Y qué pasaba cuando él te decía que no?':'Entiendo que sintieras celos. ¿Qué hacías cuando no te contestaba?')+' Piensa en lo que dejó de hacer Pablo.',[
    ['Recordar el ensayo y la plaza',comprender]
  ])
 }
 function comprender(){
  scene('limites3','Viernes · En casa','Dani','Me dijo que prefería quedarse en casa antes que aguantar otra bronca mía. Yo creía que le cuidaba. En realidad le estaba controlando.',[
   ['Prepararme para la fiesta',borrador]
  ])
 }
 function borrador(){
  const zone=panel('noche1','Viernes · En mi cuarto','Me gustaría pedirle perdón. También me ha pedido que no le escriba.','Mi borrador · Sin enviar','«Te presioné para que me dijeras dónde estabas. Estuvo mal. Lo siento».');
  btn(zone,'Guardar la nota y apartar el móvil',()=>respeto('nota'),'track');
  btn(zone,'Pedir a Eva que se la lleve',()=>respeto('eva'),'track');
  btn(zone,'Llamar a un amigo para hablar',()=>respeto('amigo'),'track')
 }
 function respeto(r){
  f.repair=r;
  if(r==='eva')chat('eva','puentes1','Chat con Eva','Pensaba que por medio de otra persona sí valía.',[
   ['Dani','¿Le llevas una nota mañana?','19:11'],['Eva','Le llegaría igual, Dani. Si quiere espacio, dáselo. Podemos hablar tú y yo.','19:12']
  ],[['«Tienes razón. Me la quedo».',sabado]]);
  else scene('plaza2','Esa noche','Dani',r==='amigo'?'Le he contado a un amigo lo que me pasa cuando Pablo no me contesta. Ha quedado en llamarme mañana.':'La nota sigue en mi mesa. Mañana iré con mis amigos sin buscar a Pablo.',[['Llegar al sábado',sabado]])
 }
 function sabado(){
  scene('plaza2','Sábado · Antes de la fiesta','Dani','Me han entrado ganas de mirar si Pablo está en línea. He guardado el móvil y he salido con mis amigos.',[
   ['Ver la fiesta como Pablo',fiestaPablo]
  ])
 }
 function fiestaPablo(){
  partida(3,'Pablo',viernes+1);
  scene(f.guitarra?'semana3':'puentes3','Sábado · Fiesta del instituto','Pablo',(f.guitarra?'He tocado la canción entera sin mirar el móvil. ¡Hasta me ha salido el solo! ':'He visto el concierto con Eva. Hacía tiempo que no salía así. ')+'Dani ha respetado mi espacio.',[
   ['Una semana después',fin]
  ])
 }
 function fin(){
  cierre('Pablo y Dani','Volver a salir sin dar explicaciones',[
   ['limites0','Pablo · Antes',f.insiste==='eva'?'Hasta les pedía pruebas a mis amigas. Pensé que lo más fácil era no salir.':f.insiste==='parar'?'Aquella noche dejó de escribir, pero tardé días en dejar de mirar el móvil mientras tocaba.':'Ensayaba con la guitarra pensando en cómo evitar la siguiente discusión.'],
   ['aulas0','Pablo · Con Eva',f.chatAntes===undefined?'He vuelto a hacer planes con mis amigos. Todavía no quiero hablar con Dani.':(f.chatAntes?'Eva me contestó enseguida. ':'Se lo conté en la puerta. ')+'Entramos juntos al instituto. No tuve que enfrentarme a Dani para pedir ayuda.'],
   ['orienta2','Dani · Hoy',(f.repair==='eva'?'Eva me ayudó a ver que con la nota seguía insistiendo. ':f.repair==='amigo'?'Un amigo me escuchó. ':'La nota sigue sin enviar. ')+'Sigo hablando con Clara e Irene. Pablo no tiene que demostrarme dónde está para que yo me quede tranquilo.']
  ])
 }
 return [inicio,mapa,semana,fiesta]
}
