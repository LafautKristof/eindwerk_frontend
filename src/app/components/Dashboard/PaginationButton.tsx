//app/components/Dashboard/PaginationButton.tsx
type PaginationProps = {
    currentPage: number;
    lastPage: number;
    tab: string;
    sub: string;
};

const PaginationButtons = ({
    currentPage,
    lastPage,
    tab,
    sub,
}: PaginationProps) => {
    return (
        <div className="flex justify-center gap-4 mt-6 mb-12">
            {currentPage > 1 && (
                <a
                    href={`?tab=${tab}&sub=${sub}&page=${currentPage - 1}`}
                    className="flex items-center justify-center w-12 h-12 rounded-full text-white text-2xl shadow-lg transition-transform bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:scale-105"
                    title="Vorige pagina"
                >
                    ←
                </a>
            )}

            {currentPage < lastPage && (
                <a
                    href={`?tab=${tab}&sub=${sub}&page=${currentPage + 1}`}
                    className="flex items-center justify-center w-12 h-12 rounded-full text-white text-2xl shadow-lg transition-transform bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:scale-105"
                    title="Volgende pagina"
                >
                    →
                </a>
            )}
        </div>
    );
};

export default PaginationButtons;
