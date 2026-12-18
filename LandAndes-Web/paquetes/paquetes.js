// =========================================================
// BLOQUE 1: CATÁLOGO DE PAQUETES Y FORMATO
// Datos base de los 8 paquetes turísticos y formato en soles.
// =========================================================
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

const CLAVE_CARRITO = "landandes_carrito_v1";

const formatoMoneda = new Intl.NumberFormat("es-PE", {
  style: "currency",
  currency: "PEN"
});

// =========================================================
// BLOQUE 2: REFERENCIAS DEL DOM Y ESTADO DEL CARRITO
// Se inicializa carrito antes de registrar eventos.
// =========================================================
const grid = document.getElementById("grid-paquetes");
const botonesFiltro = document.querySelectorAll(".filtro-btn");
const modal = document.getElementById("modal-detalle");
const modalBody = document.getElementById("modal-body");

const modalReserva = document.getElementById("modal-reserva");
const formReserva = document.getElementById("form-reserva");
const adultosInput = document.getElementById("reserva-adultos");
const ninosInput = document.getElementById("reserva-ninos");
const precioInput = document.getElementById("reserva-precio");
const fechaInput = document.getElementById("reserva-fecha");

const btnAbrirCarrito = document.getElementById("abrir-carrito");
const btnCerrarCarrito = document.getElementById("cerrar-carrito");
const modalCarrito = document.getElementById("modal-carrito");
const listaCarrito = document.getElementById("lista-carrito");
const totalCarritoEl = document.getElementById("total-carrito");
const contadorCarritoEl = document.getElementById("contador-carrito");

const btnPagar = document.getElementById("btn-pagar");
const btnCerrarPago = document.getElementById("cerrar-pago");
const modalPago = document.getElementById("modal-pago");
const formPago = document.getElementById("form-pago");
const totalPagoEl = document.getElementById("total-pago");

const modalConfirmacion = document.getElementById("modal-confirmacion");
const detalleConfirmacion = document.getElementById("detalle-confirmacion");
const btnCerrarConfirmacion = document.getElementById("cerrar-confirmacion");

let carrito = cargarCarrito();

// =========================================================
// BLOQUE 3: PERSISTENCIA DEL CARRITO (localStorage)
// Carga, guarda y notifica cambios a otras pestañas o al
// documento padre cuando se ejecuta dentro de un iframe.
// =========================================================
function cargarCarrito() {
  try {
    const raw = localStorage.getItem(CLAVE_CARRITO);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function guardarCarrito() {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  renderizarCarrito();

  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ accion: "carritoActualizado", clave: CLAVE_CARRITO }, "*");
  }
}

function obtenerTotalCarrito() {
  return carrito.reduce((acc, item) => acc + Number(item.total || 0), 0);
}

function obtenerTotalItems() {
  return carrito.reduce((acc, item) => acc + Number(item.pasajeros || 1), 0);
}

