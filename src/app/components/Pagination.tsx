// app/src/components/Pagination.tsx
type PaginationProps = {
    currentPage: number;
    lastPage: number;
    onPageChange: (page: number) => void;
};

export default function Pagination({
    currentPage,
    lastPage,
    onPageChange,
}: PaginationProps) {
    return (
        <div className="flex justify-between items-center mt-6 mb-30">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1 bg-red rounded disabled:opacity-50"
            >
                Vorige
            </button>

            <span>
                Pagina {currentPage} van {lastPage}
            </span>

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === lastPage}
                className="px-3 py-1 bg--red-500 rounded disabled:opacity-50"
            >
                Volgende
            </button>
        </div>
    );
}
