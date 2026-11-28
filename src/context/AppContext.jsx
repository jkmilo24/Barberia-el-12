// CONTEXTO GLOBAL (useContext): comparte la vista activa y la función para navegar.
// Así el Navbar, los botones CTA del Home y el Footer pueden cambiar de vista sin pasar props por todos lados.
import { createContext, useContext, useEffect, useState } from 'react';

const AppContext = createContext(null);

export const VIEWS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'tecnologias', label: 'Tecnologías' },
  { id: 'chat', label: 'Chat y contacto' },
  { id: 'propuesta', label: 'Propuesta de valor' },
];

const viewFromHash = () => {
  const id = window.location.hash.replace('#', '');
  return VIEWS.some((v) => v.id === id) ? id : 'inicio';
};

export function AppProvider({ children }) {
  const [view, setView] = useState(viewFromHash); // estado: vista actual

  // useEffect: cada vez que cambia la vista, actualiza la URL (#) y sube al inicio.
  useEffect(() => {
    window.location.hash = view;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  // useEffect: soporta los botones atrás/adelante del navegador.
  useEffect(() => {
    const onHashChange = () => setView(viewFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange); // limpieza
  }, []);

  return <AppContext.Provider value={{ view, navigate: setView }}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
