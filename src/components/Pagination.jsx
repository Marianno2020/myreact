function Pagination({ page, totalPages, onPrev, onNext }) {
  return (
    <div className="flex items-center justify-center gap-3 mt-8">
      <button
        disabled={page === 1}
        onClick={onPrev}
        className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
      >
        ⬅ Précédent
      </button>

      <span className="font-semibold">
        Page {page} / {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={onNext}
        className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
      >
        Suivant ➡
      </button>
    </div>
  );
}

export default Pagination;
