import { useState } from "react";
import "./Inicio.css";

export default function Inicio() {
  const [formData, setFormData] = useState({
  nombre: "",
  correo: "",
  whatsapp: "",
  asunto: "",
});

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

const handleSubmit = (e) => {
  e.preventDefault();
  setFormData({
    nombre: "",
    correo: "",
    whatsapp: "",
    asunto: "",
  });
};

  return (
    <section id="inicio">
      <div className="hero_container">
        <div className="hero_content">
          <h1 className="hero_title">El gusto de viajar</h1>
          <p className="hero_subtitle">
            Paquetes diseñados a tu medida, vuelos, hoteles y acompañamiento en todo el recorrido para que solo te dediques a disfrutar.
          </p>
          <div className="hero_actions">
            <a href="#destinos" className="hero_btn hero_btn--primary">Destinos</a>
            <a href="#contacto" className="hero_btn hero_btn--secondary">Contactos</a>
          </div>
        </div>
        <div className="hero_image">
          <img src="https://www.muniarequipa.gob.pe/wp-content/uploads/2026/04/672350933_1458397672999365_5566826527052916948_n.jpg"alt="Arequipa"/>
        </div>
      </div>
      <section id="ofertas" className="ofertas">
        <div className="ofertas__container">
          <h2 className="ofertas__title">Ofertas temporales</h2>

          <div className="ofertas__grid">
            <article className="ofertas__card">
              <img src="https://assets.turismocity.com/cdn-cgi/image/format=auto,width=500,height=440,fit=cover/img/1703259737921_fotos%20(2).png"alt=""className="ofertas__img"/>
            </article>

            <article className="ofertas__card">
              <img src="https://perutravelexpress.com/wp-content/uploads/2017/11/LUGAR-cusco.jpg" alt="" className="ofertas__img"/>
            </article>

            <article className="ofertas__card">
              <img
                src="https://images.trvl-media.com/lodging/6000000/5660000/5655700/5655695/8466771a_y.jpg"
                alt="Alojamiento incluido en oferta especial"
                className="ofertas__img"
              />
            </article>

            <article className="ofertas__card">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKOy-kevfOLcSq1XKabUdOrOVuq7iP3rYpP3A1CmznUXdJq7BIeshodoos&s=10" alt=""className="ofertas__img"/>
            </article>
          </div>
        </div>
            
        </section>
        <section id="contacto">
          <form className="hero_search" onSubmit={handleSubmit}>
            <div className="hero_field">
              <h1>Contactos</h1>
              <label htmlFor="nombre">Nombre</label>
              <input id="nombre" name="nombre" type="text" placeholder="Tu nombre completo" value={formData.nombre} onChange={handleChange} required />
            </div>

            <div className="hero_field">
              <label htmlFor="correo">Correo</label>
              <input id="correo" name="correo" type="email" placeholder="correo@ejemplo.com" value={formData.correo} onChange={handleChange} required/>
            </div>

            <div className="hero_field">
              <label htmlFor="whatsapp">WhatsApp</label>
              <input id="whatsapp" name="whatsapp" type="number" placeholder="+51 999 888 777" value={formData.whatsapp} onChange={handleChange} required/>
            </div>

            <div className="hero_field">
              <label htmlFor="asunto">Asunto</label>
              <input id="asunto" name="asunto" type="text" placeholder="Cotización, paquete, consulta..." value={formData.asunto} onChange={handleChange} required/>
            </div>
            <button type="submit" className="hero_submit">Contactar</button>
          </form>
        </section>
        
    </section>
  );
}