import './App.css';

function App() {
  return (
    <div className="App">
      {/* Navbar */}
      <nav className="Nav-item">
        <img
          src="https://i.pinimg.com/736x/08/ba/fa/08bafaf9d3fc6c45247e4f2fab184986.jpg"
          className="Nav-logo"
          alt="IronCore Logo"
        />
        <ul className="Nav-list">
          <li className="Nav"><a className="Anchor" href="#home">Inicio</a></li>
          <li className="Nav"><a className="Anchor" href="#about">Nosotros</a></li>
          <li className="Nav"><a className="Anchor" href="#services">Servicios</a></li>
          <li className="Nav"><a className="Anchor" href="#contact">Contacto</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section id="home" className="Hero-section">
        <h1>¡Transforma tu cuerpo, potencia tu mente!</h1>
        <p>En IronCore Fitness, no solo entrenas: evolucionas. Únete a nuestra comunidad de bienestar integral.</p>
        <button className="cta-button">Reserva tu clase gratis</button>
        <img
          className="top-Image"
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
          alt="Entrenamiento en IronCore"
        />
      </section>

      {/* About */}
      <section id="about" className="Body">
        <h2 className="Body-title">¿Por qué IronCore?</h2>
        <p className="Body-paragraph">
          Somos más que un gimnasio: somos una comunidad. Nuestros entrenadores certificados te acompañan
          paso a paso con planes personalizados, tecnología de seguimiento y un ambiente motivador.
        </p>
        <img
          className="Body-image"
          src="https://i.pinimg.com/736x/b6/93/21/b6932148ffc81496a5d65b66e7f5a050.jpg"
          alt="Entrenador ayudando a cliente"
        />
      </section>

      {/* Services */}
      <section id="services" className="Body">
        <h2 className="Body-title">Nuestros Servicios</h2>
        <p className="Body-paragraph">🏋️‍♂️ Entrenamiento personalizado (1:1)</p>
        <p className="Body-paragraph">🧘 Clases grupales: HIIT, Yoga, Spinning</p>
        <p className="Body-paragraph">🥗 Asesoría nutricional incluida en planes premium</p>
        <p className="Body-paragraph">📊 Evaluación física inicial gratuita</p>
      </section>

      {/* Contact */}
      <section id="contact" className="Body">
        <h2 className="Body-title">Contáctanos</h2>
        <p className="Body-paragraph"><strong>Dirección:</strong> Av. Deportiva 123, Ciudad Fitness</p>
        <p className="Body-paragraph"><strong>Teléfono:</strong> +57 1234567890</p>
        <p className="Body-paragraph"><strong>Email:</strong> hola@ironcore.fitness</p>
        <p className="Body-paragraph"><strong>Horarios:</strong> Lunes a Sábado, 6:00 AM – 9:00 PM</p>
      </section>
      {/* Footer */}
      <footer className="Footer">
        <p>© 2025 IronCore Fitness. Todos los derechos reservados.</p>
        <ul className="Footer-list">
          <li className="Footer-item"><a className="Anchor" href="#privacy">Política de Privacidad</a></li>
          <li className="Footer-item"><a className="Anchor" href="#terms">Términos de Uso</a></li>
          <li className="Footer-item"><a className="Anchor" href="#contact">Contacto</a></li>
        </ul>
      </footer>
    </div>
  );
}

export default App;