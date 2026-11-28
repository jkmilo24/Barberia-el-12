// Footer con nombre, redes, contacto y derechos reservados. Se muestra en todas las vistas.
import { barbershop } from '../data/barbershop.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h3>{barbershop.nombre.toUpperCase()}</h3>
          <p>{barbershop.frase}.</p>
        </div>
        <div>
          <h4>Contacto</h4>
          <p>📍 {barbershop.direccion}</p>
          <p>📞 {barbershop.telefono}</p>
          <p>✉️ {barbershop.email}</p>
        </div>
        <div>
          <h4>Síguenos</h4>
          <div className="socials">
            {barbershop.redes.map((r) => (
              <a key={r.id} href={r.url} target="_blank" rel="noreferrer">{r.nombre}</a>
            ))}
          </div>
        </div>
      </div>
      <p className="copyright">© 2026 {barbershop.nombre}. Todos los derechos reservados.</p>
    </footer>
  );
}
