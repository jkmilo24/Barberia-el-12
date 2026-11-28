// VISTA 2: Catálogo "Nuestros servicios y estilos" (filtros + tarjetas + paginación + sidebar).
import { useState } from 'react';
import { useServices } from '../hooks/useServices.js';
import ServiceCard from '../components/ServiceCard.jsx';
import ServiceSidebar from '../components/ServiceSidebar.jsx';
import ServiceFilters from '../components/ServiceFilters.jsx';
import Pagination from '../components/Pagination.jsx';

export default function Projects() {
  const s = useServices();
  const [selectedId, setSelectedId] = useState(null);
  // find: busca el objeto completo del servicio seleccionado.
  const selected = s.allServices.find((item) => item.id === selectedId) ?? null;

  return (
    <section className="page-section">
      <div className="title">
        <h2>Nuestros servicios y estilos</h2>
        <p>{s.loading ? 'Cargando...' : `${s.total} resultado(s) · Página ${s.page} de ${s.totalPages}`}</p>
      </div>

      <ServiceFilters
        categories={s.categories}
        categoryInput={s.categoryInput}
        nameInput={s.nameInput}
        onCategoryChange={s.setCategoryInput}
        onNameChange={s.setNameInput}
        onFilter={s.applyFilters}
        onClear={s.clearFilters}
      />

      {s.loading && <p className="state-msg">Cargando servicios...</p>}
      {s.error && <p className="state-msg error">{s.error}</p>}
      {!s.loading && s.total === 0 && <p className="state-msg">No se encontraron servicios con esos filtros.</p>}

      <div className="cards">
        {s.pageItems.map((item) => (
          <ServiceCard key={item.id} service={item} onDetail={setSelectedId} />
        ))}
      </div>

      <Pagination currentPage={s.page} totalPages={s.totalPages} onPageChange={s.goToPage} />
      <ServiceSidebar service={selected} onClose={() => setSelectedId(null)} />
    </section>
  );
}
