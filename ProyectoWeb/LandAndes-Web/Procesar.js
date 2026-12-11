(() => {
  const carousel = document.querySelector("[data-carousel]");
  if (carousel) {
    const slides = [...carousel.querySelectorAll(".hero-slide")];
    const dots = [...carousel.querySelectorAll(".carousel-dot")];
    const caption = carousel.querySelector("[data-caption]");
    const pauseButton = carousel.querySelector("[data-pause]");
    let current = 0;
    let paused = false;
    let timer;

    const show = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });
      dots.forEach((dot, i) => {
        const active = i === current;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-pressed", String(active));
      });
      caption.textContent = slides[current].dataset.title;
    };

    const stop = () => window.clearInterval(timer);
    const start = () => {
      stop();
      if (!paused && !document.hidden) timer = window.setInterval(() => show(current + 1), 4000);
    };
    const setPaused = (value) => {
      paused = value;
      pauseButton.setAttribute("aria-pressed", String(paused));
      pauseButton.setAttribute("aria-label", paused ? "Reanudar carrusel" : "Pausar carrusel");
      pauseButton.textContent = paused ? "▶" : "Ⅱ";
      start();
    };

    carousel.querySelector("[data-previous]").addEventListener("click", () => { show(current - 1); start(); });
    carousel.querySelector("[data-next]").addEventListener("click", () => { show(current + 1); start(); });
    dots.forEach((dot, i) => dot.addEventListener("click", () => { show(i); start(); }));
    pauseButton.addEventListener("click", () => setPaused(!paused));
    document.addEventListener("visibilitychange", start);
    setPaused(paused);
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuToggle && nav) {
    const close = () => {
      nav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
    };
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") !== "true";
      nav.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });
  }
  
/*------------------------------------reserva---------------------------------*/
  const fecha = document.querySelector('#fecha').value;
  const fechaInput = document.querySelector('#fecha');
  const hoy = new Date();
  const fechaActual = hoy.getFullYear() + '-' + String(hoy.getMonth() + 1).padStart(2, '0') + '-' + String(hoy.getDate()).padStart(2, '0');
  fechaInput.setAttribute('min', fechaActual);
  const pasajeros = document.querySelector('#pasajeros').value;

  const mensaje = 'Hola LandAndes, quisiera consultar disponibilidad para un viaje.\n\n' +'Origen: ' + origen + '\n' +'Destino: ' + destino + '\n' +'Fecha de ida: ' + fecha + '\n' +'Pasajeros: ' + pasajeros;
  const telefono = '51950847334';
  const url = 'https://wa.me/' + telefono + '?text=' + encodeURIComponent(mensaje);
  
  const openLandAndesWhatsApp = (message) => window.open('https://wa.me/51950847334?text=' + encodeURIComponent(message), '_blank', 'noopener');
  document.querySelector('#booking-search').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    openLandAndesWhatsApp(['Hola LandAndes, quiero consultar esta ruta:', '', 'Origen: ' + data.get('origen'), 'Destino: ' + data.get('destino'), 'Fecha: ' + data.get('fecha'), 'Pasajeros: ' + data.get('pasajeros')].join('\n'));
  });
  document.querySelectorAll('[data-reserve]').forEach((link) => link.addEventListener('click', () => 
    openLandAndesWhatsApp('Hola LandAndes, quiero consultar disponibilidad para ' + link.dataset.reserve + '.')));

  document.querySelectorAll('[data-route]').forEach((link) => link.addEventListener('click', () => 
    openLandAndesWhatsApp('Hola LandAndes, quisiera consultar próximas salidas para la ruta ' + link.dataset.route + '.')));

  document.querySelector('#reservation-lookup').addEventListener('submit', (event) => {
    event.preventDefault();
    const code = new FormData(event.currentTarget).get('codigo');
    openLandAndesWhatsApp('Hola LandAndes, ¿me ayudan a revisar mi reserva? Mi código es ' + code + '.');
  });
  document.querySelectorAll('[data-group]').forEach((link) => link.addEventListener('click', () => 
    openLandAndesWhatsApp('Hola LandAndes, quiero organizar un viaje grupal.')));
/*-----------------------------------fin-reserva---------------------------------*/


})();
