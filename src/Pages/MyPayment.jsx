
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
    Wallet,
    ArrowLeft,
    RefreshCw,
    CreditCard,
    CalendarDays,
    CheckCircle,
    Clock,
    XCircle
} from "lucide-react";
import toast from "react-hot-toast";

import { getMyPayments } from "../Redux/Api/userApi";

const MyPayments = () => {
    const dispatch = useDispatch();

    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchPayments = async (currentPage = 1) => {
        try {
            setLoading(true);

            const result = await dispatch(
                getMyPayments({
                    page: currentPage,
                    limit: 10
                })
            ).unwrap();

            setPayments(result.payments || []);
            setTotalPages(result.totalPages || 1);
        } catch (error) {
            toast.error(
                error?.message || "Unable to fetch payment history"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPayments(page);
    }, [page]);

      useEffect(()=>{
            window.scrollTo(0,0);
        },[])

    const formatAmount = (amount, currency = "INR") => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: currency.toUpperCase()
        }).format(amount || 0);
    };

    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const getStatusStyle = (status) => {
        switch (status?.toLowerCase()) {
            case "paid":
                return "bg-green-50 text-green-700";

            case "created":
            case "pending":
                return "bg-yellow-50 text-yellow-700";

            case "failed":
            case "cancelled":
                return "bg-red-50 text-red-600";

            case "refunded":
                return "bg-purple-50 text-purple-700";

            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    const getStatusIcon = (status) => {
        switch (status?.toLowerCase()) {
            case "paid":
                return <CheckCircle size={15} />;

            case "pending":
            case "created":
                return <Clock size={15} />;

            default:
                return <XCircle size={15} />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

                    <div>
                        <Link
                            to="/my-bookings"
                            className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-blue-600"
                        >
                            <ArrowLeft size={17} />
                            Back to Bookings
                        </Link>

                        <h1 className="text-3xl font-extrabold text-gray-900">
                            My Payments
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            View your Stripe, Razorpay and COD transactions.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => fetchPayments(page)}
                        disabled={loading}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-100 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={17}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>

                </div>

                {/* Payment History */}
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

                    <div className="flex items-center gap-3 border-b border-gray-100 p-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <Wallet size={23} />
                        </div>

                        <div>
                            <h2 className="font-bold text-gray-900">
                                Transaction History
                            </h2>
                            <p className="text-xs text-gray-500">
                                Your recent payment records
                            </p>
                        </div>
                    </div>

                    {loading ? (

                        <div className="space-y-4 p-6">
                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className="h-24 animate-pulse rounded-xl bg-gray-100"
                                />
                            ))}
                        </div>

                    ) : payments.length === 0 ? (

                        <div className="px-5 py-16 text-center">
                            <Wallet
                                size={48}
                                className="mx-auto text-gray-300"
                            />

                            <h3 className="mt-4 text-lg font-bold text-gray-800">
                                No Payments Found
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                Your payment transactions will appear here.
                            </p>

                            <Link
                                to="/my-bookings"
                                className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
                            >
                                View My Bookings
                            </Link>
                        </div>

                    ) : (

                        <div className="divide-y divide-gray-100">

                            {payments.map((payment) => (

                                <div
                                    key={payment._id}
                                    className="p-5 transition hover:bg-gray-50"
                                >
                                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                                        {/* Payment Information */}
                                        <div className="flex items-start gap-4">

                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                                <CreditCard size={23} />
                                            </div>

                                            <div>
                                                <h3 className="font-bold text-gray-900">
                                                    {payment.paymentMethod || "Payment"}
                                                    {" "}Payment
                                                </h3>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    Transaction ID:{" "}
                                                    {payment.transactionId ||
                                                        payment.stripePaymentIntentId ||
                                                        payment.razorpayPaymentId ||
                                                        payment.stripeSessionId ||
                                                        "Not Available"}
                                                </p>

                                                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                                                    <CalendarDays size={14} />
                                                    {formatDate(payment.createdAt)}
                                                </div>
                                            </div>

                                        </div>

                                        {/* Amount and Status */}
                                        <div className="sm:text-right">

                                            <p className="text-xl font-extrabold text-gray-900">
                                                {formatAmount(
                                                    payment.amount,
                                                    payment.currency
                                                )}
                                            </p>

                                            <span
                                                className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold capitalize ${getStatusStyle(payment.status)}`}
                                            >
                                                {getStatusIcon(payment.status)}
                                                {payment.status}
                                            </span>

                                        </div>

                                    </div>

                                    {/* Booking Information */}
                                    <div className="mt-4 rounded-xl bg-gray-50 p-4">

                                        <div className="grid gap-3 sm:grid-cols-3">

                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    Booking Status
                                                </p>
                                                <p className="mt-1 text-sm font-semibold capitalize text-gray-700">
                                                    {payment.booking?.status || "N/A"}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    Pickup Date
                                                </p>
                                                <p className="mt-1 text-sm font-semibold text-gray-700">
                                                    {formatDate(payment.booking?.pickupDate)}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    Return Date
                                                </p>
                                                <p className="mt-1 text-sm font-semibold text-gray-700">
                                                    {formatDate(payment.booking?.returnDate)}
                                                </p>
                                            </div>

                                        </div>

                                        {payment.failureReason && (
                                            <p className="mt-3 text-xs text-red-600">
                                                {payment.failureReason}
                                            </p>
                                        )}

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                    {/* Pagination */}
                    {!loading && payments.length > 0 && (
                        <div className="flex items-center justify-between border-t border-gray-100 px-5 py-4">

                            <p className="text-sm text-gray-500">
                                Page {page} of {totalPages}
                            </p>

                            <div className="flex gap-2">

                                <button
                                    type="button"
                                    disabled={page === 1}
                                    onClick={() => setPage((prev) => prev - 1)}
                                    className="cursor-pointer rounded-lg border px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Previous
                                </button>

                                <button
                                    type="button"
                                    disabled={page >= totalPages}
                                    onClick={() => setPage((prev) => prev + 1)}
                                    className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Next
                                </button>

                            </div>

                        </div>
                    )}

                </div>

            </div>

        </div>
    );
};

export default MyPayments;
