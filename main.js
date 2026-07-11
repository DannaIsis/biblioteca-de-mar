// Etiquetas de las 8 estanterías (cronológicas, contenido real confirmado).
const ETIQUETAS = [
  'El primer hechizo',
  'Los mundos que nadie más veía',
  'Lo que exigiste sin pedir permiso',
  'Donde el hambre encontró páginas',
  'Lo que empezaste a comprender demasiado pronto',
  'Los días difíciles',
  'Cuando decidiste irte',
  'Entre química y bruja'
];

const OPCIONES_REACCION = [
  'Un abrazo al corazón',
  'Mariposas en el estómago',
  'Sorprendida!'
];

// Contenido real, confirmado.
const CONTENIDO = [
  {
    fragmento: 'Llegué con el verano del siglo. Antes de tener nombre, ya era esperada. Antes de abrir los ojos, ya era amada.',
    edad: 'Yo, recién llegada',
    opciones: OPCIONES_REACCION,
    carta: {
      fecha: '0 - 2 años',
      cuerpo: 'Llegué con el verano del siglo, a darle un renacer a la familia. Traje suerte y ganas de hacerlo todo. Fui deseada y amada desde antes de existir. Tuve un carácter fuerte desde el primer llanto, y aun así me cuidaron con esmero; mi piel delicada, mis ansias de atención, todo. Sabía que era amada, y lo usaba para estar bien. Bastaba con que llegara a un lugar para que quisieran cuidarme: mis ojos y mi mirada eran casi un hechizo inmediato. No hice nada para merecerlo. Solo llegué.',
      firma: 'Yo, recién llegada'
    },
    poder: {
      nombre: 'La Guardiana del Primer Hechizo',
      justificacion: 'Se despertó porque antes de saber nada del mundo, ya contabas con un hechizo protector muy poderoso. Y ese amor te dio una seguridad que nadie tuvo que enseñarte.'
    }
  },
  {
    fragmento: 'Trepaba todo lo que veía. No había obstáculo lo bastante grande, ni literal ni metafóricamente.',
    edad: 'Yo, a los cuatro años',
    opciones: OPCIONES_REACCION,
    carta: {
      fecha: '4 años',
      cuerpo: 'Era curiosa e incansable. Indomable. Trepaba todo lo que encontraba; de verdad y en sentido figurado, no había obstáculo suficientemente grande para mí. Empecé a saber lo que quería y a defenderlo, aunque no siempre lo entendiera del todo. Me gustaba esconderme para crear mil mundos que nadie más entendía. Hablaba idiomas inventados. Lo imaginaba todo. Nadie me dio permiso para hacerlo, simplemente lo hice.',
      firma: 'Yo, a los cuatro años'
    },
    poder: {
      nombre: 'La Arquitecta de Mundos Propios',
      justificacion: 'Se fortaleció cuando descubriste que podías construir lugares enteros solo con la imaginación, y que no necesitabas que nadie más los entendiera para que fueran reales.'
    }
  },
  {
    fragmento: 'No había adulto que se topara con pared conmigo. Sabía que merecía respeto, y jamás agaché la cabeza ante una edad.',
    edad: 'Yo, entre los cinco y los diez años',
    opciones: OPCIONES_REACCION,
    carta: {
      fecha: '5 - 10 años',
      cuerpo: 'Fui una niña brillante. Mi mente ágil y mi fuerza me permitieron navegar la niñez sin volverme invisible como el resto, sin dejarme minimizar ni subestimar. Sabía que merecía respeto y dignidad, y jamás agaché la cabeza solo porque alguien fuera adulto. Pero también hubo un suceso oscuro: la cirugía del apéndice. No fue grave, pero puso a temblar a quienes me amaban, y a mí me dejó dos lecciones que tardé en entender del todo: que soy fuerte, aunque no tengo que serlo siempre. Y que también podía delegar mi cuidado en quienes me amaban.',
      firma: 'Yo, entre los cinco y los diez años'
    },
    poder: {
      nombre: 'La Custodia de su Propia Dignidad',
      justificacion: 'Se despertó porque exigiste respeto antes de tener edad para exigir nada, y se fortaleció cuando aprendiste que ser fuerte no significa cuidarte siempre sola.'
    }
  },
  {
    fragmento: 'Devoraba líneas como si siempre tuviera hambre. Fue aquí donde encontré la magia real: estaba en las páginas.',
    edad: 'Yo, entre los diez y los quince años',
    opciones: OPCIONES_REACCION,
    carta: {
      fecha: '10 - 15 años',
      cuerpo: 'Desde niña me gustaban los cuentos y las historias, pero fue aquí donde empecé a leer en serio. Devoraba líneas como si siempre tuviera hambre. Fue aquí donde encontré la magia de verdad: no estaba en ningún otro sitio, estaba en las letras. Mi genialidad empezó a multiplicarse. De genia y sabia, empecé mi propio camino.',
      firma: 'Yo, entre los diez y los quince años'
    },
    poder: {
      nombre: 'La Devoradora de Páginas Infinitas',
      justificacion: 'Se despertó porque descubriste que el hambre que sentías tenía una respuesta exacta, y nunca dejaste de alimentarla.'
    }
  },
  {
    fragmento: 'Empecé a comprender lo oscuro que es el mundo. Esa verdad aún no dolía tanto, pero ya me frustraba.',
    edad: 'Yo, entre los quince y los dieciocho años',
    opciones: OPCIONES_REACCION,
    carta: {
      fecha: '15 - 18 años',
      cuerpo: 'Aquí empecé a comprender lo oscuro que puede ser el mundo. Se formaron, firmes, mis primeros ideales. Sentía que comprendía las cosas antes que los demás, y esa verdad todavía no dolía del todo, pero ya me frustraba. Probé muchos caminos: arte, teatro, ciencias; y en todos brillé. No sabía todavía cuál era el mío, así que los probé todos.',
      firma: 'Yo, entre los quince y los dieciocho años'
    },
    poder: {
      nombre: 'La Polímata Precoz',
      justificacion: 'Se fortaleció cuando entendiste el mundo antes de tener edad para que dejara de doler, y aun así seguiste probando caminos en vez de quedarte quieta.'
    }
  },
  {
    fragmento: 'Siempre supe que era diferente. El amor que me rodeaba me protegió un tiempo de algunas verdades del mundo. Pero el tiempo hace lo suyo.',
    edad: 'Yo, entre los diecinueve y los veinte años',
    opciones: OPCIONES_REACCION,
    carta: {
      fecha: '19 - 20 años',
      cuerpo: 'Siempre había sabido que era diferente. Quizá el amor que me rodeaba me protegió durante un tiempo de algunas verdades. Pero el tiempo hace lo suyo, y empecé a sentirme extraña incluso en mi propio hogar. A la par del caos que vivía el mundo, el caos dentro de mí empezó a gobernar. Casi me apago. Pero por muy fuerte que fuera esa enfermedad, mi fuerza pudo más. Supe qué hacer, busqué ayuda, y encontré poco a poco el camino de vuelta. Empecé a ponerle nombre a mis diferencias. Y aprendí a no culparme por ellas.',
      firma: 'Yo, entre los diecinueve y los veinte años'
    },
    poder: {
      nombre: 'La que se Nombró a Sí Misma',
      justificacion: 'Se despertó porque, en el momento más oscuro, buscaste ayuda en vez de desaparecer, y porque después le pusiste nombre a lo que te hacía diferente, sin usarlo nunca en tu contra.'
    }
  },
  {
    fragmento: 'Me fui del lugar que siempre me amó y me cuidó. Ahora sé, con certeza, que puedo sola.',
    edad: 'Yo, entre los veinte y los veinticinco años',
    opciones: OPCIONES_REACCION,
    carta: {
      fecha: '19 - 25 años',
      cuerpo: 'Irme de casa, del lugar que siempre me amó y me cuidó, fue un gran cambio. Pero tuve la fuerza de tomar el camino que elegí, y he aprendido mucho desde entonces. Ahora sé con certeza que puedo sola, que no hay ciudad lo bastante grande, que no hay mundo que me limite. He absorbido tanto en la ciudad que ahora habito. Tanto el laboratorio como la calle han sido lugares de experimento, y mi precisión y mi inteligencia han sabido dominarlos a los dos.',
      firma: 'Yo, entre los veinte y los veinticinco años'
    },
    poder: {
      nombre: 'La Cartógrafa de Ciudades Propias',
      justificacion: 'Se fortaleció cuando dejaste el lugar que te protegía y descubriste que ningún lugar nuevo era demasiado grande para ti.'
    }
  },
  {
    fragmento: 'Me he convertido en una mujer impresionante. Entre química y bruja, entre científica y maga.',
    edad: 'Yo, ahora',
    opciones: OPCIONES_REACCION,
    carta: {
      fecha: '26 años',
      cuerpo: 'Me he convertido en una mujer impresionante. Entre química y bruja, entre científica y maga. Sabia, docta, consciente, empática. Aunque mi visión del mundo a veces me haga sufrir y perder la esperanza, soy incansable en hacer lo correcto, y esa visión requiere valentía. He cosechado esa valentía y esa fuerza desde la cuna. He tejido redes de apoyo. He encontrado en la amistad una magia escondida. Y he aprendido cuánto de mi genialidad puedo compartir con los demás.',
      firma: 'Yo, ahora'
    },
    poder: {
      nombre: 'La Alquimista de lo Cotidiano',
      justificacion: 'Se despertó porque uniste, sin renunciar a ninguna, la científica y la maga que siempre fuiste, y porque decidiste compartir esa genialidad en vez de guardártela.'
    }
  }
];

