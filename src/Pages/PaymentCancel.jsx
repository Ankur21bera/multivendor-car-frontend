
import React from "react";
import { Link } from "react-router-dom";
import { XCircle } from "lucide-react";

const PaymentCancel = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl">
                <XCircle className="mx-auto h-16 w-16 text-red-500" />

                <h1 className="mt-5 text-2xl font-bold text-gray-900">
                    Payment Cancelled
                </h1>

                <p className="mt-3 text-gray-600">
                    Your payment was not completed. You can try again.
                </p>

                <Link
                    to="/my-bookings"
                    className="mt-7 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                    Back to My Bookings
                </Link>
            </div>
        </div>
    );
};

export default PaymentCancel;
