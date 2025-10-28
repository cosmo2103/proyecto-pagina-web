let DATA = null;

const FALLBACK_DATA = {
  "tipos": [
    {
      "nombre": "Escalada deportiva",
      "descripcion": "La escalada deportiva es una disciplina que consiste en escalar por paredes de roca (naturales o artificiales) o en rocódromos, usando principalmente la fuerza, el equilibrio y la técnica. A diferencia de otras modalidades, la escalada deportiva se caracteriza por rutas con seguros fijos (pernos) preinstalados en la pared, que el escalador enlaza con su cuerda para la protección mientras asciende. El objetivo es completar la ruta, que presenta distintos desafíos según el tamaño de los agarres, la inclinación y los puntos de reposo. ",
      "imagen": "imagenes/alberto-gines.avif"
    },
    {
      "nombre": "Boulder",
      "descripcion": "La escalada boulder es una disciplina de escalada que se practica a baja altura (generalmente hasta 4 o 5 metros) sin el uso de cuerdas ni arneses, y con la protección de colchones gruesos (crash pads) en el suelo. El objetivo es escalar bloques cortos y desafiantes, resolviendo el recorrido o problema utilizando agarres de un color específico y superando los límites físicos y mentales. ",
      "imagen": "imagenes/descargar.jpg"
    },
    {
      "nombre": "Escalada tradicional",
      "descripcion": "La escalada tradicional es una modalidad de escalada de roca en la que los escaladores colocan su propio equipo de protección temporal en grietas o agujeros de la pared a medida que ascienden, para luego retirarlo al descender. Este estilo se diferencia de la escalada deportiva, donde la vía ya está equipada con anclajes fijos (parabolts). Requiere más habilidad, autosuficiencia y un conocimiento profundo del equipo, ya que no se depende de protecciones preinstaladas. ",
      "imagen": "imagenes/descargar (1).jpg"
    },
    {
      "nombre": "Escalada en hielo",
      "descripcion": "La escalada en hielo es una disciplina de montaña que consiste en ascender paredes de roca cubiertas de hielo o cascadas congeladas, utilizando equipo especializado como piolets y crampones. Esta actividad combina desafío físico, habilidad técnica y conocimiento del entorno. ",
      "imagen": "imagenes/descargar (2).jpg"
    }
  ],
  "materiales": [
    {
      "nombre": "Arnés",
      "descripcion": "Elemento de seguridad que conecta al escalador con la cuerda.",
      "imagen": "imagenes/descargar (3).jpg"
    },
    {
      "nombre": "Cuerda dinámica",
      "descripcion": "Diseñada para absorber el impacto de una caída.",
      "imagen": "imagenes/descargar (4).jpg"
    },
    {
      "nombre": "Casco",
      "descripcion": "Protege de caídas de rocas o golpes accidentales.",
      "imagen": "imagenes/Vega-casco-escalada-montanismo-Salewa-gris.jpg"
    },
    {
      "nombre": "Mosquetones y cintas exprés",
      "descripcion": "Permiten conectar la cuerda a los seguros de la pared. Deben ser resistentes y ligeros.",
      "imagen": "imagenes/descargar (5).jpg"
    }
  ],
  "parques": [
    {
      "nombre": "Suesca",
      "ubicacion": "Cundinamarca, Colombia",
      "descripcion": "Considerado el epicentro de la escalada en Colombia, con más de 400 rutas.",
      "imagen": "imagenes/descargar (6).jpg"
    },
    {
      "nombre": "El Peñol de Guatapé",
      "ubicacion": "Antioquia, Colombia",
      "descripcion": "Un monolito icónico de 220 metros con rutas de escalada y vistas panorámicas.",
      "imagen": "imagenes/descargar (7).jpg"
    },
    {
      "nombre": "Machetá",
      "ubicacion": "Cundinamarca, Colombia",
      "descripcion": "Un destino natural con rutas para todos los niveles, ideal para practicar escalada deportiva.",
      "imagen": "imagenes/descargar (8).jpg"
    }
  ]
};