// Cada reacción (igual en las 8 estanterías) se asocia a un tono.
// El tono dominante entre las 8 reacciones elegidas determina qué
// identidad final se revela en la Sala Final.
const REACCION_TONOS = {
  'Un abrazo al corazón': 'ternura',
  'Mariposas en el estómago': 'intensidad',
  'Sorprendida!': 'sorpresa'
};

// 3 identidades finales posibles. `indices` señala qué 3 poderes de
// CONTENIDO se citan en la justificación (no los 8, según Fase 2/3).
const TITULOS_FINALES = {
  ternura: {
    titulo: 'La Tejedora de Hechizos Cotidianos',
    indices: [0, 7, 5],
    justificacion: 'El hechizo con el que llegaste al mundo nunca se apagó: lo convertiste en algo que tejes todos los días, incluso en los días en que tuviste que aprender a nombrarte a ti misma.'
  },
  intensidad: {
    titulo: 'La Custodia de Caminos Propios',
    indices: [2, 6, 5],
    justificacion: 'La misma dignidad que exigiste de niña es la que, años después, te llevó a irte y construir un camino que nadie más habría podido trazar por ti.'
  },
  sorpresa: {
    titulo: 'La Arquitecta de Mundos Alquímicos',
    indices: [1, 4, 7],
    justificacion: 'Nunca dejaste de construir mundos propios, y con el tiempo aprendiste a mezclarlos con precisión, hasta volver casi científica a tu propia imaginación.'
  }
};

