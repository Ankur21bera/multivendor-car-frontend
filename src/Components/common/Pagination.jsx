
import React from "react";
import {
    ChevronLeft,
    ChevronRight,
    MoreHorizontal
} from "lucide-react";

const Pagination = ({
    currentPage = 1,
    totalPages = 1,
    onPageChange
}) => {

    if (totalPages <= 1) return null;

    const getPages = () => {
        const pages = [];

        if (totalPages <= 5) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else if (currentPage <= 3) {
            pages.push(1, 2, 3, 4, "dots", totalPages);
        } else if (currentPage >= totalPages - 2) {
            pages.push(
                1,
                "dots",
                totalPages - 3,
                totalPages - 2,
                totalPages - 1,
                totalPages
            );
        } else {
            pages.push(
                1,
                "dots",
                currentPage - 1,
                currentPage,
                currentPage + 1,
                "dots",
                totalPages
            );
        }

        return pages;
    };

    return (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">

            {/* Previous Button */}
            <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
                className="flex h-10 items-center gap-1 rounded-xl border border-gray-200 px-3 text-sm font-medium text-gray-600 transition hover:border-blue-500 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
                <ChevronLeft size={17} />
                <span className="hidden sm:inline">Previous</span>
            </button>

            {/* Page Numbers */}
            {getPages().map((page, index) => {

                if (page === "dots") {
                    return (
                        <span
                            key={`dots-${index}`}
                            className="flex h-10 w-9 items-center justify-center text-gray-400"
                        >
                            <MoreHorizontal size={20} />
                        </span>
                    );
                }

                return (
                    <button
                        key={page}
                        type="button"
                        onClick={() => onPageChange(page)}
                        className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold cursor-pointer transition ${
                            currentPage === page
                                ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                                : "border border-gray-200 text-gray-600 hover:border-blue-500 hover:text-blue-600"
                        }`}
                    >
                        {page}
                    </button>
                );
            })}

            {/* Next Button */}
            <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                className="flex h-10 items-center gap-1 rounded-xl cursor-pointer border border-gray-200 px-3 text-sm font-medium text-gray-600 transition hover:border-blue-500 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight size={17} />
            </button>

        </div>
    );
};

export default Pagination;
