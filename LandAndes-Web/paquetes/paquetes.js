const PAQUETES_DATA = [
  {
    id: "cusco-magico",
    lugar: "Cusco",
    duracion: "4D / 3N",
    titulo: "Cusco y Machu Picchu",
    destinoReserva: "Cusco - Machu Picchu",
    categoria: "cultura",
    precio: "S/ 1,290",
    imagen: "imagenes/machu-picchu.jpg",
    descripcion: "Recorre la ciudadela inca, el Valle Sagrado y la historia viva con tren y guía local.",
    itinerario: [
      "Día 1: Recepción en Cusco y City Tour arqueológico.",
      "Día 2: Valle Sagrado (Pisac y Ollantaytambo) + tren a Aguas Calientes.",
      "Día 3: Visita a Machu Picchu y retorno a Cusco.",
      "Día 4: Mañana libre y traslado al aeropuerto."
    ]
  },
  {
    id: "andes-lagunas",
    lugar: "Andes",
    duracion: "5D / 4N",
    titulo: "Montaña y lagunas",
    destinoReserva: "Cusco - Laguna Humantay",
    categoria: "aventura",
    precio: "S/ 1,540",
    imagen: "../imagenes/andes.jpg",
    descripcion: "Camina entre cumbres andinas, lagunas turquesa y paisajes de altura con aclimatación.",
    itinerario: [
      "Día 1: Llegada a Cusco y aclimatación.",
      "Día 2: Caminata a la Laguna Humantay.",
      "Día 3: Ruta de altura y miradores andinos.",
      "Día 4: Ascenso a Vinicunca y retorno.",
      "Día 5: Desayuno y traslado de salida."
    ]
  },
  {
    id: "costa-norte-mar",
    lugar: "Costa norte",
    duracion: "4D / 3N",
    titulo: "Mar y descanso",
    destinoReserva: "Máncora - Punta Sal",
    categoria: "naturaleza",
    precio: "S/ 1,150",
    imagen: "../imagenes/costa-norte.jpg",
    descripcion: "Combina playas tranquilas, sol y gastronomía fresca frente al mar del norte peruano.",
    itinerario: [
      "Día 1: Llegada al norte y tarde libre en playa.",
      "Día 2: Nado con tortugas y paseo costero.",
      "Día 3: Día de descanso y atardecer frente al mar.",
      "Día 4: Mañana libre y traslado de retorno."
    ]
  },
  {
    id: "selva-cataratas",
    lugar: "Selva",
    duracion: "3D / 2N",
    titulo: "Ríos y cataratas",
    destinoReserva: "Chanchamayo - Oxapampa",
    categoria: "naturaleza",
    precio: "S/ 780",
    imagen: "imagenes/Ríos-catarata.jpg",
    descripcion: "Explora senderos verdes, cataratas cristalinas y rutas de café en la selva.",
    itinerario: [
      "Día 1: Catarata local y ruta cafetalera.",
      "Día 2: Pozas naturales y bosque nublado.",
      "Día 3: Sendero ecológico y retorno."
    ]
  },
  {
    id: "valle-sagrado",
    lugar: "Pisac",
    duracion: "3D / 2N",
    titulo: "Andenes y tradición",
    destinoReserva: "Valle Sagrado, Cusco",
    categoria: "cultura",
    precio: "S/ 960",
    imagen: "imagenes/andes pisac.jpg",
    descripcion: "Visita pueblos tradicionales, terrazas incas y mercados locales entre montañas.",
    itinerario: [
      "Día 1: Chinchero, Moray y salineras de Maras.",
      "Día 2: Ollantaytambo y cultura local.",
      "Día 3: Pisac y retorno."
    ]
  },
  {
    id: "cusco-historico",
    lugar: "Cusco centro",
    duracion: "3D / 2N",
    titulo: "Historia y arquitectura",
    destinoReserva: "Cusco",
    categoria: "cultura",
    precio: "S/ 840",
    imagen: "../imagenes/cuzco.jpg",
    descripcion: "Pasea por calles de piedra, plazas coloniales y miradores con vistas del valle.",
    itinerario: [
      "Día 1: Arribo y recorrido por el centro histórico.",
      "Día 2: Conjuntos arqueológicos cercanos a la ciudad.",
      "Día 3: San Blas y despedida."
    ]
  },
  {
    id: "travesia-cordillera",
    lugar: "Cordillera",
    duracion: "5D / 4N",
    titulo: "Ruta de alta montaña",
    destinoReserva: "Huaraz - Cordillera",
    categoria: "aventura",
    precio: "S/ 1,420",
    imagen: "imagenes/Montaña-lagunas.jpg",
    descripcion: "Aventura en altura con vistas panorámicas de nevados y quebradas naturales.",
    itinerario: [
      "Día 1: Recepción y aclimatación progresiva.",
      "Día 2: Trekking a laguna de altura.",
      "Día 3: Miradores de cordillera.",
      "Día 4: Sendero de montaña y retorno.",
      "Día 5: Traslado de salida."
    ]
  },
  {
    id: "brisa-nortena",
    lugar: "Punta Sal",
    duracion: "3D / 2N",
    titulo: "Sol y brisa marina",
    destinoReserva: "Punta Sal",
    categoria: "naturaleza",
    precio: "S/ 890",
    imagen: "../imagenes/costa-norte.jpg",
    descripcion: "Escapada relajante junto al océano con días soleados y descanso sin prisas.",
    itinerario: [
      "Día 1: Llegada y tarde libre frente al mar.",
      "Día 2: Día de playa y descanso.",
      "Día 3: Mañana libre y retorno."
    ]
  }
];