const ORDEN_PRIORIDAD_TONOS = ['ternura', 'intensidad', 'sorpresa'];

const STORAGE_KEY = 'biblioteca-versiones-estado';

function estadoInicial() {
  return {
    pantalla: 'umbral',
    estanteriasExploradas: [],
    estanteriaActual: null,
    reacciones: {},
    tituloFinalKey: null,
    sonidoActivo: true
  };
}

function cargarEstado() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (guardado) return JSON.parse(guardado);
  } catch (e) {
    // Si localStorage falla (privado, cuota, etc.) seguimos sin persistencia.
  }
  return estadoInicial();
}

function guardarEstado() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
  } catch (e) {
    // No es crítico: la sesión sigue funcionando solo en memoria.
  }
}

let estado = cargarEstado();

function irA(pantalla, indice) {
  estado.pantalla = pantalla;
  if (typeof indice === 'number') {
    estado.estanteriaActual = indice;
  }
  guardarEstado();
  render();
}

function toggleSonido() {
  estado.sonidoActivo = !estado.sonidoActivo;
  guardarEstado();
  render();
}

function elegirReaccion(texto) {
  estado.reacciones[estado.estanteriaActual] = texto;
  guardarEstado();
  irA('carta', estado.estanteriaActual);
}

function completarEstanteria() {
  const i = estado.estanteriaActual;
  if (!estado.estanteriasExploradas.includes(i)) {
    estado.estanteriasExploradas.push(i);
  }
  estado.estanteriaActual = null;
  guardarEstado();
  irA('vestibulo');
}

