// Filtros: select de categoría + input de nombre + botones Filtrar y Limpiar.
// Props: categories, categoryInput, nameInput, onCategoryChange, onNameChange, onFilter, onClear.
export default function ServiceFilters({
  categories, categoryInput, nameInput, onCategoryChange, onNameChange, onFilter, onClear,
}) {
  // onSubmit: permite filtrar también al presionar Enter dentro del input.
  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter();
  };

  return (
    <form className="filters" onSubmit={handleSubmit}>
      <select value={categoryInput} onChange={(e) => onCategoryChange(e.target.value)} aria-label="Filtrar por categoría">
        <option value="">Todas las categorías</option>
        {categories.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
      <input type="text" placeholder="Buscar por nombre..." value={nameInput}
             onChange={(e) => onNameChange(e.target.value)} aria-label="Filtrar por nombre" />
      <button type="submit" className="btn btn-primary">Filtrar</button>
      <button type="button" className="btn btn-outline" onClick={onClear}>Limpiar filtros</button>
    </form>
  );
}
