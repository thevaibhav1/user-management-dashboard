const Pagination = ({ page, totalPages, onPrev, onNext }) => (
  <div className="flex gap-2 mt-4">
    <button
      onClick={onPrev}
      disabled={page <= 1}
      className="bg-gray-300 px-3 py-1 rounded disabled:opacity-50"
    >
      Prev
    </button>
    <span className="px-2 py-1">
      Page {page} of {totalPages}
    </span>
    <button
      onClick={onNext}
      disabled={page >= totalPages}
      className="bg-gray-300 px-3 py-1 rounded disabled:opacity-50"
    >
      Next
    </button>
  </div>
);

export default Pagination;
