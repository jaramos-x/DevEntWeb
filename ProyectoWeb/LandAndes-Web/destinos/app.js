const destinosPeru = [
  {
    id: 1,
    etiqueta: "Andes",
    titulo: "Montaña y naturaleza",
    resumen: "Recorre pueblos andinos y disfruta vistas que se quedan contigo.",
    imagen: "img/laguna69.jpg",
    lugarExacto: "Laguna 69 y Cordillera Blanca — Huaraz, Áncash",
    ubicacion: "Parque Nacional Huascarán, Áncash",
    descripcion: "Ubicada a más de 4,600 metros sobre el nivel del mar, la Cordillera Blanca ofrece lagunas de color turquesa intenso alimentadas por glaciares milenarios y rodeadas de nevados imponentes.",
    razones: [
      "Rutas de senderismo rodeadas de nevados como el Huascarán y Chacraraju.",
      "Pueblos tradicionales como Caraz y Yungay con gastronomía andina auténtica.",
      "Fotografía de paisajes de alta montaña únicos en Sudamérica."
    ],
    mejorEpoca: "Mayo a septiembre"
  },
  {
    id: 2,
    etiqueta: "Cusco",
    titulo: "Historia y cultura",
    resumen: "Conoce Machu Picchu, el Valle Sagrado y la vida cusqueña.",
    imagen: "img/machu-picchu.jpg",
    lugarExacto: "Santuario Histórico de Machu Picchu y Valle Sagrado",
    ubicacion: "Ciudadela de Machu Picchu, Cusco",
    descripcion: "La antigua ciudadela inca se alza entre montañas cubiertas de neblina, conectando arquitectura de piedra perfeccionada con terrazas agrícolas y caminos ancestrales.",
    razones: [
      "Patrimonio Mundial y una de las maravillas arquitectónicas más importantes del mundo.",
      "Convivencia viva con comunidades quechuas en Ollantaytambo y Pisac.",
      "Rutas en tren panorámico junto al río Vilcanota."
    ],
    mejorEpoca: "Abril a octubre"
  },
  {
    id: 3,
    etiqueta: "Costa norte",
    titulo: "Mar y descanso",
    resumen: "Combina playas tranquilas con sabores frescos del norte peruano.",
    imagen: "img/mancora.jpg",
    lugarExacto: "Playas de Máncora y Vichayito",
    ubicacion: "Talara, Piura",
    descripcion: "Con sol casi todo el año y aguas tibias gracias al encuentro de corrientes marinas, la costa norte es el refugio ideal para desconectar frente al océano Pacífico.",
    razones: [
      "Clima cálido permanente y atardeceres despejados frente al mar.",
      "Gastronomía marina fresca: ceviche de mero, sudados y langostinos.",
      "Avistamiento de ballenas jorobadas entre julio y octubre."
    ],
    mejorEpoca: "Todo el año"
  },
  {
    id: 4,
    etiqueta: "Selva",
    titulo: "Ríos y cataratas",
    resumen: "Explora senderos verdes y descubre rincones llenos de agua y vida.",
    imagen: "img/catarata.jpeg",
    lugarExacto: "Catarata de Ahuashiyacu y Laguna Azul",
    ubicacion: "Tarapoto, San Martín",
    descripcion: "En el corazón de la selva alta, caídas de agua cristalina descienden entre paredes de roca cubiertas de helechos, orquídeas y aves amazónicas.",
    razones: [
      "Pozas naturales refrescantes rodeadas de bosque nuboso.",
      "Observación de fauna silvestre como el gallito de las rocas y mariposas.",
      "Rutas accesibles ideales para combinar naturaleza y descanso."
    ],
    mejorEpoca: "Junio a septiembre"
  },
  {
    id: 5,
    etiqueta: "Altiplano",
    titulo: "Islas y tradición viva",
    resumen: "Navega sobre el lago navegable más alto del mundo y sus islas.",
    imagen: "img/titicaca.jpg",
    lugarExacto: "Lago Titicaca, Islas de los Uros y Taquile",
    ubicacion: "Puno, Altiplano Peruano",
    descripcion: "A 3,812 metros de altitud, el Lago Titicaca resguarda islas artificiales construidas íntegramente con totora y comunidades que conservan el arte textil ancestral.",
    razones: [
      "Navegación en balsas tradicionales de totora junto a familias locales.",
      "Arte textil de Taquile reconocido como Patrimonio Cultural Inmaterial.",
      "Cielos despejados con luz intensa y vistas panorámicas de la cordillera."
    ],
    mejorEpoca: "Mayo a octubre"
  },
  {
    id: 6,
    etiqueta: "Costa sur",
    titulo: "Dunas y reserva marina",
    resumen: "Aventura en el desierto costero y fauna silvestre junto al océano.",
    imagen: "img/oasis.jpg",
    lugarExacto: "Reserva Nacional de Paracas y Oasis de Huacachina",
    ubicacion: "Pisco e Ica, Región Ica",
    descripcion: "Un contraste fascinante donde las dunas doradas del desierto se encuentran directamente con acantilados rojizos y una reserva marina llena de vida.",
    razones: [
      "Paseos en bote hacia las Islas Ballestas para ver lobos marinos y pingüinos de Humboldt.",
      "Recorridos en tubulares y sandboarding al atardecer en Huacachina.",
      "Ruta del pisco y viñedos tradicionales a pocas horas de Lima."
    ],
    mejorEpoca: "Todo el año"
  },
  {
    id: 7,
    etiqueta: "Arequipa",
    titulo: "Cañones y arquitectura",
    resumen: "Recorre la Ciudad Blanca y contempla el vuelo del cóndor andino.",
    imagen: "img/colca.jpg",
    lugarExacto: "Cañón del Colca y Centro Histórico de Sillar",
    ubicacion: "Chivay / Caylloma, Arequipa",
    descripcion: "Rodeada por tres volcanes, Arequipa combina casonas coloniales talladas en piedra volcánica blanca con uno de los cañones más profundos del planeta.",
    razones: [
      "Mirador Cruz del Cóndor para observar el planeo de cóndores al amanecer.",
      "Andenería prehispánica en uso a lo largo de todo el valle del Colca.",
      "Gastronomía arequipeña tradicional en picanterías históricas."
    ],
    mejorEpoca: "Abril a noviembre"
  },
  {
    id: 8,
    etiqueta: "Amazonas",
    titulo: "Fortaleza entre nubes",
    resumen: "Descubre murallas ancestrales y cataratas gigantes en el bosque.",
    imagen: "img/kuelap.jpg",
    lugarExacto: "Fortaleza de Kuélap y Catarata de Gocta",
    ubicacion: "Chachapoyas, Amazonas",
    descripcion: "Construida por la cultura Chachapoyas en lo alto de los Andes amazónicos, Kuélap destaca por sus murallas de hasta 20 metros y recintos circulares rodeados de bosque.",
    razones: [
      "Acceso mediante el primer sistema de telecabinas del Perú sobre el valle.",
      "Cercanía a Gocta, una de las caídas de agua más altas del mundo (771 m).",
      "Arqueología preincaica lejos del turismo masivo tradicional."
    ],
    mejorEpoca: "Mayo a octubre"
  }
];

