// Línea de tiempo. Props: items [{ id, titulo, descripcion, periodo, icono }].
export default function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((e) => (
        <li key={e.id} className="timeline-item">
          <span className="timeline-icon">{e.icono}</span>
          <div className="timeline-card">
            <span className="tag">{e.periodo}</span>
            <h3>{e.titulo}</h3>
            <p>{e.descripcion}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
