'use strict';
// Noticias resumidas sin fotografías, nombres de víctimas ni enlaces a contenidos sensibles.
const noticias=[
 {question:'¿Y si ese vídeo solo enseñaba un día de muchos?',
  intro:'Si muestra una agresión sexual o si descubres que llevan semanas haciendo daño a alguien, avisa ya a un adulto. No tienes que ver el vídeo entero ni reenviarlo para que te crean.',
  casos:[
   ['Alicante · El País · 2022','Una agresión llegó a otros móviles','Varios menores grabaron una agresión a una compañera. El vídeo circuló por mensajes y redes. La Fiscalía de Menores investigó lo ocurrido.'],
   ['Difusión · RTVE · 2013','También se investigó a quien lo pasó','La Policía Nacional detuvo a una alumna de 14 años por su presunta participación en la difusión de un vídeo íntimo de una compañera de instituto.'],
   ['Barcelona · RTVE · 2023','El acoso llevaba tiempo ocurriendo','En Vallirana, un juzgado de menores impuso a cuatro jóvenes tres años de internamiento en un centro cerrado y cuatro de libertad vigilada por acoso y agresiones sexuales a un compañero.']
  ],
  takeaway:'Reenviar imágenes íntimas sin permiso puede ser delito. Una detención no es una condena. Cuenta a un adulto dónde lo viste sin copiar el archivo.',
  more:true},
 {question:'¿Qué se borró de verdad?',
  intro:'La «foto bomba» desapareció del chat de Lara. La copia siguió existiendo.',
  casos:[
   ['Gales del Sur · Policía · 2023','Chantaje a través de Snapchat','Un adulto amenazó con publicar imágenes de menores. Usó sobre todo Snapchat. Fue condenado a once años por varios delitos.'],
   ['Almería · Diario de Almería · 2025','Los regalos parecían parte del juego','La policía detuvo a un adulto que, según la investigación, fingía ser menor y ofrecía regalos en un juego para pedir fotos íntimas.']
  ],
  prevencion:'No hagas ni envíes fotos o vídeos íntimos, ni siquiera «de una vez».',
  limite:'Si te llega algo así, no lo abras, guardes ni reenvíes.',
  takeaway:'Si te chantajean, no es culpa tuya. No vayas a la cita, no pagues ni envíes más. Busca ayuda adulta y policial ahora.'},
 {question:'¿Qué cambió entre el lunes y el martes?',
  intro:'Pablo quiso compartir el camino a casa. Al día siguiente dijo que no. ¿Por qué terminó sin salir?',
  casos:[
   ['La Vanguardia · 2026','De Instagram al instituto','Una joven contó que a los 17 años su novio le prohibía tener seguidores chicos. Después quiso decidir también con quién podía quedar.'],
   ['La Vanguardia · 2026','Una foto para evitar la bronca','Otra joven relató que su pareja le exigía fotos para demostrar que ya estaba en casa. Acabó organizando sus salidas pensando en cómo evitar una discusión.'],
   ['Valladolid · Cadena SER · 2017','También vigilaba sus conversaciones','Un hombre condenado por maltratar a su pareja controlaba sus redes y leía sus mensajes de WhatsApp con amistades y familiares.']
  ],
  takeaway:'Querer a alguien no da derecho a vigilarle. Si te pasa, busca apoyo en privado. Si eres tú quien insiste, para, respeta la distancia y pide ayuda.'}
];
function cerrarHistoria({i,page,name,title,frames,menu,add,art,btn,modal}){
 const info=noticias[i];
 function vista(cls,label){
  page.replaceChildren();page.className='case finalCase '+cls;
  page.setAttribute('aria-label',label);page.scrollTop=0;page.focus({preventScroll:true});
  const body=add(page,'div','paper');
  add(body,'b','kicker',label);
  return body
 }
 function comic(){
  const body=vista('comic','Fin de la historia · '+name);
  add(body,'h1','',title);
  const strip=add(body,'section','strip');
  for(const [key,when,msg] of frames){
   const f=add(strip,'article','panel');const pic=add(f,'div','panelPic');art(pic,key);
   add(f,'b','',when);add(f,'p','','«'+msg+'»')
  }
  const nav=add(body,'div','decide');btn(nav,'Casos reales y qué hacer',real,'do','next');btn(nav,'Historias',menu,'btn','menu')
 }
 function real(){
  const body=vista('press','Fuera de la ficción · '+historias[i].title);
  add(body,'h1','',info.question);add(body,'p','lead',info.intro);
  const clippings=add(body,'section',info.casos.length===3?'clippings triple':'clippings');
  for(const [source,headline,txt] of info.casos){
   const item=add(clippings,'article','cut');add(item,'b','',source);add(item,'h2','',headline);add(item,'p','',txt)
  }
  if(info.prevencion){
   const box=add(body,'section','takeaway barrera');
   add(box,'strong','',info.prevencion);
   add(box,'p','',info.limite);
   add(box,'p','',info.takeaway);
   body.insertBefore(box,clippings)
  }else add(body,'p','takeaway',info.takeaway);
  add(body,'p','helps','Puedes hablar en privado con tutoría, Orientación o una persona adulta de confianza. En España, 017 para ayuda digital y 112 si hay peligro inmediato.');
  const nav=add(body,'div','decide');
  btn(nav,'Volver a las historias',menu,'do','menu');
  if(info.more)btn(nav,'Lectura opcional sobre acoso y suicidio',()=>modal('Antes de leer',[
   'Este caso menciona la muerte de un adolescente por suicidio. Puedes dejarlo aquí. Si prefieres leerlo, te recomendamos hacerlo con tu tutor o tutora.'
  ],[['Leer con acompañamiento',apoyo],['Volver a las historias',menu]]),'btn','book')
 }
 function apoyo(){
  const body=vista('press special','Lectura opcional · Con acompañamiento');
  add(body,'h1','','Cuando alguien dice «no puedo más»');
  const item=add(body,'article','cut');
  add(item,'b','','Gipuzkoa · RTVE · 2011');
  add(item,'p','','En Hondarribia, un adolescente que había sufrido acoso murió por suicidio. Un tribunal reconoció el daño que le causaron las agresiones y las humillaciones repetidas. La indemnización fue por ese daño.');
  add(body,'p','lead','El suicidio nunca se explica por una sola causa. Pedir ayuda puede cambiar lo que pase después. Si te ocurre a ti o te preocupa alguien, no esperes a estar seguro para hablar.');
  add(body,'p','takeaway','Puedes decir «Me preocupa que puedas hacerte daño. Me quedo contigo y buscamos a un adulto ahora». No lo guardes en secreto ni intentes resolverlo a solas. Si hay peligro inmediato, llama al 112.');
  const nav=add(body,'div','decide');btn(nav,'Volver a las historias',menu,'do','menu')
 }
 comic()
}