async function loadData(){
  try {
    const res = await fetch('data.json', {cache: "no-store"});
    if (!res.ok) throw new Error('No se pudo obtener data.json: ' + res.status);
    const json = await res.json();
    console.log('Datos cargados desde data.json');
    DATA = json;
  } catch (err) {
    console.warn('No se pudo cargar data.json, usando datos embebidos. Error:', err);
    DATA = FALLBACK_DATA;
  }
}

function renderSection(key){
  const main = document.getElementById('contenido');
  if (!DATA) {
    main.innerHTML = '<p>Cargando...</p>';
    return;
  }

  if (key === 'inicio') {
    main.innerHTML = `
      <section class="intro">
        <h2>Bienvenido al mundo de la escalada</h2>
        <p>  La escalada es una actividad que consiste en realizar ascensos sobre paredes, valiéndose de la fuerza física propia. Se considera escalada todo ascenso con las extremidades inferiores (pies y piernas; en algunos casos también se podría llegar a utilizar la rodilla, por si hubiera alguna pared al lado) y las extremidades superiores (brazos y manos). En la escalada hay alturas que implican un peligro considerable y con el objetivo de tener seguridad se utiliza equipo de protección.

En origen, la escalada aparece como una actividad derivada del montañismo. Entonces se consideraba solo como un medio de entrenamiento para los recorridos de montaña. Fue en el siglo XIX cuando la actividad nació en Alemania del Este (Dresde) y en Inglaterra (el distrito de los Lagos).

A lo largo de un siglo, el material evolucionó al ritmo de las actuaciones de los escaladores y a la inversa. Las vías de dificultades crecientes aparecieron con los tiempos: 1913, nivel 5; 1917, nivel 6; 1970, nivel 7; 1983, nivel 8; 1991, nivel 9... La existencia de rocódromos a partir de los años 1960 dio un auténtico empuje a la evolución de la disciplina.

La escalada se considera, a menudo, como un deporte de riesgo, aunque conviene distinguir diferentes prácticas. Habitualmente, se practica con un equipo que permite evolucionar con seguridad, pero existe una práctica más extrema llamada «solo integral», donde el escalador evoluciona sin ninguna seguridad. Esta práctica en particular ha sido popularizada por las películas de Jean-Paul Janssen, La vie au bout des doigts ("La vida en la punta de los dedos", 1982) y Opéra Vertical, en las que Patrick Edlinger evoluciona en solitario en sitios como los faros de Buoux y las Gargantas del Verdon.</p>
        <img src="${FALLBACK_DATA.tipos[0].imagen}" alt="Escalada" class="intro-img">
      </section>
    `;
    return;
  }

  if (!['tipos','materiales','parques'].includes(key)) {
    main.innerHTML = '<p>Sección no encontrada</p>';
    return;
  }

  const items = DATA[key];
  let html = `<h2>${key === 'tipos' ? 'Tipos de Escalada' : key === 'materiales' ? 'Materiales' : 'Parques de Escalada'}</h2>`;
  html += '<div class="grid">';
  items.forEach(item => {
    html += `
      <article class="card">
        <img src="${item.imagen}" alt="${escapeHtml(item.nombre)}">
        <h3>${escapeHtml(item.nombre)}</h3>
        ${ item.ubicacion ? `<p><strong>Ubicación:</strong> ${escapeHtml(item.ubicacion)}</p>` : '' }
        <p>${escapeHtml(item.descripcion)}</p>
      </article>
    `;
  });
  html += '</div>';
  main.innerHTML = html;
}

function escapeHtml(str){
  if (!str) return '';
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function setupUI(){
  document.getElementById('btn-inicio').addEventListener('click', ()=> renderSection('inicio'));
  document.getElementById('btn-tipos').addEventListener('click', ()=> renderSection('tipos'));
  document.getElementById('btn-materiales').addEventListener('click', ()=> renderSection('materiales'));
  document.getElementById('btn-parques').addEventListener('click', ()=> renderSection('parques'));
}

async function init(){
  await loadData();
  setupUI();
  renderSection('inicio');
}

init();
