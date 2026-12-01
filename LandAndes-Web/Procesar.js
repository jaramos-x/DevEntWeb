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
})();
