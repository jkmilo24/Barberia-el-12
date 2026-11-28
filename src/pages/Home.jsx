// VISTA 1: Presentación e historia. Usa Hero, tarjetas de historia, redes sociales y CTA.
import Hero from '../components/Hero.jsx';
import { useApp } from '../context/AppContext.jsx';
import { barbershop } from '../data/barbershop.js';

export default function Home() {
  const { navigate } = useApp();
  return (
    <>
      <Hero onServices={() => navigate('servicios')} onChat={() => navigate('chat')} />

      <section className="intro">
        <div className="intro-text">
          <h2>Bienvenido a {barbershop.nombre}</h2>
          <p>
            Somos una barbería del Barrio 12 de Octubre dedicada al cuidado masculino: cortes clásicos y modernos,
            diseño de barba, coloración y tratamientos capilares, en un ambiente elegante y cómodo.
          </p>
          <div className="hero-buttons left">
            <button className="btn btn-primary" onClick={() => navigate('servicios')}>Ver servicios</button>
            <button className="btn btn-outline" onClick={() => navigate('chat')}>Contactar / asistente virtual</button>
          </div>
        </div>
        <img src="/img/barber.jpg" alt="Interior de Barbería El 12" />
      </section>

      <section>
        <div className="title"><h2>Nuestra historia</h2><p>Quiénes somos y cómo trabajamos</p></div>
        <div className="cards">
          {barbershop.historia.map((h) => (
            <article key={h.id} className="card info-card">
              <span className="number">0{h.id}</span>
              <h3>{h.titulo}</h3>
              <p>{h.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="social-section">
        <div className="title"><h2>Encuéntranos en redes</h2></div>
        <div className="socials big">
          {barbershop.redes.map((r) => (
            <a key={r.id} href={r.url} target="_blank" rel="noreferrer" className="btn btn-outline">{r.nombre}</a>
          ))}
        </div>
      </section>
    </>
  );
}