// Determina el tono dominante entre las reacciones elegidas y lo
// fija en el estado la primera vez, para que no cambie si se
// revisita la Sala Final en la misma sesión (Fase 3, estado
// haVisitadoSalaFinal).
function irASalaFinal() {
  if (!estado.tituloFinalKey) {
    const conteo = { ternura: 0, intensidad: 0, sorpresa: 0 };
    Object.values(estado.reacciones).forEach(texto => {
      const tono = REACCION_TONOS[texto];
      if (tono) conteo[tono] += 1;
    });
    let mejor = ORDEN_PRIORIDAD_TONOS[0];
    ORDEN_PRIORIDAD_TONOS.forEach(tono => {
      if (conteo[tono] > conteo[mejor]) mejor = tono;
    });
    estado.tituloFinalKey = mejor;
  }
  guardarEstado();
  irA('sala_final');
}

function reiniciar() {
  estado = estadoInicial();
  guardarEstado();
  render();
}

function vistaUmbral() {
  const div = document.createElement('div');
  div.className = 'screen umbral';
  div.innerHTML = `
    <div class="umbral__luz"></div>
    <p class="umbral__texto">Esta puerta ha estado aquí más tiempo del que imaginas. Hoy se abre.
    <br><br>
    Dentro hay ocho estanterías. Cada una guarda un libro escrito por una
    versión tuya de otro momento — una carta dirigida a ti, a quien esto
    lea después. Ábrelas en el orden que quieras. Cuando las hayas leído
    todas, se abrirá una sala que aún no conoces.</p>
    <button class="btn" id="btn-entrar">Entrar</button>
  `;
  div.querySelector('#btn-entrar').addEventListener('click', () => irA('vestibulo'));
  return div;
}

function vistaVestibulo() {
  const div = document.createElement('div');
  div.className = 'screen vestibulo';

  const exploradas = estado.estanteriasExploradas.length;

  const estantesHtml = ETIQUETAS.map((etiqueta, i) => {
    const explorada = estado.estanteriasExploradas.includes(i);
    return `
      <div class="estante ${explorada ? 'estante--explorada' : ''}" data-indice="${i}">
        <img class="estante__portada" src="assets/img/estanteria-cover.png" alt="">
        <div class="estante__etiqueta">${etiqueta}</div>
      </div>
    `;
  }).join('');

  div.innerHTML = `
    <h1 class="vestibulo__titulo">La Biblioteca de Mar</h1>
    <p class="vestibulo__instruccion">Toca una libro para descubrir lo que guarda.</p>
    <p class="vestibulo__progreso">${exploradas} / 8 exploradas</p>
    <p class="vestibulo__pista">Cuando hayas explorado las 8 estanterías, se abrirá la sala final.</p>
    <div class="estanterias">${estantesHtml}</div>
    ${exploradas === 8 ? '<button class="btn btn--sala-final" id="btn-sala-final">Entrar a la sala final</button>' : ''}
  `;

  div.querySelectorAll('.estante').forEach(el => {
    el.addEventListener('click', () => {
      const indice = parseInt(el.dataset.indice, 10);
      irA('fragmento', indice);
    });
  });

  if (exploradas === 8) {
    div.querySelector('#btn-sala-final').addEventListener('click', irASalaFinal);
  }

  return div;
}

function vistaFragmento() {
  const item = CONTENIDO[estado.estanteriaActual];
  const div = document.createElement('div');
  div.className = 'screen fragmento';

  const opcionesHtml = item.opciones.map(op => `<button class="btn btn--opcion">${op}</button>`).join('');

  div.innerHTML = `
    <p class="fragmento__edad">${item.edad}</p>
    <p class="fragmento__texto">${item.fragmento}</p>
    <p class="fragmento__pregunta">¿Qué te hace sentir?</p>
    <div class="opciones">${opcionesHtml}</div>
  `;

  div.querySelectorAll('.btn--opcion').forEach((btn, idx) => {
    btn.addEventListener('click', () => elegirReaccion(item.opciones[idx]));
  });

  return div;
}

