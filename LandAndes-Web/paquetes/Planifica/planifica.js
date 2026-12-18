// =========================================================
// BLOQUE 1: CONSTANTES, CATÁLOGOS Y FORMATO
// Define la clave compartida del carrito/reservas, tarifas por
// región, factores de estilo, recargos y formato en soles.
// =========================================================
const CLAVE_RESERVAS = "landandes_reservas_v1";

const REGIONES = {
  cusco: {
    nombre: "Cusco y Valle Sagrado",
    tarifaDia: 260,
    actividades: {
      cultura: [
        "Recepción, aclimatación suave y recorrido por plazas y calles históricas.",
        "Valle Sagrado: terrazas agrícolas, mercados artesanales y pueblos tradicionales.",
        "Jornada principal en sitio arqueológico emblemático con guía local.",
        "Mañana libre para compras locales y traslado de retorno."
      ],
      aventura: [
        "Llegada, aclimatación progresiva y caminata de reconocimiento.",
        "Ruta de senderismo en altura y miradores panorámicos.",
        "Travesía por quebradas y valles con guía especializado.",
        "Caminata suave de cierre y retorno."
      ],
      naturaleza: [
        "Arribo tranquilo y tarde libre en entorno natural.",
        "Paseo por lagunas, miradores y zonas verdes del valle.",
        "Día de descanso, contacto con la naturaleza y gastronomía local.",
        "Mañana libre y traslado de salida."
      ]
    }
  },
  andes: {
    nombre: "Andes y Cordillera",
    tarifaDia: 240,
    actividades: {
      cultura: [
        "Llegada a zona altoandina y recorrido por comunidades locales.",
        "Visita a miradores, capillas y tradiciones de altura.",
        "Intercambio cultural y gastronomía andina.",
        "Traslado y despedida."
      ],
      aventura: [
        "Aclimatación y caminata corta por laguna de altura.",
        "Trekking hacia mirador de nevados y cumbres.",
        "Ruta de cordillera y senderos de montaña.",
        "Jornada de retorno con vistas panorámicas."
      ],
      naturaleza: [
        "Recepción y descanso para adaptación a la altura.",
        "Caminata pausada junto a lagunas y bofedales.",
        "Día libre para fotografía de paisaje y relax.",
        "Traslado de salida."
      ]
    }
  },
  selva: {
    nombre: "Selva Alta",
    tarifaDia: 195,
    actividades: {
      cultura: [
        "Llegada a ceja de selva y recorrido por finca cafetalera o cacaotera.",
        "Visita a talleres locales, miel y productos de la zona.",
        "Recorrido cultural por pueblos y miradores.",
        "Retorno."
      ],
      aventura: [
        "Ingreso a senderos de bosque nublado y miradores.",
        "Caminata hacia cataratas y pozas naturales.",
        "Ruta de exploración en quebradas y vegetación densa.",
        "Cierre y traslado."
      ],
      naturaleza: [
        "Llegada y tarde de descanso rodeado de vegetación.",
        "Visita a cataratas y baños en pozas naturales.",
        "Avistamiento de flora y fauna en sendero ecológico.",
        "Mañana libre y retorno."
      ]
    }
  },
  costa: {
    nombre: "Costa Norte",
    tarifaDia: 220,
    actividades: {
      cultura: [
        "Llegada al norte y recorrido por caletas y cultura pesquera.",
        "Ruta gastronómica costera y artesanía local.",
        "Paseo por miradores y malecón al atardecer.",
        "Retorno."
      ],
      aventura: [
        "Llegada y sesión introductoria de deportes acuáticos o caminata costera.",
        "Salida en bote y actividades en mar abierto.",
        "Ruta costera y miradores de playa.",
        "Jornada libre y retorno."
      ],
      naturaleza: [
        "Llegada y tarde libre frente al mar.",
        "Día de playa, sol y avistamiento marino.",
        "Descanso total y atardecer frente al océano.",
        "Mañana libre y traslado de salida."
      ]
    }
  }
};

