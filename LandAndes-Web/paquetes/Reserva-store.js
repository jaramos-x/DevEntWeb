/**
 * reserva.js
 * Almacén central de LandAndes (Opción B: flujos separados).
 * - Paquetes: compra directa (pago inmediato).
 * - Planifica: solicitudes de cotización (pendientes de confirmación).
 */
const LandAndesStore = (() => {
  // Claves independientes en localStorage para evitar que se mezclen los datos
  const KEYS = {
    paquetes: 'landandes_carrito_paquetes',
    solicitudes: 'landandes_solicitudes_planifica'
  };

  /**
   * Lee una lista desde localStorage de forma segura.
   * Si no existe o el JSON está dañado, devuelve un arreglo vacío.
   */
  function leer(key) {
    try {
      const raw = localStorage.getItem(key);       // Obtiene el texto guardado
      const parsed = raw ? JSON.parse(raw) : [];   // Convierte de JSON a arreglo
      return Array.isArray(parsed) ? parsed : [];  // Asegura que siempre sea un arreglo
    } catch {
      return [];                                   // Evita que la app se rompa por un error de lectura
    }
  }

  /**
   * Guarda una lista en localStorage y avisa a la ventana actual
   * mediante un evento personalizado para actualizar contadores al instante.
   */
  function guardar(key, lista, origen) {
    localStorage.setItem(key, JSON.stringify(lista)); // Serializa y guarda en localStorage
    window.dispatchEvent(
      new CustomEvent('landandes:cambio', {
        detail: { key, origen, total: lista.length }  // Envía qué clave cambió y el nuevo total
      })
    );
  }

  // API pública expuesta como LandAndesStore
  return {
    KEYS,

    // =========================================================================
    // FLUJO A: PAQUETES (Mi carrito - Pago directo)
    // =========================================================================

    // Devuelve todos los paquetes guardados en el carrito
    getPaquetes: () => leer(KEYS.paquetes),

    // Reemplaza toda la lista de paquetes en el carrito
    setPaquetes: (lista) => guardar(KEYS.paquetes, lista, 'paquetes'),

    // Agrega un paquete nuevo marcándolo como compra directa
    addPaquete: (item) => {
      const lista = leer(KEYS.paquetes);
      lista.push({
        ...item,
        tipo: 'paquete_directo',
        requierePagoInmediato: true
      });
      guardar(KEYS.paquetes, lista, 'paquetes');
    },

    // Elimina un paquete del carrito según su índice en el arreglo
    removePaquete: (index) => {
      const lista = leer(KEYS.paquetes);
      lista.splice(index, 1);
      guardar(KEYS.paquetes, lista, 'paquetes');
    },

    // Vacía por completo el carrito de paquetes (ej. después de pagar)
    clearPaquetes: () => guardar(KEYS.paquetes, [], 'paquetes'),

    // =========================================================================
    // FLUJO B: PLANIFICA TU VIAJE (Mis solicitudes - Sin cobro inmediato)
    // =========================================================================

    // Devuelve todas las solicitudes personalizadas registradas
    getSolicitudes: () => leer(KEYS.solicitudes),

    // Reemplaza toda la lista de solicitudes personalizadas
    setSolicitudes: (lista) => guardar(KEYS.solicitudes, lista, 'solicitudes'),

    // Agrega una solicitud marcándola como pendiente de confirmación
    addSolicitud: (item) => {
      const lista = leer(KEYS.solicitudes);
      lista.push({
        ...item,
        estado: 'Pendiente de confirmar',
        requierePagoInmediato: false
      });
      guardar(KEYS.solicitudes, lista, 'solicitudes');
    },

    // Elimina una solicitud según su índice en el arreglo
    removeSolicitud: (index) => {
      const lista = leer(KEYS.solicitudes);
      lista.splice(index, 1);
      guardar(KEYS.solicitudes, lista, 'solicitudes');
    }
  };
})();