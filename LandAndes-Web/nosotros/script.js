document.addEventListener("DOMContentLoaded", () => {
  // 1. Interactividad en las tarjetas de valor
  const cards = document.querySelectorAll(".valor-card");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      cards.forEach((c) => c.classList.remove("active"));     
      card.classList.add("active");
    });
  });

  // 2. Animación de contadores al hacer scroll hasta la sección
  const contadores = document.querySelectorAll(".stat-numero");
  let animado = false;

  const animarContadores = () => {
    contadores.forEach((contador) => {
      const objetivo = +contador.getAttribute("data-target");
      const incremento = objetivo / 40;
      let actual = 0;

      const actualizar = () => {
        actual += incremento;
        if (actual < objetivo) {
          contador.innerText = Math.ceil(actual);
          requestAnimationFrame(actualizar);
        } else {
          contador.innerText = objetivo;
        }
      };
      actualizar();
    });
  };
  const seccionNosotros = document.querySelector(".nosotros-section");
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !animado) {
        animarContadores();
        animado = true;
      }
    },
    { threshold: 0.3 }
  );
  if (seccionNosotros) {
    observer.observe(seccionNosotros);
  }
});

// 3. Control del Modal del Equipo LandAndes
  const btnAbrirModal = document.getElementById("btnModalEquipo");
  const modalEquipo = document.getElementById("modalEquipo");
  const btnCerrarModal = document.getElementById("btnCerrarModal");

  const abrirModal = (e) => {
    if (e) e.preventDefault();
    modalEquipo.classList.add("abierto");
    modalEquipo.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // Evita scroll detrás del modal
  };

  const cerrarModal = () => {
    modalEquipo.classList.remove("abierto");
    modalEquipo.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  if (btnAbrirModal && modalEquipo) {
    btnAbrirModal.addEventListener("click", abrirModal);
    btnCerrarModal.addEventListener("click", cerrarModal);

    // Cerrar al hacer clic fuera de la caja blanca
    modalEquipo.addEventListener("click", (e) => {
      if (e.target === modalEquipo) cerrarModal();
    });

    // Cerrar con la tecla Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalEquipo.classList.contains("abierto")) {
        cerrarModal();
      }
    });
  }