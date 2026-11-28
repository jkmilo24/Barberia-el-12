// Tarjeta de servicio reutilizable. Props: service (objeto) y onDetail (función).
// Muestra 5 atributos: imagen, nombre, categoría, descripción y precio.
export default function ServiceCard({ service, onDetail }) {
  const { nombre, categoria, descripcion, precio, imagen } = service;
  return (
    <article className="card service-card">
      <img src={imagen} alt={nombre} loading="lazy"
           onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/img/barber.jpg'; }} />
      <div className="card-content">
        <span className="tag">{categoria}</span>
        <h3>{nombre}</h3>
        <p>{descripcion}</p>
        <div className="card-footer">
          <span className="price">${precio.toLocaleString('es-CO')}</span>
          <button className="btn btn-primary small" onClick={() => onDetail(service.id)}>Ver detalle</button>
        </div>
      </div>
    </article>
  );
}