const FACTOR_ESTILO = {
  cultura: 1.0,
  aventura: 1.12,
  naturaleza: 0.96
};

const RECARGO_ALOJAMIENTO = {
  estandar: 0,
  boutique: 110,
  superior: 240
};

const formatoMoneda = new Intl.NumberFormat("es-PE", {
  style: "currency",
  currency: "PEN"
});

// =========================================================
// BLOQUE 2: ESTADO EN MEMORIA Y REFERENCIAS DEL DOM
// Guarda la configuración activa del viaje y obtiene los nodos
// clave del modal, formulario, vista previa y carrito.
// =========================================================
const estado = {
  region: "cusco",
  dias: 4,
  estilo: "cultura",
  alojamiento: "estandar",
  extras: []
};

const modalPlanifica = document.getElementById("planifica-modal");
const contenedorPlanifica = document.getElementById("contenedor-planifica");
const seccionMisReservas = document.getElementById("mis-reservas");
const listaReservasEl = document.getElementById("lista-reservas");
const contadorReservasEl = document.getElementById("contador-reservas");
const contadorReservasBtn = document.getElementById("contador-reservas-btn");
const btnVerReservas = document.getElementById("btn-ver-reservas");
const selRegion = document.getElementById("sel-region");
const rngDias = document.getElementById("rng-dias");
const textoDias = document.getElementById("texto-dias");
const grupoEstilos = document.getElementById("grupo-estilos");
const grupoAlojamiento = document.getElementById("grupo-alojamiento");
const grupoExtras = document.getElementById("grupo-extras");
const fechaInput = document.getElementById("plan-fecha");
const nombreInput = document.getElementById("plan-nombre");
const telefonoInput = document.getElementById("plan-telefono");
const correoInput = document.getElementById("plan-correo");
const adultosInput = document.getElementById("plan-adultos");
const ninosInput = document.getElementById("plan-ninos");
const formPlanifica = document.getElementById("form-planifica");
const mensajeEstado = document.getElementById("mensaje-estado");

// =========================================================
// BLOQUE 3: COMUNICACIÓN CON EL IFRAME PADRE Y MODAL
// Controla abrir/cerrar la ventana flotante y avisa al shell
// principal para ajustar altura o sincronizar el carrito.
// =========================================================
function enviarMensajePadre(payload) {
  if (window.parent && window.parent !== window) {
    window.parent.postMessage(payload, "*");
  }
}

function notificarAlturaPadre() {
  enviarMensajePadre({ accion: "ajustarPlanifica" });
}

function abrirModalPlanifica({ mostrarCarrito = false } = {}) {
  if (!modalPlanifica) return;
  modalPlanifica.hidden = false;
  if (mostrarCarrito) {
    if (contenedorPlanifica) contenedorPlanifica.hidden = true;
    renderizarMisReservas(true);
  } else {
    activarFormulario();
  }
  enviarMensajePadre({ accion: "planificaAbierto" });
  notificarAlturaPadre();
}

function cerrarModalPlanifica() {
  if (!modalPlanifica) return;
  modalPlanifica.hidden = true;
  enviarMensajePadre({ accion: "planificaCerrado" });
}

function mostrarMensajeEstado(texto) {
  if (!mensajeEstado) return;
  mensajeEstado.hidden = false;
  mensajeEstado.textContent = texto;
  notificarAlturaPadre();
}

function activarFormulario() {
  if (contenedorPlanifica) {
    contenedorPlanifica.hidden = false;
  }
  renderizarVistaPrevia();
  notificarAlturaPadre();
  setTimeout(notificarAlturaPadre, 120);
}

