// HOOK PERSONALIZADO: toda la lógica del catálogo (carga, filtros y paginación).
// La página Projects.jsx solo se encarga de dibujar; aquí está la "inteligencia".
import { useEffect, useState } from 'react';
import { services as servicesData } from '../data/services.js';

export const ITEMS_PER_PAGE = 10;

// Simula una carga asíncrona (como si viniera de una API) usando una Promesa.
const fetchServices = () => new Promise((resolve) => setTimeout(() => resolve(servicesData), 400));

// Quita tildes y pasa a minúsculas para que "Degradado" y "degradado" coincidan.
const normalize = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

export function useServices() {
  const [allServices, setAllServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Lo que el usuario escribe/selecciona (aún sin aplicar)
  const [categoryInput, setCategoryInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  // Filtros ya aplicados al pulsar "Filtrar"
  const [filters, setFilters] = useState({ category: '', name: '' });
  const [page, setPage] = useState(1);

  // useEffect: carga los servicios una sola vez al montar el componente (async/await).
  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const data = await fetchServices();
        if (active) setAllServices(data);
      } catch {
        if (active) setError('No se pudieron cargar los servicios.');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, []);

  // Categorías únicas para el <select> (map + Set).
  const categories = [...new Set(allServices.map((s) => s.categoria))];

  // FILTRAR: filter sobre el arreglo de objetos.
  const filtered = allServices.filter((s) => {
    const matchCategory = !filters.category || s.categoria === filters.category;
    const matchName = !filters.name || normalize(s.nombre).includes(normalize(filters.name));
    return matchCategory && matchName;
  });

  // PAGINAR: slice toma solo los 10 elementos de la página actual.
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const start = (page - 1) * ITEMS_PER_PAGE;
  const pageItems = filtered.slice(start, start + ITEMS_PER_PAGE);

  const applyFilters = () => {
    setFilters({ category: categoryInput, name: nameInput });
    setPage(1); // al filtrar se reinicia la paginación
  };

  const clearFilters = () => {
    setCategoryInput('');
    setNameInput('');
    setFilters({ category: '', name: '' });
    setPage(1);
  };

  const goToPage = (n) => setPage(Math.min(Math.max(1, n), totalPages));

  return {
    loading, error, categories, pageItems, total: filtered.length, allServices,
    page, totalPages, goToPage,
    categoryInput, setCategoryInput, nameInput, setNameInput, applyFilters, clearFilters,
  };
}
