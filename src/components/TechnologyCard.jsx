// Tarjeta de tecnología o herramienta de IA. Props: item { nombre, imagen, descripcion }.
export default function TechnologyCard({ item }) {
  return (
    <article className="card tech-card">
      <img src={item.imagen} alt={item.nombre} />
      <h3>{item.nombre}</h3>
      <p>{item.descripcion}</p>
    </article>
  );
}
