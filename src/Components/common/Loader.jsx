
import React from "react";
import { LoaderCircle } from "lucide-react";

const Loader = ({
    fullScreen = false,
    text = "Please wait...",
    size = "medium"
}) => {

    const iconSize = {
        small: 22,
        medium: 36,
        large: 52
    };

    return (
        <div
            className={`flex flex-col items-center justify-center gap-3 ${
                fullScreen ? "min-h-screen" : "py-12"
            }`}
        >
            <LoaderCircle
                size={iconSize[size] || iconSize.medium}
                className="animate-spin text-blue-600"
                strokeWidth={2.5}
            />

            {text && (
                <p className="text-sm font-medium text-gray-500">
                    {text}
                </p>
            )}
        </div>
    );
};

export default Loader;
