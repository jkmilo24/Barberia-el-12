// Sidebar lateral con los 8 atributos del servicio. Props: service (o null) y onClose.
export default function ServiceSidebar({ service, onClose }) {
  const open = Boolean(service);
  return (
    <>
      <div className={`overlay ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`} aria-hidden={!open}>
        {service && (
          <>
            <button className="sidebar-close" onClick={onClose} aria-label="Cerrar detalle">✕ Cerrar</button>
            <img src={service.imagen} alt={service.nombre}
                 onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/img/barber.jpg'; }} />
            <h2>{service.nombre}</h2>
            <dl>
              <dt>Identificador</dt><dd>#{service.id}</dd>
              <dt>Categoría</dt><dd>{service.categoria}</dd>
              <dt>Descripción</dt><dd>{service.descripcion}</dd>
              <dt>Precio</dt><dd className="price">${service.precio.toLocaleString('es-CO')}</dd>
              <dt>Duración</dt><dd>{service.duracion}</dd>
              <dt>Nivel / especialidad</dt><dd>{service.nivel}</dd>
            </dl>
          </>
        )}
      </aside>
    </>
  );
}