// =========================================================
// BLOQUE 4: RENDERIZADO Y FILTROS DE PAQUETES
// Dibuja las tarjetas según la categoría seleccionada.
// =========================================================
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
            <button class="btn-outline" type="button" data-ver="${paquete.id}">Ver</button>
            <button class="btn-solid" type="button" data-reservar="${paquete.id}">Reservar</button>
          </div>
        </div>
      </div>
    </article>
  `).join("");

  if (window.parent && typeof window.parent.ajustarAlturaPaquetes === "function") {
    requestAnimationFrame(() => window.parent.ajustarAlturaPaquetes());
  }
}

grid?.addEventListener("click", (e) => {
  const btnVer = e.target.closest("[data-ver]");
  if (btnVer) {
    abrirDetalle(btnVer.dataset.ver);
    return;
  }

  const btnReservar = e.target.closest("[data-reservar]");
  if (btnReservar) {
    reservarPaquete(btnReservar.dataset.reservar);
  }
});

botonesFiltro.forEach(btn => {
  btn.addEventListener("click", () => {
    botonesFiltro.forEach(b => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderizarPaquetes(btn.dataset.categoria);
  });
});

// =========================================================
// BLOQUE 5: MODAL DE DETALLE / ITINERARIO
// Muestra la descripción e itinerario completo del paquete.
// =========================================================
window.abrirDetalle = function (id) {
  const paquete = PAQUETES_DATA.find(p => p.id === id);
  if (!paquete) return;

  modalBody.innerHTML = `
    <div class="modal-top">
      <div>
        <span class="card-meta-top">${paquete.lugar} · ${paquete.duracion}</span>
        <h3>${paquete.titulo}</h3>
      </div>
      <button class="btn-cerrar" type="button" id="cerrar-detalle" aria-label="Cerrar">✕</button>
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
      <button class="btn-solid" type="button" id="reservar-desde-detalle">
        Reservar paquete →
      </button>
    </div>
  `;

  document.getElementById("cerrar-detalle")?.addEventListener("click", () => modal.close());
  document.getElementById("reservar-desde-detalle")?.addEventListener("click", () => {
    modal.close();
    reservarPaquete(paquete.id);
  });

  modal.showModal();
};

modal?.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

// =========================================================
// BLOQUE 6: SISTEMA DE RESERVA DE PAQUETES
// Calcula totales en vivo, valida pasajeros y agrega al carrito.
// =========================================================
window.reservarPaquete = function (id) {
  const paquete = PAQUETES_DATA.find(p => p.id === id);
  if (!paquete) return;

  formReserva.reset();
  document.getElementById("confirmacion-reserva").hidden = true;
  formReserva.hidden = false;

  document.getElementById("reserva-paquete").value = paquete.titulo;
  precioInput.value = Number(paquete.precio.replace(/[^\d]/g, ""));

  const hoy = new Date();
  hoy.setMinutes(hoy.getMinutes() - hoy.getTimezoneOffset());
  fechaInput.min = hoy.toISOString().split("T")[0];

  calcularTotal();
  modalReserva.showModal();
};

function calcularTotal() {
  const precio = Number(precioInput.value);
  const adultos = Number(adultosInput.value);
  const ninos = Number(ninosInput.value);
  const pasajeros = adultos + ninos;

  const cantidadesValidas =
    Number.isInteger(adultos) &&
    Number.isInteger(ninos) &&
    adultos >= 1 &&
    ninos >= 0 &&
    pasajeros <= 30;

  if (!cantidadesValidas) {
    document.getElementById("total-pasajeros").textContent = "Cantidad no válida";
    document.getElementById("total-reserva").textContent = "Revisar pasajeros";
    return null;
  }

  const total = precio * pasajeros;
  document.getElementById("precio-unitario").textContent = formatoMoneda.format(precio);
  document.getElementById("total-pasajeros").textContent = pasajeros;
  document.getElementById("total-reserva").textContent = formatoMoneda.format(total);

  return total;
}

adultosInput?.addEventListener("input", calcularTotal);
ninosInput?.addEventListener("input", calcularTotal);

formReserva?.addEventListener("submit", (event) => {
  event.preventDefault();

  const total = calcularTotal();
  if (total === null) {
    alert("Ingresa una cantidad válida de pasajeros.");
    return;
  }
  if (!formReserva.reportValidity()) return;

  const nombre = document.getElementById("reserva-nombre").value.trim();
  const correo = document.getElementById("reserva-correo").value.trim();
  const paquete = document.getElementById("reserva-paquete").value;
  const fecha = fechaInput.value;
  const adultos = Number(adultosInput.value);
  const ninos = Number(ninosInput.value);
  const pasajeros = adultos + ninos;

  carrito.push({
    paquete,
    nombre,
    correo,
    fecha,
    adultos,
    ninos,
    pasajeros,
    total
  });
  guardarCarrito();

  const confirmacion = document.getElementById("confirmacion-reserva");
  confirmacion.replaceChildren();

  const titulo = document.createElement("h3");
  titulo.textContent = "¡Reserva agregada al carrito!";
  confirmacion.appendChild(titulo);

  [
    ["Cliente", nombre],
    ["Paquete", paquete],
    ["Fecha", fecha],
    ["Adultos", adultos],
    ["Niños", ninos],
    ["Total", formatoMoneda.format(total)]
  ].forEach(([etiqueta, valor]) => {
    const parrafo = document.createElement("p");
    const negrita = document.createElement("strong");
    negrita.textContent = etiqueta + ": ";
    parrafo.appendChild(negrita);
    parrafo.appendChild(document.createTextNode(valor));
    confirmacion.appendChild(parrafo);
  });

  const aviso = document.createElement("p");
  aviso.textContent = "Se sincronizó con tu carrito en esta y otras pestañas abiertas.";
  confirmacion.appendChild(aviso);

  formReserva.hidden = true;
  confirmacion.hidden = false;
});

document.getElementById("cerrar-reserva")?.addEventListener("click", () => modalReserva.close());
modalReserva?.addEventListener("click", (e) => {
  if (e.target === modalReserva) modalReserva.close();
});

// =========================================================
// BLOQUE 7: CARRITO, PAGO SIMULADO Y SINCRONIZACIÓN
// Renderiza ítems, permite quitar, pagar y escuchar storage.
// =========================================================
function renderizarCarrito() {
  if (contadorCarritoEl) {
    contadorCarritoEl.textContent = obtenerTotalItems();
  }

  const total = obtenerTotalCarrito();
  if (totalCarritoEl) totalCarritoEl.textContent = formatoMoneda.format(total);
  if (totalPagoEl) totalPagoEl.textContent = formatoMoneda.format(total);

  if (!listaCarrito) return;

  if (carrito.length === 0) {
    listaCarrito.innerHTML = `<p class="card-desc">Tu carrito está vacío.</p>`;
    return;
  }

  listaCarrito.innerHTML = carrito.map((item, idx) => `
    <div class="item-carrito">
      <div>
        <strong>${item.paquete}</strong>
        <p>${item.nombre} · Fecha: ${item.fecha} · Pasajeros: ${item.pasajeros} (${item.adultos} ad / ${item.ninos} ni)</p>
        <strong>${formatoMoneda.format(item.total)}</strong>
      </div>
      <button type="button" class="btn-outline" data-quitar="${idx}">Quitar</button>
    </div>
  `).join("");
}

listaCarrito?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-quitar]");
  if (!btn) return;
  carrito.splice(Number(btn.dataset.quitar), 1);
  guardarCarrito();
});

btnAbrirCarrito?.addEventListener("click", () => {
  renderizarCarrito();
  modalCarrito?.showModal();
});

btnCerrarCarrito?.addEventListener("click", () => modalCarrito?.close());
modalCarrito?.addEventListener("click", (e) => {
  if (e.target === modalCarrito) modalCarrito.close();
});

btnPagar?.addEventListener("click", () => {
  if (carrito.length === 0) {
    alert("Agrega al menos un paquete antes de continuar.");
    return;
  }
  renderizarCarrito();
  modalCarrito?.close();
  modalPago?.showModal();
});

btnCerrarPago?.addEventListener("click", () => modalPago?.close());
modalPago?.addEventListener("click", (e) => {
  if (e.target === modalPago) modalPago.close();
});

formPago?.addEventListener("submit", (e) => {
  e.preventDefault();
  const metodo = new FormData(formPago).get("metodo-pago");
  const totalPagado = obtenerTotalCarrito();

  if (detalleConfirmacion) {
    detalleConfirmacion.innerHTML = `
      <p><strong>Método de pago:</strong> ${metodo}</p>
      <p><strong>Reservas incluidas:</strong> ${carrito.length}</p>
      <p><strong>Total simulado:</strong> ${formatoMoneda.format(totalPagado)}</p>
    `;
  }

  carrito = [];
  guardarCarrito();
  formPago.reset();
  modalPago?.close();
  modalConfirmacion?.showModal();
});

btnCerrarConfirmacion?.addEventListener("click", () => modalConfirmacion?.close());
modalConfirmacion?.addEventListener("click", (e) => {
  if (e.target === modalConfirmacion) modalConfirmacion.close();
});

window.addEventListener("storage", (event) => {
  if (event.key === CLAVE_CARRITO) {
    carrito = cargarCarrito();
    renderizarCarrito();
  }
});

// =========================================================
// BLOQUE 8: INICIALIZACIÓN
// Renderiza el catálogo y el estado inicial del carrito.
// =========================================================
renderizarPaquetes();
renderizarCarrito();