
import React from "react";
import { AlertTriangle, X } from "lucide-react";

const ConfirmModal = ({
    isOpen,
    onClose,
    onConfirm,
    title = "Are you sure?",
    message = "Do you really want to continue?",
    confirmText = "Confirm",
    cancelText = "Cancel",
    loading = false,
    variant = "danger"
}) => {

    if (!isOpen) return null;

    const confirmButtonStyle =
        variant === "danger"
            ? "bg-red-600 hover:bg-red-700"
            : "bg-blue-600 hover:bg-blue-700";

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">

            <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

                {/* Close Button */}
                <button
                    type="button"
                    onClick={onClose}
                    disabled={loading}
                    className="absolute right-4 top-4 rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed"
                >
                    <X size={20} />
                </button>

                {/* Icon */}
                <div className={`flex h-14 w-14 items-center justify-center rounded-full ${
                    variant === "danger" ? "bg-red-100" : "bg-blue-100"
                }`}>
                    <AlertTriangle
                        size={28}
                        className={variant === "danger" ? "text-red-600" : "text-blue-600"}
                    />
                </div>

                {/* Content */}
                <h2 className="mt-5 text-xl font-bold text-gray-900">
                    {title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                    {message}
                </p>

                {/* Actions */}
                <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed"
                    >
                        {cancelText}
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={loading}
                        className={`rounded-xl px-5 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60 ${confirmButtonStyle}`}
                    >
                        {loading ? "Please wait..." : confirmText}
                    </button>

                </div>

            </div>

        </div>
    );
};

export default ConfirmModal;
