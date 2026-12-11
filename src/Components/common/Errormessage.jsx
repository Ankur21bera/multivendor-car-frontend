
import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

const ErrorMessage = ({
    message = "Something went wrong. Please try again.",
    onRetry,
    title = "Oops! Something went wrong."
}) => {
    return (
        <div className="flex w-full flex-col items-center justify-center rounded-2xl border border-red-100 bg-red-50 px-5 py-10 text-center">

            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
                <AlertCircle size={28} className="text-red-600" />
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
                {title}
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-gray-600">
                {message}
            </p>

            {onRetry && (
                <button
                    type="button"
                    onClick={onRetry}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                    <RefreshCw size={16} />
                    Try Again
                </button>
            )}

        </div>
    );
};

export default ErrorMessage;