// Referencias al DOM
const gridContainer = document.getElementById("destinosGrid");
const modalElement = document.getElementById("destinoModal");
const bsModal = new bootstrap.Modal(modalElement);

// Elementos internos del Modal
const modalImagen = document.getElementById("modalImagen");
const modalRegion = document.getElementById("modalRegion");
const modalUbicacion = document.getElementById("modalUbicacion");
const modalCategoria = document.getElementById("modalCategoria");
const modalTitulo = document.getElementById("modalTitulo");
const modalLugarExacto = document.getElementById("modalLugarExacto");
const modalDescripcion = document.getElementById("modalDescripcion");
const modalRazonesLista = document.getElementById("modalRazonesLista");
const modalEpoca = document.getElementById("modalEpoca");
const btnPlanificar = document.getElementById("btnPlanificarDestino");

function renderizarDestinos() {
  gridContainer.innerHTML = "";

  destinosPeru.forEach((destino) => {
    const col = document.createElement("div");
    col.className = "col";

    col.innerHTML = `
      <article class="card h-100 bg-white la-destino-card" tabindex="0">
        <div class="position-relative la-card-img-box">
          <img src="${destino.imagen}" alt="${destino.lugarExacto}" class="w-100 h-100 object-fit-cover" loading="lazy">
          <span class="la-card-tab">${destino.etiqueta}</span>
        </div>
        <div class="card-body p-4">
          <h3 class="card-title fw-bold la-card-title mb-2">${destino.titulo}</h3>
          <p class="card-text la-card-text mb-0">${destino.resumen}</p>
        </div>
      </article>
    `;

    const card = col.querySelector(".la-destino-card");
    card.addEventListener("click", () => abrirModal(destino));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter") abrirModal(destino);
    });

    gridContainer.appendChild(col);
  });
}

function abrirModal(destino) {
  modalImagen.src = destino.imagen;
  modalImagen.alt = destino.lugarExacto;

  modalRegion.textContent = destino.etiqueta;
  modalUbicacion.textContent = `📍 ${destino.ubicacion}`;
  modalCategoria.textContent = `Destino · ${destino.etiqueta}`;
  modalTitulo.textContent = destino.titulo;
  modalLugarExacto.textContent = destino.lugarExacto;
  modalDescripcion.textContent = destino.descripcion;
  modalEpoca.textContent = destino.mejorEpoca;

  modalRazonesLista.innerHTML = "";
  destino.razones.forEach((razon) => {
    const li = document.createElement("li");
    li.textContent = razon;
    modalRazonesLista.appendChild(li);
  });

  btnPlanificar.onclick = () => {
  bsModal.hide();
  window.parent.postMessage(
    { accion: "irAReservas", destino: destino.etiqueta },
    "*"
    );
  };

  bsModal.show();
}

renderizarDestinos();