// =========================================================
// BLOQUE 4: PERSISTENCIA DEL CARRITO (localStorage)
// Lee, guarda y sincroniza el contador de reservas para que
// persistan entre recargas o al volver a abrir el modal.
// =========================================================
function cargarReservas() {
  try {
    const raw = localStorage.getItem(CLAVE_RESERVAS);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function guardarReservas(reservas) {
  try {
    localStorage.setItem(CLAVE_RESERVAS, JSON.stringify(reservas));
    return true;
  } catch {
    return false;
  }
}

function sincronizarContadorReservas() {
  const total = cargarReservas().length;
  if (contadorReservasEl) contadorReservasEl.textContent = total;
  if (contadorReservasBtn) contadorReservasBtn.textContent = total;

  if (btnVerReservas) {
    btnVerReservas.innerHTML = total > 0
      ? `Ver tu reserva (<span id="contador-reservas-btn">${total}</span>)`
      : `Consulta tu reserva (<span id="contador-reservas-btn">0</span>)`;
  }
}

// =========================================================
// BLOQUE 5: CÁLCULO DE PRECIOS E ITINERARIO DINÁMICO
// Calcula tarifa por persona, pasajeros y total estimado, y
// arma el itinerario sugerido según días y estilo.
// =========================================================
function calcularPrecios() {
  const reg = REGIONES[estado.region] || REGIONES.cusco;
  const base = reg.tarifaDia * estado.dias * (FACTOR_ESTILO[estado.estilo] || 1);
  const alojamientoExtra = (RECARGO_ALOJAMIENTO[estado.alojamiento] || 0) * Math.max(1, estado.dias - 1);
  const extrasPorPersona = estado.extras.reduce((acc, ex) => acc + ex.precio, 0);

  const precioPersona = Math.round(base + alojamientoExtra + extrasPorPersona);
  const adultos = Number(adultosInput?.value);
  const ninos = Number(ninosInput?.value);
  const pasajeros = adultos + ninos;

  const valido =
    Number.isInteger(adultos) &&
    Number.isInteger(ninos) &&
    adultos >= 1 &&
    ninos >= 0 &&
    pasajeros <= 30;

  return {
    valido,
    precioPersona,
    pasajeros: valido ? pasajeros : 0,
    total: valido ? precioPersona * pasajeros : 0
  };
}

function generarItinerario() {
  const reg = REGIONES[estado.region] || REGIONES.cusco;
  const baseDias = reg.actividades[estado.estilo] || reg.actividades.cultura;
  const lista = [];

  for (let i = 1; i <= estado.dias; i++) {
    let textoDia;
    if (i === 1) {
      textoDia = baseDias[0];
    } else if (i === estado.dias && estado.dias > 2) {
      textoDia = baseDias[baseDias.length - 1];
    } else {
      textoDia = baseDias[(i - 1) % baseDias.length];
    }
    lista.push(`Día ${i}: ${textoDia}`);
  }

  return lista;
}

// =========================================================
// BLOQUE 6: RENDERIZADO DE VISTA PREVIA Y CARRITO
// Pinta el resumen en vivo y las tarjetas de reservas con
// acciones para mantener o eliminar cada reserva.
// =========================================================
function renderizarVistaPrevia() {
  const reg = REGIONES[estado.region] || REGIONES.cusco;
  const noches = Math.max(1, estado.dias - 1);

  if (textoDias) {
    textoDias.textContent = `${estado.dias} días / ${noches} noches`;
  }

  const estiloTexto = grupoEstilos?.querySelector(".is-active")?.textContent || estado.estilo;
  const alojTexto = grupoAlojamiento?.querySelector(".is-selected span")?.textContent || estado.alojamiento;

  const tituloEl = document.getElementById("resumen-titulo");
  const subtituloEl = document.getElementById("resumen-subtitulo");
  const precioPersonaEl = document.getElementById("precio-persona");
  const totalPasajerosEl = document.getElementById("total-pasajeros");
  const totalViajeEl = document.getElementById("total-viaje");
  const listaEl = document.getElementById("lista-itinerario");

  if (tituloEl) tituloEl.textContent = `${reg.nombre} · ${estado.dias}D/${noches}N`;
  if (subtituloEl) subtituloEl.textContent = `Estilo: ${estiloTexto} · Alojamiento: ${alojTexto}`;

  const calc = calcularPrecios();
  if (precioPersonaEl) precioPersonaEl.textContent = formatoMoneda.format(calc.precioPersona);
  if (totalPasajerosEl) totalPasajerosEl.textContent = calc.valido ? calc.pasajeros : "Revisar";
  if (totalViajeEl) {
    totalViajeEl.textContent = calc.valido
      ? formatoMoneda.format(calc.total)
      : "Cantidad no válida";
  }

  if (listaEl) {
    listaEl.innerHTML = generarItinerario().map(item => `<li>${item}</li>`).join("");
  }

  notificarAlturaPadre();
}

function renderizarMisReservas(forzarVisible = false) {
  if (!seccionMisReservas || !listaReservasEl) return;
  const reservas = cargarReservas();
  sincronizarContadorReservas();

  if (reservas.length === 0) {
    seccionMisReservas.hidden = true;
    listaReservasEl.innerHTML = "";
    notificarAlturaPadre();
    return;
  }

  if (forzarVisible || !seccionMisReservas.hidden) {
    seccionMisReservas.hidden = false;
  }

  listaReservasEl.innerHTML = reservas.map(r => {
    const estaMantenida = r.estadoReserva === "mantenida";
    return `
      <article class="reserva-item" data-codigo-reserva="${r.codigo}">
        <div class="reserva-item-top">
          <div>
            <strong>${r.codigo} · ${r.paquete}</strong>
            <span style="margin-left: 0.45rem; padding: 0.15rem 0.55rem; border-radius: 999px; font-size: 0.75rem; font-weight: 700; background: ${estaMantenida ? "var(--surface-soft)" : "var(--surface)"}; color: ${estaMantenida ? "var(--primary)" : "var(--text-muted)"}; border: 1px solid ${estaMantenida ? "var(--primary)" : "var(--border)"};">
              ${estaMantenida ? "Reserva mantenida" : "Pendiente de confirmar"}
            </span>
          </div>
          <strong class="reserva-precio">${formatoMoneda.format(r.total)}</strong>
        </div>
        <p class="muted">
          Cliente: <strong>${r.nombre}</strong> · Tel: ${r.telefono || "—"} · Correo: ${r.correo || "—"} · Salida: ${r.fecha} · Pasajeros: ${r.pasajeros} (${r.adultos} adultos, ${r.ninos} niños)
        </p>
        <p class="muted" style="margin-top: 0.25rem; font-size: 0.82rem;">
          Estilo: ${r.estiloTexto} · Alojamiento: ${r.alojTexto}${r.extras?.length ? ` · Extras: ${r.extras.join(", ")}` : ""}
        </p>
        <div class="reserva-acciones">
          <button type="button" class="btn-solid" data-mantener-reserva="${r.codigo}">
            ${estaMantenida ? "Mantenida" : "Mantener reserva"}
          </button>
          <button type="button" class="btn-outline" data-eliminar-reserva="${r.codigo}">
            Eliminar reserva
          </button>
        </div>
      </article>
    `;
  }).join("");

  notificarAlturaPadre();
  setTimeout(notificarAlturaPadre, 120);
}

// =========================================================
// BLOQUE 7: REINICIO DE FORMULARIO Y FECHA MÍNIMA
// Restaura campos, selecciones visuales y fecha mínima sin
// borrar las reservas guardadas en el carrito.
// =========================================================
function configurarFechaMinima() {
  if (!fechaInput) return;
  const hoy = new Date();
  hoy.setMinutes(hoy.getMinutes() - hoy.getTimezoneOffset());
  fechaInput.min = hoy.toISOString().split("T")[0];
  if (!fechaInput.value) {
    fechaInput.value = fechaInput.min;
  }
}

function reiniciarFormularioSinNavegar() {
  formPlanifica?.reset();
  estado.region = "cusco";
  estado.dias = 4;
  estado.estilo = "cultura";
  estado.alojamiento = "estandar";
  estado.extras = [];

  if (selRegion) selRegion.value = "cusco";
  if (rngDias) rngDias.value = "4";
  if (adultosInput) adultosInput.value = "2";
  if (ninosInput) ninosInput.value = "0";

  grupoEstilos?.querySelectorAll(".chip-btn").forEach((b, idx) => b.classList.toggle("is-active", idx === 0));
  grupoAlojamiento?.querySelectorAll(".opcion-card").forEach((c, idx) => c.classList.toggle("is-selected", idx === 0));
  grupoExtras?.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.checked = false;
  });

  if (mensajeEstado) {
    mensajeEstado.textContent = "";
    mensajeEstado.hidden = true;
  }

  configurarFechaMinima();
  renderizarVistaPrevia();
}