function vistaCarta() {
  const item = CONTENIDO[estado.estanteriaActual];
  const div = document.createElement('div');
  div.className = 'screen carta';

  div.innerHTML = `
    <div class="carta__hoja">
      <img class="carta__marco" src="assets/img/carta-marco.png" alt="">
      <p class="carta__fecha">${item.carta.fecha}</p>
      <hr class="carta__linea">
      <p class="carta__cuerpo">${item.carta.cuerpo}</p>
      <hr class="carta__linea">
      <p class="carta__firma">${item.carta.firma}</p>
    </div>
    <button class="btn" id="btn-continuar-carta">Continuar</button>
  `;

  div.querySelector('#btn-continuar-carta').addEventListener('click', () => irA('poder', estado.estanteriaActual));

  return div;
}

function vistaPoder() {
  const item = CONTENIDO[estado.estanteriaActual];
  const div = document.createElement('div');
  div.className = 'screen poder';

  div.innerHTML = `
    <div class="poder__ficha">
      <p class="poder__etiqueta">Carta de poder descubierta</p>
      <p class="poder__nombre">⟡ ${item.poder.nombre} ⟡</p>
      <p class="poder__justificacion">${item.poder.justificacion}</p>
    </div>
    <button class="btn" id="btn-volver-vestibulo">Volver al vestíbulo</button>
  `;

  div.querySelector('#btn-volver-vestibulo').addEventListener('click', completarEstanteria);

  return div;
}

function vistaSalaFinal() {
  const div = document.createElement('div');
  div.className = 'screen sala-final';

  const final = TITULOS_FINALES[estado.tituloFinalKey];

  const fichasHtml = CONTENIDO.map((item, i) => `
    <div class="ficha-mini" style="animation-delay: ${i * 90}ms">
      <span class="ficha-mini__nombre">${item.poder.nombre}</span>
    </div>
  `).join('');

  const palabrasTitulo = final.titulo.split(' ').map((palabra, i) => `
    <span class="titulo-final__palabra" style="animation-delay: ${i * 220}ms">${palabra}</span>
  `).join(' ');

  div.innerHTML = `
    <h1 class="sala-final__titulo">La sala de los nombres</h1>
    <p class="sala-final__intro">Los ocho libros están abiertos sobre la mesa. Juntos dicen quién eres, o al menos una parte de lo que eres.</p>
    <div class="fichas-mini">${fichasHtml}</div>
    <h2 class="titulo-final">${palabrasTitulo}</h2>
    <p class="titulo-final__justificacion">${final.justificacion}</p>
    <button class="btn" id="btn-continuar-final">Continuar</button>
  `;

  div.querySelector('#btn-continuar-final').addEventListener('click', () => irA('cierre'));

  return div;
}

function vistaCierre() {
  const div = document.createElement('div');
  div.className = 'screen cierre';

  div.innerHTML = `
    <p class="cierre__texto">La biblioteca sigue aquí. Siempre puedes volver.</p>
    <div class="cierre__acciones">
      <button class="btn" id="btn-revisar">Revisar un libro</button>
      <button class="btn btn--tenue" id="btn-reiniciar">Empezar de nuevo</button>
    </div>
  `;

  div.querySelector('#btn-revisar').addEventListener('click', () => irA('vestibulo'));
  div.querySelector('#btn-reiniciar').addEventListener('click', reiniciar);

  return div;
}

function render() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="fondo">
      <div class="fondo__overlay"></div>
      <div class="fondo__polvo"></div>
    </div>
  `;

  const control = document.createElement('button');
  control.className = 'control-sonido';
  control.textContent = estado.sonidoActivo ? '♪' : '♪̶';
  control.addEventListener('click', toggleSonido);
  app.appendChild(control);

  const vistas = {
    umbral: vistaUmbral,
    vestibulo: vistaVestibulo,
    fragmento: vistaFragmento,
    carta: vistaCarta,
    poder: vistaPoder,
    sala_final: vistaSalaFinal,
    cierre: vistaCierre
  };

  const construirVista = vistas[estado.pantalla] || vistaUmbral;
  app.appendChild(construirVista());
}

render();
