"use client";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-wrap justify-center items-center mt-8 mb-4 gap-2 w-full">
      <button
        disabled={currentPage === 0}
        onClick={() => onPageChange(currentPage - 1)}
        className={`px-4 py-2 rounded-md border text-sm transition-colors ${
          currentPage === 0
            ? "text-gray-300 border-gray-100 cursor-not-allowed"
            : "text-gray-700 border-gray-300 hover:bg-gray-100"
        }`}
      >
        Prev
      </button>

      {/* Page Numbers */}
      <div className="flex gap-2">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => onPageChange(i)}
            className={`w-10 h-10 flex items-center justify-center rounded-md text-sm border transition-all ${
              currentPage === i
                ? "bg-[#073A56] text-white border-[#073A56] font-semibold"
                : "text-gray-600 border-gray-300 hover:bg-gray-50"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <button
        disabled={currentPage >= totalPages - 1}
        onClick={() => onPageChange(currentPage + 1)}
        className={`px-4 py-2 rounded-md border text-sm transition-colors ${
          currentPage >= totalPages - 1
            ? "text-gray-300 border-gray-100 cursor-not-allowed"
            : "text-gray-700 border-gray-300 hover:bg-gray-100"
        }`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