// =========================================================
// BLOQUE 8: EVENTOS DE CONTROLES Y REGISTRO DE RESERVA
// Valida el formulario, guarda en el carrito, limpia todo,
// cierra el modal y notifica al iframe padre.
// =========================================================
selRegion?.addEventListener("change", (e) => {
  estado.region = e.target.value;
  renderizarVistaPrevia();
});

rngDias?.addEventListener("input", (e) => {
  estado.dias = Number(e.target.value);
  renderizarVistaPrevia();
});

grupoEstilos?.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip-btn");
  if (!btn) return;
  grupoEstilos.querySelectorAll(".chip-btn").forEach(b => b.classList.remove("is-active"));
  btn.classList.add("is-active");
  estado.estilo = btn.dataset.estilo;
  renderizarVistaPrevia();
});

grupoAlojamiento?.addEventListener("change", (e) => {
  const radio = e.target.closest('input[name="alojamiento"]');
  if (!radio) return;
  grupoAlojamiento.querySelectorAll(".opcion-card").forEach(card => card.classList.remove("is-selected"));
  radio.closest(".opcion-card")?.classList.add("is-selected");
  estado.alojamiento = radio.value;
  renderizarVistaPrevia();
});

grupoExtras?.addEventListener("change", () => {
  estado.extras = Array.from(grupoExtras.querySelectorAll('input[type="checkbox"]:checked')).map(cb => ({
    nombre: cb.closest(".extra-item")?.querySelector("span")?.textContent.trim() || cb.value,
    precio: Number(cb.dataset.precio || 0)
  }));
  renderizarVistaPrevia();
});

