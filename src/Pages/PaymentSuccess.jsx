
import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle, LoaderCircle, XCircle } from "lucide-react";
import axios from "axios";

const PaymentSuccess = () => {
    const [searchParams] = useSearchParams();
    const sessionId = searchParams.get("session_id");

    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("Payment verification is handled by Stripe webhook.");
    
    useEffect(() => {
        if (!sessionId) {
            setMessage("Stripe session ID is missing.");
        }
        setLoading(false);
    }, [sessionId]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl">
                {loading ? (
                    <LoaderCircle className="mx-auto h-16 w-16 animate-spin text-blue-600" />
                ) : sessionId ? (
                    <CheckCircle className="mx-auto h-16 w-16 text-green-500" />
                ) : (
                    <XCircle className="mx-auto h-16 w-16 text-red-500" />
                )}

                <h1 className="mt-5 text-2xl font-bold text-gray-900">
                    {sessionId ? "Payment Submitted!" : "Payment Details Missing"}
                </h1>

                <p className="mt-3 text-sm text-gray-600">
                    {message}
                </p>

                {sessionId && (
                    <p className="mt-3 break-all text-xs text-gray-400">
                        Session ID: {sessionId}
                    </p>
                )}

                <Link
                    to="/my-bookings"
                    className="mt-7 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                >
                    Go to My Bookings
                </Link>
            </div>
        </div>
    );
};

export default PaymentSuccess;
