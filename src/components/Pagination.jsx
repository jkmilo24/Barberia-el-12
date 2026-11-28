// Paginación. Props: currentPage, totalPages, onPageChange.
export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div className="pagination">
      <button className="btn btn-outline small" disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>← Anterior</button>
      {pages.map((n) => (
        <button key={n} className={`page-num ${n === currentPage ? 'active' : ''}`} onClick={() => onPageChange(n)}>{n}</button>
      ))}
      <button className="btn btn-outline small" disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}>Siguiente →</button>
    </div>
  );
}