adultosInput?.addEventListener("input", renderizarVistaPrevia);
ninosInput?.addEventListener("input", renderizarVistaPrevia);

formPlanifica?.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = nombreInput?.value.trim() || "";
  const telefono = telefonoInput?.value.trim() || "";
  const correo = correoInput?.value.trim() || "";
  const fecha = fechaInput?.value.trim() || "";
  const calc = calcularPrecios();

  if (!fecha) {
    mostrarMensajeEstado("Selecciona una fecha de salida.");
    fechaInput?.focus();
    return;
  }
  if (!nombre) {
    mostrarMensajeEstado("Ingresa tu nombre para registrar la reserva.");
    nombreInput?.focus();
    return;
  }
  if (!telefono) {
    mostrarMensajeEstado("Ingresa un número de teléfono.");
    telefonoInput?.focus();
    return;
  }
  if (!correo || !correoInput?.checkValidity()) {
    mostrarMensajeEstado("Ingresa un correo electrónico válido.");
    correoInput?.focus();
    return;
  }
  if (!calc.valido) {
    mostrarMensajeEstado("Revisa la cantidad de adultos y niños (mínimo 1 adulto, máximo 30 pasajeros).");
    adultosInput?.focus();
    return;
  }

  const reg = REGIONES[estado.region] || REGIONES.cusco;
  const noches = Math.max(1, estado.dias - 1);
  const estiloTexto = grupoEstilos?.querySelector(".is-active")?.textContent || estado.estilo;
  const alojTexto = grupoAlojamiento?.querySelector(".is-selected span")?.textContent || estado.alojamiento;
  const reservas = cargarReservas();
  const codigo = `LA-${Math.floor(1000 + Math.random() * 9000)}`;

  reservas.unshift({
    codigo,
    origen: "planifica",
    paquete: `${reg.nombre} (${estado.dias}D/${noches}N)`,
    region: estado.region,
    dias: estado.dias,
    noches,
    estilo: estado.estilo,
    alojamiento: estado.alojamiento,
    estiloTexto,
    alojTexto,
    extras: estado.extras.map(ex => ex.nombre),
    itinerario: generarItinerario(),
    nombre,
    telefono,
    correo,
    fecha,
    adultos: Number(adultosInput?.value || 1),
    ninos: Number(ninosInput?.value || 0),
    pasajeros: calc.pasajeros,
    precioPersona: calc.precioPersona,
    total: calc.total,
    estadoReserva: "pendiente"
  });

  guardarReservas(reservas);
  reiniciarFormularioSinNavegar();
  renderizarMisReservas(true);
  cerrarModalPlanifica();

  enviarMensajePadre({
    accion: "reservaAgregada",
    clave: CLAVE_RESERVAS,
    codigo,
    totalReservas: reservas.length
  });
});

