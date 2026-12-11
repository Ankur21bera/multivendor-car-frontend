
import React from "react";
import { Link } from "react-router-dom";
import { CarFront, ArrowLeft, SearchX } from "lucide-react";

const NotFound = () => {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 py-10">

            {/* Logo */}
            <Link to="/" className="mb-12 flex items-center gap-2.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <CarFront size={26} />
                </div>

                <h1 className="text-xl font-extrabold text-gray-900">
                    Drive<span className="text-blue-600">Now</span>
                </h1>
            </Link>

            {/* 404 Content */}
            <div className="w-full max-w-lg rounded-3xl border border-gray-100 bg-white px-6 py-12 text-center shadow-xl shadow-gray-200/50 sm:px-12">

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-50">
                    <SearchX size={40} className="text-blue-600" />
                </div>

                <h2 className="mt-7 text-7xl font-black tracking-tight text-blue-600">
                    404
                </h2>

                <h3 className="mt-4 text-2xl font-bold text-gray-900">
                    Page Not Found
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-gray-500">
                    Sorry! The page you are looking for doesn't exist
                    or may have been moved to another location.
                </p>

                <Link
                    to="/"
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
                >
                    <ArrowLeft size={18} />
                    Back to Home
                </Link>

            </div>

            {/* Footer */}
            <p className="mt-10 text-xs text-gray-400">
                © {new Date().getFullYear()} DriveNow. All rights reserved.
            </p>

        </div>
    );
};

export default NotFound;
