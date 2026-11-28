// Navbar fijo con las 5 vistas. Props: ninguna (usa el contexto). En móvil se abre con el botón ☰.
import { useState } from 'react';
import { VIEWS, useApp } from '../context/AppContext.jsx';

export default function Navbar() {
  const { view, navigate } = useApp();
  const [open, setOpen] = useState(false);

  const go = (id) => {
    navigate(id);
    setOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => go('inicio')}>BARBERÍA EL 12</div>
      <button className="menu-btn" aria-label="Abrir menú" onClick={() => setOpen(!open)}>
        {open ? '✕' : '☰'}
      </button>
      <ul className={open ? 'open' : ''}>
        {VIEWS.map((v) => (
          <li key={v.id}>
            <button className={view === v.id ? 'active' : ''} onClick={() => go(v.id)}>
              {v.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
