// Banner principal. Props: onServices y onChat (funciones que se ejecutan al hacer clic en los CTA).
import { barbershop } from '../data/barbershop.js';

export default function Hero({ onServices, onChat }) {
  return (
    <section className="hero">
      <div className="hero-glow" />
      <div className="hero-content">
        <h1>{barbershop.nombre.toUpperCase()}</h1>
        <p className="hero-phrase">“{barbershop.frase}”</p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={onServices}>Consultar servicios</button>
          <button className="btn btn-outline" onClick={onChat}>Hablar con el asistente</button>
        </div>
      </div>
    </section>
  );
}
