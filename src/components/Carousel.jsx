// Carrusel con controles. Props: items [{ id, imagen, titulo, descripcion }].
// useState guarda el índice actual; los botones lo aumentan o disminuyen (circular con %).
import { useState } from 'react';

export default function Carousel({ items }) {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % items.length);
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const item = items[index];

  return (
    <div className="carousel">
      <button className="carousel-btn left" onClick={prev} aria-label="Anterior">‹</button>
      <div className="carousel-slide" key={item.id}>
        <img src={item.imagen} alt={item.titulo} />
        <div className="carousel-caption">
          <h3>{item.titulo}</h3>
          <p>{item.descripcion}</p>
        </div>
      </div>
      <button className="carousel-btn right" onClick={next} aria-label="Siguiente">›</button>
      <div className="dots">
        {items.map((it, i) => (
          <button key={it.id} className={i === index ? 'active' : ''} onClick={() => setIndex(i)} aria-label={`Ir a ${it.titulo}`} />
        ))}
      </div>
    </div>
  );
}
