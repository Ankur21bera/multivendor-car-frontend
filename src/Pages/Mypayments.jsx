
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
    ArrowLeft,
    ArrowRight,
    BadgeCheck,
    CalendarDays,
    CarFront,
    CheckCircle2,
    Clock,
    CreditCard,
    LockKeyhole,
    LoaderCircle,
    MapPin,
    ShieldCheck,
    Wallet,
    Banknote,
    Check,
} from "lucide-react";

import {
    viewBookingDetails,
    createCODPayment,
    createRazorpayOrder,
    verifyRazorpayPayment,
} from "../Redux/Api/userApi";

const formatPrice = (amount) => {
    const value = Number(amount) || 0;

    return new Intl.NumberFormat("en-IN", {
        maximumFractionDigits: 0,
    }).format(value);
};

const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
};

const getImageUrl = (image) => {
    if (typeof image === "string") return image;

    if (image && typeof image === "object") {
        return image.url || image.secure_url || image.image || "";
    }

    return "";
};

const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        if (window.Razorpay) {
            resolve(true);
            return;
        }

        const script = document.createElement("script");

        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;

        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);

        document.body.appendChild(script);
    });
};

const Payment = () => {
    const { bookingId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { token, profile, user } = useSelector(
        (state) => state.user
    );

    const [booking, setBooking] = useState(null);
    const [pageLoading, setPageLoading] = useState(true);
    const [paymentMethod, setPaymentMethod] = useState("Razorpay");
    const [paymentLoading, setPaymentLoading] = useState(false);

    const currentUser = profile || user || {};

    // FETCH BOOKING DETAILS

    useEffect(() => {
        let active = true;

        const fetchBooking = async () => {
            if (!bookingId) {
                setPageLoading(false);
                toast.error("Booking ID is missing.");
                return;
            }

            if (!token) {
                navigate("/login");
                return;
            }

            setPageLoading(true);

            try {
                const response = await dispatch(
                    viewBookingDetails(bookingId)
                ).unwrap();

                if (!active) return;

                const bookingData = response?.booking;

                if (!bookingData) {
                    throw new Error("Booking details not found.");
                }

                setBooking(bookingData);
            } catch (error) {
                if (!active) return;

                toast.error(
                    error?.message || "Unable to load booking details."
                );
            } finally {
                if (active) {
                    setPageLoading(false);
                }
            }
        };

        fetchBooking();

        return () => {
            active = false;
        };
    }, [bookingId, dispatch, navigate, token]);

      useEffect(()=>{
            window.scrollTo(0,0);
        },[])

    // BOOKING INFORMATION

    const car = booking?.car || {};

    const carName = [
        car?.brand,
        car?.model,
    ]
        .filter(Boolean)
        .join(" ") || "Rental Car";

    const carImage = getImageUrl(car?.image);

    const totalAmount = Number(booking?.totalPrice) || 0;
    const rentalDays = Number(booking?.totalDays) || 0;
    const pricePerDay = Number(
        booking?.pricePerDay || car?.pricePerDay
    ) || 0;

    const securityDeposit = Number(
        booking?.securityDeposit
    ) || 0;

    const bookingStatus = String(
        booking?.status || ""
    ).toLowerCase();

    const paymentStatus = String(
        booking?.paymentStatus || ""
    ).toLowerCase();

    const alreadyPaid = paymentStatus === "paid";
    const isCancelled = bookingStatus === "cancelled";

    // COD PAYMENT

    const handleCODPayment = async () => {
        if (!bookingId || paymentLoading) return;

        setPaymentLoading(true);

        try {
            const response = await dispatch(
                createCODPayment({ bookingId })
            ).unwrap();

            toast.success(
                response?.message || "COD payment request created."
            );

            navigate("/my-bookings");
        } catch (error) {
            toast.error(
                error?.message || "COD payment request failed."
            );
        } finally {
            setPaymentLoading(false);
        }
    };

    // RAZORPAY PAYMENT

    const handleRazorpayPayment = async () => {
        if (!bookingId || paymentLoading) return;

        setPaymentLoading(true);

        try {
            const scriptLoaded = await loadRazorpayScript();

            if (!scriptLoaded) {
                throw new Error(
                    "Unable to load Razorpay. Please check your internet connection."
                );
            }

            const response = await dispatch(
                createRazorpayOrder({ bookingId })
            ).unwrap();

            const order = response?.order;
            const razorpayKey = response?.key;

            if (!order?.id || !razorpayKey) {
                throw new Error(
                    "Razorpay order details are incomplete."
                );
            }

            const options = {
                key: razorpayKey,
                amount: order.amount,
                currency: order.currency || "INR",
                name: "Car Rental",
                description: `Payment for ${carName}`,
                order_id: order.id,

                prefill: {
                    name:
                        currentUser?.name ||
                        currentUser?.fullName ||
                        "",
                    email: currentUser?.email || "",
                    contact:
                        currentUser?.mobileNumber ||
                        currentUser?.phone ||
                        "",
                },

                notes: {
                    bookingId,
                },

                theme: {
                    color: "#f97316",
                },

                handler: async (razorpayResponse) => {
                    try {
                        const verifyResponse = await dispatch(
                            verifyRazorpayPayment({
                                razorpay_order_id:
                                    razorpayResponse.razorpay_order_id,
                                razorpay_payment_id:
                                    razorpayResponse.razorpay_payment_id,
                                razorpay_signature:
                                    razorpayResponse.razorpay_signature,
                            })
                        ).unwrap();

                        toast.success(
                            verifyResponse?.message ||
                            "Payment completed successfully!"
                        );

                        navigate("/my-bookings");
                    } catch (error) {
                        toast.error(
                            error?.message ||
                            "Payment verification failed. Please contact support."
                        );
                    } finally {
                        setPaymentLoading(false);
                    }
                },

                modal: {
                    ondismiss: () => {
                        setPaymentLoading(false);

                        toast("Payment window closed.", {
                            icon: "ℹ️",
                        });
                    },
                },
            };

            const razorpay = new window.Razorpay(options);

            razorpay.on("payment.failed", (response) => {
                setPaymentLoading(false);

                toast.error(
                    response?.error?.description ||
                    "Payment failed. Please try again."
                );
            });

            razorpay.open();
        } catch (error) {
            toast.error(
                error?.message || "Unable to start Razorpay payment."
            );

            setPaymentLoading(false);
        }
    };

    // PAYMENT HANDLER

    const handlePayment = () => {
        if (alreadyPaid) {
            toast.success("This booking is already paid.");
            return;
        }

        if (isCancelled) {
            toast.error("Cancelled bookings cannot be paid.");
            return;
        }

        if (totalAmount <= 0) {
            toast.error("Invalid booking amount.");
            return;
        }

        if (paymentMethod === "Razorpay") {
            handleRazorpayPayment();
        } else {
            handleCODPayment();
        }
    };

    // LOADING SCREEN

    if (pageLoading) {
        return (
            <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#f5f7fb] px-5">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-orange-50 text-orange-600">
                    <LoaderCircle size={36} className="animate-spin" />
                </div>

                <h2 className="mt-6 text-xl font-black text-slate-900">
                    Preparing your payment
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    Fetching your booking information...
                </p>
            </div>
        );
    }

    // BOOKING NOT FOUND

    if (!booking) {
        return (
            <div className="flex min-h-[75vh] items-center justify-center bg-[#f5f7fb] px-5">
                <div className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl">
                    <CarFront
                        size={42}
                        className="mx-auto text-slate-400"
                    />

                    <h2 className="mt-5 text-2xl font-black text-slate-900">
                        Booking not found
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                        We couldn't load this booking. Please check your booking details.
                    </p>

                    <Link
                        to="/my-bookings"
                        className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                    >
                        <ArrowLeft size={17} />
                        My Bookings
                    </Link>
                </div>
            </div>
        );
    }

    // MAIN UI

    return (
        <div className="min-h-screen bg-[#f5f7fb] pb-16">

            {/* HEADER */}

            <div className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                    <Link
                        to="/my-bookings"
                        className="inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-orange-600"
                    >
                        <ArrowLeft size={18} />
                        Back to bookings
                    </Link>

                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
                        <LockKeyhole size={15} />
                        Secure checkout
                    </div>
                </div>
            </div>

            <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">

                {/* PAGE TITLE */}

                <div className="mb-8">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-orange-600">
                        <Wallet size={14} />
                        Payment checkout
                    </div>

                    <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                        Complete your payment.
                    </h1>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                        Review your booking details and select your preferred payment method.
                    </p>
                </div>

                {/* PAID STATUS */}

                {alreadyPaid && (
                    <div className="mb-7 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                        <CheckCircle2
                            size={23}
                            className="mt-0.5 shrink-0 text-emerald-600"
                        />

                        <div>
                            <h3 className="font-black text-emerald-800">
                                Payment already completed
                            </h3>

                            <p className="mt-1 text-sm text-emerald-700">
                                This booking has already been paid. You can view its details in My Bookings.
                            </p>

                            <Link
                                to="/my-bookings"
                                className="mt-3 inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-emerald-800 hover:underline"
                            >
                                Go to My Bookings
                                <ArrowRight size={15} />
                            </Link>
                        </div>
                    </div>
                )}

                {isCancelled && (
                    <div className="mb-7 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5">
                        <ShieldCheck
                            size={23}
                            className="mt-0.5 shrink-0 text-red-600"
                        />

                        <div>
                            <h3 className="font-black text-red-800">
                                This booking is cancelled
                            </h3>

                            <p className="mt-1 text-sm text-red-700">
                                Payment is disabled for cancelled bookings.
                            </p>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_410px]">

                    {/* LEFT: PAYMENT METHODS */}

                    <section className="min-w-0">

                        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
                            <div className="mb-6">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                                    Step 01
                                </p>

                                <h2 className="mt-2 text-xl font-black text-slate-950">
                                    Choose payment method
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Select how you would like to pay.
                                </p>
                            </div>

                            <div className="space-y-3">

                                {/* RAZORPAY */}

                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod("Razorpay")}
                                    disabled={alreadyPaid || isCancelled || paymentLoading}
                                    className={`flex w-full cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${
                                        paymentMethod === "Razorpay"
                                            ? "border-orange-400 bg-orange-50/70 ring-2 ring-orange-100"
                                            : "border-slate-200 bg-white hover:border-orange-200 hover:bg-slate-50"
                                    }`}
                                >
                                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                                        paymentMethod === "Razorpay"
                                            ? "bg-orange-500 text-white"
                                            : "bg-slate-100 text-slate-600"
                                    }`}>
                                        <CreditCard size={22} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="font-black text-slate-900">
                                            Razorpay
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-slate-500">
                                            UPI, debit card, credit card and net banking
                                        </p>
                                    </div>

                                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                        paymentMethod === "Razorpay"
                                            ? "border-orange-500 bg-orange-500 text-white"
                                            : "border-slate-300"
                                    }`}>
                                        {paymentMethod === "Razorpay" && (
                                            <Check size={13} />
                                        )}
                                    </span>
                                </button>

                                {/* COD */}

                                <button
                                    type="button"
                                    onClick={() => setPaymentMethod("COD")}
                                    disabled={alreadyPaid || isCancelled || paymentLoading}
                                    className={`flex w-full cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${
                                        paymentMethod === "COD"
                                            ? "border-orange-400 bg-orange-50/70 ring-2 ring-orange-100"
                                            : "border-slate-200 bg-white hover:border-orange-200 hover:bg-slate-50"
                                    }`}
                                >
                                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                                        paymentMethod === "COD"
                                            ? "bg-orange-500 text-white"
                                            : "bg-slate-100 text-slate-600"
                                    }`}>
                                        <Banknote size={22} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="font-black text-slate-900">
                                            Cash on Delivery
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-slate-500">
                                            Create a cash payment request
                                        </p>
                                    </div>

                                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                        paymentMethod === "COD"
                                            ? "border-orange-500 bg-orange-500 text-white"
                                            : "border-slate-300"
                                    }`}>
                                        {paymentMethod === "COD" && (
                                            <Check size={13} />
                                        )}
                                    </span>
                                </button>
                            </div>

                            {/* COD INFORMATION */}

                            {paymentMethod === "COD" && (
                                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                                    <Clock
                                        size={19}
                                        className="mt-0.5 shrink-0 text-amber-600"
                                    />

                                    <p className="text-xs leading-6 text-amber-800">
                                        COD creates a pending payment request. It does not mark your booking as paid. Payment confirmation must happen separately.
                                    </p>
                                </div>
                            )}

                            {/* SECURITY NOTE */}

                            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
                                <ShieldCheck
                                    size={20}
                                    className="mt-0.5 shrink-0 text-emerald-600"
                                />

                                <div>
                                    <p className="text-xs font-black text-slate-800">
                                        Secure payment processing
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-slate-500">
                                        Payment requests are verified by the server before the booking payment status is updated.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* BOOKING DETAILS */}

                        <div className="mt-6 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
                            <div className="mb-5">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">
                                    Booking information
                                </p>

                                <h2 className="mt-2 text-xl font-black text-slate-950">
                                    Your reservation
                                </h2>
                            </div>

                            <div className="flex flex-col gap-4 sm:flex-row">
                                <div className="flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-slate-100 sm:h-28 sm:w-40">
                                    {carImage ? (
                                        <img
                                            src={carImage}
                                            alt={carName}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <CarFront
                                            size={45}
                                            className="text-slate-400"
                                        />
                                    )}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-orange-600">
                                            {car?.category || "Rental car"}
                                        </span>

                                        <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold text-slate-600">
                                            {bookingStatus || "Pending"}
                                        </span>
                                    </div>

                                    <h3 className="mt-3 text-xl font-black text-slate-900">
                                        {carName}
                                    </h3>

                                    <p className="mt-1 break-all text-xs text-slate-400">
                                        Booking ID: {booking?._id}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div className="rounded-2xl bg-slate-50 p-4">
                                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                                        <CalendarDays size={15} className="text-orange-500" />
                                        Pickup date
                                    </div>

                                    <p className="mt-2 text-sm font-black text-slate-900">
                                        {formatDate(booking?.pickupDate)}
                                    </p>
                                </div>

                                <div className="rounded-2xl bg-slate-50 p-4">
                                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                                        <CalendarDays size={15} className="text-orange-500" />
                                        Return date
                                    </div>

                                    <p className="mt-2 text-sm font-black text-slate-900">
                                        {formatDate(booking?.returnDate)}
                                    </p>
                                </div>

                                <div className="rounded-2xl bg-slate-50 p-4 sm:col-span-2">
                                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                                        <MapPin size={15} className="text-orange-500" />
                                        Pickup location
                                    </div>

                                    <p className="mt-2 text-sm font-black text-slate-900">
                                        {booking?.pickupLocation || "Not specified"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* RIGHT: PRICE SUMMARY */}

                    <aside className="lg:sticky lg:top-6">
                        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.07)]">

                            <div className="relative overflow-hidden bg-[#101827] p-6 text-white">
                                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange-500/20 blur-3xl" />

                                <div className="relative">
                                    <div className="flex items-center gap-2 text-orange-400">
                                        <Wallet size={17} />

                                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                                            Order summary
                                        </span>
                                    </div>

                                    <p className="mt-5 text-xs font-semibold text-slate-400">
                                        Total amount payable
                                    </p>

                                    <h2 className="mt-1 text-4xl font-black tracking-tight">
                                        ₹{formatPrice(totalAmount)}
                                    </h2>

                                    <p className="mt-2 text-xs text-slate-400">
                                        Inclusive of the booking amount shown below
                                    </p>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between gap-3 text-sm">
                                        <span className="text-slate-500">
                                            Rental duration
                                        </span>

                                        <span className="font-bold text-slate-800">
                                            {rentalDays || "—"} {rentalDays === 1 ? "day" : "days"}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-3 text-sm">
                                        <span className="text-slate-500">
                                            Price per day
                                        </span>

                                        <span className="font-bold text-slate-800">
                                            ₹{formatPrice(pricePerDay)}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-3 text-sm">
                                        <span className="text-slate-500">
                                            Rental amount
                                        </span>

                                        <span className="font-bold text-slate-800">
                                            ₹{formatPrice(
                                                booking?.totalPrice != null
                                                    ? Math.max(totalAmount - securityDeposit, 0)
                                                    : pricePerDay * rentalDays
                                            )}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-3 text-sm">
                                        <span className="text-slate-500">
                                            Security deposit
                                        </span>

                                        <span className="font-bold text-slate-800">
                                            ₹{formatPrice(securityDeposit)}
                                        </span>
                                    </div>

                                    <div className="border-t border-dashed border-slate-200 pt-4">
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="font-black text-slate-900">
                                                Total
                                            </span>

                                            <span className="text-2xl font-black text-orange-600">
                                                ₹{formatPrice(totalAmount)}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={handlePayment}
                                    disabled={
                                        paymentLoading ||
                                        alreadyPaid ||
                                        isCancelled ||
                                        totalAmount <= 0
                                    }
                                    className="mt-7 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-4 text-sm font-black text-white shadow-lg shadow-orange-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-orange-500/30 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                                >
                                    {paymentLoading ? (
                                        <>
                                            <LoaderCircle
                                                size={19}
                                                className="animate-spin"
                                            />
                                            Processing...
                                        </>
                                    ) : alreadyPaid ? (
                                        <>
                                            <CheckCircle2 size={18} />
                                            Already Paid
                                        </>
                                    ) : isCancelled ? (
                                        "Booking Cancelled"
                                    ) : (
                                        <>
                                            {paymentMethod === "COD"
                                                ? "Confirm COD Request"
                                                : "Pay Securely"}
                                            <ArrowRight size={18} />
                                        </>
                                    )}
                                </button>

                                <p className="mt-4 flex items-center justify-center gap-2 text-center text-[11px] leading-5 text-slate-400">
                                    <LockKeyhole size={13} />
                                    Your payment information is securely processed.
                                </p>

                                <Link
                                    to="/my-bookings"
                                    className="mt-5 flex cursor-pointer items-center justify-center gap-2 text-xs font-bold text-slate-500 transition hover:text-orange-600"
                                >
                                    <ArrowLeft size={14} />
                                    Return to My Bookings
                                </Link>
                            </div>
                        </div>

                        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
                            <BadgeCheck
                                size={20}
                                className="mt-0.5 shrink-0 text-emerald-600"
                            />

                            <div>
                                <p className="text-xs font-black text-emerald-800">
                                    Booking protection
                                </p>

                                <p className="mt-1 text-xs leading-5 text-emerald-700/80">
                                    Your payment is linked to your booking and verified through the backend.
                                </p>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default Payment;
