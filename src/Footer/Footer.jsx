import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer_container">
        <div className="footer_grid">
          <div className="footer_brand">
            <a href="#inicio" className="footer_logo">
              Land<span>Andes</span>
            </a>
            <p className="foote_description">
              Diseñamos experiencias de viaje a medida con asesoría personalizada,
              paquetes completos y respaldo en cada destino.
            </p>
          </div>

          <div className="footer_column">
            <h3 className="footer_title">Navegación</h3>
            <ul className="footer_list">
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#destinos">Destinos</a></li>
              <li><a href="#paquetes">Paquetes</a></li>
              <li><a href="#nosotros">Nosotros</a></li>
              <li><a href="#contacto">Blog</a></li>
            </ul>
          </div>

          <div className="footer_column">
            <h3 className="footer_title">Destinos populares</h3>
            <ul className="footer_list">
              <li><a href="#destinos">Cusco y Machu Picchu</a></li>
              <li><a href="#destinos">Arequipa y Colca</a></li>
              <li><a href="#destinos">Tarapoto y Selva</a></li>
              <li><a href="#destinos">Cartagena y Caribe</a></li>
            </ul>
          </div>

          <div className="footer_column">
            <h3 className="footer_title">Contacto</h3>
            <ul className="footer_contact">
              <li>Av. Javier Prado Este 4200, Lima</li>
              <li>+51 999 888 777</li>
              <li>reservas@landandes.pe</li>
              <li>Lun - Sáb: 9:00 a.m. - 7:00 p.m.</li>
            </ul>
          </div>
        </div>

        <div className="footer_der">
          <p>© 2026 LandAndes Agencia de Viajes. Todos los derechos reservados.</p>
          <div className="footer_legal">
            <a href="#terminos">Términos y condiciones</a>
            <a href="#privacidad">Política de privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}