const grid = document.getElementById("grid-paquetes");
const botonesFiltro = document.querySelectorAll(".filtro-btn");
const modal = document.getElementById("modal-detalle");
const modalBody = document.getElementById("modal-body");

function renderizarPaquetes(categoria = "todos") {
  const filtrados = categoria === "todos"
    ? PAQUETES_DATA
    : PAQUETES_DATA.filter(p => p.categoria === categoria);

  grid.innerHTML = filtrados.map(paquete => `
    <article class="paquete-card">
      <div class="card-media">
        <img src="${paquete.imagen}" alt="${paquete.titulo}" loading="lazy">
        <span class="chip-lugar">${paquete.lugar}</span>
      </div>
      <div class="card-body">
        <span class="card-meta-top">${paquete.duracion}</span>
        <h3>${paquete.titulo}</h3>
        <p class="card-desc">${paquete.descripcion}</p>
        <div class="card-footer">
          <div class="precio-box">
            <span>Desde</span>
            <strong>${paquete.precio}</strong>
          </div>
          <div class="card-actions">
            <button class="btn-outline" type="button" onclick="abrirDetalle('${paquete.id}')">Ver</button>
            <button class="btn-solid" type="button" onclick="reservarPaquete('${paquete.destinoReserva}')">Reservar</button>
          </div>
        </div>
      </div>
    </article>
  `).join("");

  if (window.parent && typeof window.parent.ajustarAlturaPaquetes === "function") {
    requestAnimationFrame(() => window.parent.ajustarAlturaPaquetes());
  }
}

botonesFiltro.forEach(btn => {
  btn.addEventListener("click", () => {
    botonesFiltro.forEach(b => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderizarPaquetes(btn.dataset.categoria);
  });
});

window.abrirDetalle = function(id) {
  const paquete = PAQUETES_DATA.find(p => p.id === id);
  if (!paquete) return;

  modalBody.innerHTML = `
    <div class="modal-top">
      <div>
        <span class="card-meta-top">${paquete.lugar} · ${paquete.duracion}</span>
        <h3>${paquete.titulo}</h3>
      </div>
      <button class="btn-cerrar" type="button" aria-label="Cerrar" onclick="modal.close()">✕</button>
    </div>
    <p class="card-desc">${paquete.descripcion}</p>
    <h4>Itinerario:</h4>
    <ul class="itinerario-lista">
      ${paquete.itinerario.map(dia => `<li>${dia}</li>`).join("")}
    </ul>
    <div class="card-footer">
      <div class="precio-box">
        <span>Desde</span>
        <strong>${paquete.precio}</strong>
      </div>
      <button class="btn-solid" type="button" onclick="modal.close(); reservarPaquete('${paquete.destinoReserva}')">
        Reservar paquete →
      </button>
    </div>
  `;
  modal.showModal();
};

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

window.reservarPaquete = function(destino) {
  window.parent.postMessage({
    accion: "irAReservas",
    destino: destino
  }, "*");
};

renderizarPaquetes();