// =========================================================
// BLOQUE 9: ACCIONES DEL CARRITO, CIERRE Y MENSAJES
// Permite mantener/eliminar reservas, cerrar el modal con Esc
// o backdrop y responder a órdenes del documento padre.
// =========================================================
document.querySelectorAll("[data-cerrar-planifica]").forEach((el) => {
  el.addEventListener("click", cerrarModalPlanifica);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalPlanifica && !modalPlanifica.hidden) {
    cerrarModalPlanifica();
  }
});

document.getElementById("btn-reset-plan")?.addEventListener("click", () => {
  reiniciarFormularioSinNavegar();
});

btnVerReservas?.addEventListener("click", () => {
  const reservas = cargarReservas();
  if (reservas.length > 0) {
    if (contenedorPlanifica) contenedorPlanifica.hidden = true;
    renderizarMisReservas(true);
    seccionMisReservas?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    notificarAlturaPadre();
  } else {
    enviarMensajePadre({ accion: "irAConsultaReserva" });
  }
});

document.getElementById("btn-nueva-reserva")?.addEventListener("click", () => {
  activarFormulario();
  reiniciarFormularioSinNavegar();
  nombreInput?.focus();
});

listaReservasEl?.addEventListener("click", (e) => {
  const btnMantener = e.target.closest("[data-mantener-reserva]");
  if (btnMantener) {
    const codigo = btnMantener.dataset.mantenerReserva;
    const actualizadas = cargarReservas().map(r =>
      r.codigo === codigo ? { ...r, estadoReserva: "mantenida" } : r
    );
    guardarReservas(actualizadas);
    renderizarMisReservas(true);
    mostrarMensajeEstado(`La reserva ${codigo} se mantiene activa en tus reservas.`);
    enviarMensajePadre({ accion: "carritoActualizado", clave: CLAVE_RESERVAS });
    return;
  }

  const btnEliminar = e.target.closest("[data-eliminar-reserva]");
  if (btnEliminar) {
    const codigo = btnEliminar.dataset.eliminarReserva;
    const filtradas = cargarReservas().filter(r => r.codigo !== codigo);
    guardarReservas(filtradas);
    renderizarMisReservas(true);
    mostrarMensajeEstado(`La reserva ${codigo} fue eliminada.`);
    enviarMensajePadre({ accion: "carritoActualizado", clave: CLAVE_RESERVAS });
  }
});

window.addEventListener("message", (event) => {
  const accion = event.data?.accion;
  if (accion === "abrirPlanifica") {
    abrirModalPlanifica({ mostrarCarrito: false });
    setTimeout(() => selRegion?.focus(), 100);
  } else if (accion === "abrirCarritoPlanifica") {
    abrirModalPlanifica({ mostrarCarrito: true });
  } else if (accion === "cerrarPlanifica") {
    cerrarModalPlanifica();
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === CLAVE_RESERVAS) {
    renderizarMisReservas();
  }
});

// =========================================================
// BLOQUE 10: INICIALIZACIÓN
// Deja lista la fecha mínima, calcula la vista previa y
// sincroniza el contador del carrito al cargar el frame.
// =========================================================
configurarFechaMinima();
renderizarVistaPrevia();
sincronizarContadorReservas();