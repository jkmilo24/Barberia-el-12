// VISTA 5: Propuesta de valor (carrusel + diferenciadores).
import Carousel from '../components/Carousel.jsx';
import { carouselData, differentiators } from '../data/carouselData.js';
import { useApp } from '../context/AppContext.jsx';

export default function ValueProposal() {
  const { navigate } = useApp();
  return (
    <section className="page-section">
      <div className="title"><h2>Más que un corte, una experiencia</h2><p>Por qué elegir Barbería El 12</p></div>
      <Carousel items={carouselData} />

      <h3 className="subtitle">Lo que nos diferencia</h3>
      <div className="cards five">
        {differentiators.map((d) => (
          <article key={d.id} className="card info-card center">
            <span className="big-icon">{d.icono}</span>
            <h3>{d.titulo}</h3>
            <p>{d.texto}</p>
          </article>
        ))}
      </div>
      <div className="hero-buttons">
        <button className="btn btn-primary" onClick={() => navigate('servicios')}>Ver servicios</button>
      </div>
    </section>
  );
}
