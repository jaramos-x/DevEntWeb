document.addEventListener('DOMContentLoaded', () => {
  const section = document.querySelector('#consejos');
  if (!section) return;

  const modal = section.querySelector('#tip-modal');
  const modalContent = section.querySelector('#modal-content');

  // Delegación de clics para toda la sección Consejos
  section.addEventListener('click', (e) => {
    // 1. Abrir Modal (con <template> o con data-modal-title)
    const modalBtn = e.target.closest('[data-modal-target], [data-modal-title]');
    if (modalBtn && modal && modalContent) {
      e.preventDefault();
      const targetId = modalBtn.dataset.modalTarget;

      if (targetId) {
        const template = document.getElementById(targetId);
        if (template) {
          modalContent.innerHTML = '';
          modalContent.appendChild(template.content.cloneNode(true));
        }
      } else {
        modalContent.innerHTML = `
          <h3>${modalBtn.dataset.modalTitle}</h3>
          <p>${modalBtn.dataset.modalText || ''}</p>
        `;
      }

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      return;
    }

    // 2. Cerrar Modal (botón X o clic fuera de la caja)
    if (e.target.closest('#modal-close') || e.target === modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      return;
    }

    // 3. Reproducir Video con diagnóstico automático
    const videoTrigger = e.target.closest('.video-container, .trigger-video');
    if (videoTrigger) {
      const card = videoTrigger.closest('.tip-card');
      const container = card?.querySelector('.video-container');
      const src = container?.dataset.videoSrc;

      if (src && container.dataset.playing !== 'true') {
        container.dataset.playing = 'true';
        container.innerHTML = `<video src="${src}" controls autoplay playsinline preload="auto"></video>`;

        const videoEl = container.querySelector('video');
        videoEl.addEventListener('error', () => {
          const err = videoEl.error;
          let mensaje = 'No se pudo cargar el video.';
          if (err?.code === 4) {
            mensaje = `Archivo no encontrado en "${src}" o códec incompatible (usa MP4 H.264).`;
          } else if (err?.code === 3) {
            mensaje = 'Error al decodificar el archivo de video.';
          }
          container.innerHTML = `<div style="padding:16px; color:#b91c1c; background:#fef2f2; height:100%; display:flex; align-items:center; justify-content:center; text-align:center; font-size:0.82rem; font-weight:600;">${mensaje}</div>`;
        });
      }
      return;
    }
    
    // 4. Filtros (Todos / Guías / Videos)
    const filterBtn = e.target.closest('.filter-btn');
    if (filterBtn) {
      section.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      filterBtn.classList.add('active');

      const filter = filterBtn.dataset.filter;
      section.querySelectorAll('.tip-card').forEach(card => {
        const matches = filter === 'all' || card.dataset.type === filter;
        card.classList.toggle('hidden', !matches);
      });
    }
  });

  // Cerrar con la tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('open')) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }
  });
});