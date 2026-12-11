import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import {
  CalendarDays,
  CarFront,
  MapPin,
  IndianRupee,
  ArrowRight,
  Download,
  Eye,
  X,
  XCircle,
  AlertCircle,
  RefreshCw,
  Loader2,
  ChevronLeft,
  ChevronRight,
  CalendarClock,
  CreditCard,
  UserRound,
  ShieldCheck,
  ClipboardList,
  CheckCircle2,
  Clock,
  FileText,
  Sparkles,
  Wallet,
  Star,
} from "lucide-react";

import {
  viewMyBookings,
  viewBookingDetails,
  cancelBooking,
  rescheduleBooking,
  downloadBookingInvoice,
  addReview,
} from "../Redux/Api/userApi";
import { useNavigate } from "react-router-dom";

const LIMIT = 10;

const filters = [
  { label: "All Bookings", value: "" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

const formatDate = (date) => {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "Not available";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatCurrency = (amount) => {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
};

const getToday = () => {
  const today = new Date();
  const offset = today.getTimezoneOffset();

  return new Date(today.getTime() - offset * 60000).toISOString().split("T")[0];
};

const getStatusStyle = (status) => {
  switch (status?.toLowerCase()) {
    case "confirmed":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";

    case "pending":
      return "bg-amber-50 text-amber-700 border-amber-200";

    case "completed":
      return "bg-blue-50 text-blue-700 border-blue-200";

    case "cancelled":
      return "bg-red-50 text-red-700 border-red-200";

    default:
      return "bg-gray-100 text-gray-600 border-gray-200";
  }
};

const getPaymentStyle = (status) => {
  switch (status?.toLowerCase()) {
    case "paid":
    case "completed":
      return "text-emerald-600";

    case "failed":
      return "text-red-600";

    default:
      return "text-amber-600";
  }
};

const formatAddress = (address) => {
  if (!address) return "Not available";

  if (typeof address === "string") return address;

  if (typeof address === "object") {
    return (
      [
        address.addressLine1,
        address.addressLine2,
        address.street,
        address.area,
        address.locality,
        address.city,
        address.district,
        address.state,
        address.pincode || address.pinCode,
        address.country,
      ]
        .filter(Boolean)
        .join(", ") || "Not available"
    );
  }

  return "Not available";
};

const Mybooking = () => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.user?.token);

  const [bookings, setBookings] = useState([]);
  const [totalBookings, setTotalBookings] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [activeFilter, setActiveFilter] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedBooking, setSelectedBooking] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const [cancelModal, setCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [actionBooking, setActionBooking] = useState(null);
  const [cancelLoading, setCancelLoading] = useState(false);

  const [rescheduleModal, setRescheduleModal] = useState(false);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [rescheduleLoading, setRescheduleLoading] = useState(false);
  const navigate = useNavigate();

  const [invoiceLoading, setInvoiceLoading] = useState("");
  // Reviews & Ratings
  const [reviewModal, setReviewModal] = useState(false);
  const [reviewBooking, setReviewBooking] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewLoading, setReviewLoading] = useState(false);

  // Fetch Bookings
  const fetchBookings = useCallback(async () => {
    if (!token) {
      setLoading(false);
      setError("Please login to view your bookings.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const params = {
        page: currentPage,
        limit: LIMIT,
      };

      if (activeFilter) {
        params.status = activeFilter;
      }

      const response = await dispatch(viewMyBookings(params)).unwrap();

      setBookings(response?.bookings || []);
      setTotalBookings(response?.totalBookings || 0);
      setCurrentPage(response?.currentPage || 1);
      setTotalPages(response?.totalPages || 1);
    } catch (err) {
      const message =
        typeof err === "string"
          ? err
          : err?.message || "Unable to load your bookings.";

      setError(message);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, [dispatch, token, currentPage, activeFilter]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

    useEffect(()=>{
          window.scrollTo(0,0);
      },[])

  // Filter Bookings
  const handleFilter = (value) => {
    setActiveFilter(value);
    setCurrentPage(1);
  };

  // Booking Details
  const handleViewDetails = async (bookingId) => {
    try {
      setDetailsLoading(true);
      setSelectedBooking(null);

      const response = await dispatch(viewBookingDetails(bookingId)).unwrap();

      setSelectedBooking(response?.booking || response);
      toast.success("Booking details loaded successfully!");
    } catch (err) {
      toast.error(
        typeof err === "string"
          ? err
          : err?.message || "Unable to load booking details.",
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  // Open Cancel Popup
  const openCancelModal = (booking) => {
    setActionBooking(booking);
    setCancelReason("");
    setCancelModal(true);
  };

  // Cancel Booking
  const handleCancelBooking = async () => {
    if (!actionBooking?._id) return;

    try {
      setCancelLoading(true);

      await dispatch(
        cancelBooking({
          bookingId: actionBooking._id,
          cancellationReason: cancelReason.trim(),
        }),
      ).unwrap();

      toast.success("Booking cancelled successfully!");

      setCancelModal(false);
      setActionBooking(null);
      setCancelReason("");

      await fetchBookings();
    } catch (err) {
      toast.error(
        typeof err === "string"
          ? err
          : err?.message || "Unable to cancel booking.",
      );
    } finally {
      setCancelLoading(false);
    }
  };

  // Open Reschedule Popup
  const openRescheduleModal = (booking) => {
    setActionBooking(booking);

    setPickupDate(
      booking.pickupDate
        ? new Date(booking.pickupDate).toISOString().split("T")[0]
        : "",
    );

    setReturnDate(
      booking.returnDate
        ? new Date(booking.returnDate).toISOString().split("T")[0]
        : "",
    );

    setRescheduleModal(true);
  };

  // Reschedule Booking
  const handleRescheduleBooking = async () => {
    if (!actionBooking?._id || !pickupDate || !returnDate) {
      toast.error("Please select both pickup and return dates.");
      return;
    }

    if (returnDate <= pickupDate) {
      toast.error("Return date must be after pickup date.");
      return;
    }

    try {
      setRescheduleLoading(true);

      await dispatch(
        rescheduleBooking({
          bookingId: actionBooking._id,
          pickupDate,
          returnDate,
        }),
      ).unwrap();

      toast.success("Booking rescheduled successfully!");

      setRescheduleModal(false);
      setActionBooking(null);

      await fetchBookings();
    } catch (err) {
      toast.error(
        typeof err === "string"
          ? err
          : err?.message || "Unable to reschedule booking.",
      );
    } finally {
      setRescheduleLoading(false);
    }
  };

  // Download Invoice
  const handleDownloadInvoice = async (bookingId) => {
    try {
      setInvoiceLoading(bookingId);

      const blob = await dispatch(downloadBookingInvoice(bookingId)).unwrap();

      const file = new Blob([blob], {
        type: "application/pdf",
      });

      const url = window.URL.createObjectURL(file);
      const link = document.createElement("a");

      link.href = url;
      link.download = `Booking-Invoice-${bookingId}.pdf`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);

      toast.success("Invoice downloaded successfully!");
    } catch (err) {
      toast.error(
        typeof err === "string"
          ? err
          : err?.message || "Unable to download invoice.",
      );
    } finally {
      setInvoiceLoading("");
    }
  };

  // Open Review Modal
  const openReviewModal = (booking) => {
    if (booking?.status?.toLowerCase() !== "completed") {
      toast.error("You can review only completed bookings.");
      return;
    }

    if (booking?.isReviewed) {
      toast.error("You have already reviewed this booking.");
      return;
    }

    setReviewBooking(booking);
    setReviewRating(5);
    setReviewComment("");
    setReviewModal(true);
  };

  // Submit Review
  const handleSubmitReview = async () => {
    if (!reviewBooking?._id) {
      toast.error("Booking not found.");
      return;
    }

    if (reviewRating < 1 || reviewRating > 5) {
      toast.error("Please select a rating.");
      return;
    }

    if (reviewComment.trim().length > 1000) {
      toast.error("Review cannot exceed 1000 characters.");
      return;
    }

    try {
      setReviewLoading(true);

      await dispatch(
        addReview({
          bookingId: reviewBooking._id,
          rating: reviewRating,
          comment: reviewComment.trim(),
        }),
      ).unwrap();

      toast.success("Review submitted successfully!");

      setReviewModal(false);
      setReviewBooking(null);
      setReviewRating(5);
      setReviewComment("");

      await fetchBookings();
    } catch (err) {
      toast.error(
        typeof err === "string"
          ? err
          : err?.message || "Unable to submit review.",
      );
    } finally {
      setReviewLoading(false);
    }
  };

  // Check Cancellation Eligibility
  const canCancel = (booking) => {
    return (
      ["pending", "confirmed"].includes(booking.status?.toLowerCase()) &&
      booking.pickupDate &&
      new Date(booking.pickupDate) > new Date()
    );
  };

  // Check Reschedule Eligibility
  const canReschedule = (booking) => {
    return canCancel(booking);
  };

  // Get Car Name
  const getCarName = (booking) => {
    const car = booking?.car;

    if (!car) return "Car Details";

    return `${car.brand || ""} ${car.model || ""}`.trim() || "Car Details";
  };

  // Get Car Image
  const getCarImage = (booking) => {
    const image = booking?.car?.image;

    if (Array.isArray(image)) return image[0] || "";
    if (typeof image === "string") return image;
    if (image?.url) return image.url;

    return "";
  };

  // Get Vendor Name
  const getVendorName = (booking) => {
    return (
      booking?.owner?.businessName ||
      booking?.owner?.name ||
      "Car Rental Partner"
    );
  };

  const summaryCards = [
    {
      label: "Total Bookings",
      value: totalBookings,
      icon: ClipboardList,
      iconBg: "bg-blue-500/10",
      iconColor: "text-blue-600",
    },
    {
      label: "Current Page",
      value: `${currentPage} / ${totalPages}`,
      icon: CalendarDays,
      iconBg: "bg-violet-500/10",
      iconColor: "text-violet-600",
    },
    {
      label: "Showing Results",
      value: bookings.length,
      icon: CarFront,
      iconBg: "bg-emerald-500/10",
      iconColor: "text-emerald-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7fb] pb-16">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-[#101828] px-4 py-12 text-white sm:px-8 lg:px-12 lg:py-16">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-5 flex items-center gap-2 text-sm text-blue-200">
            <CarFront size={17} />
            <span>My Account</span>
            <span>/</span>
            <span className="text-white">My Bookings</span>
          </div>

          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-blue-100">
                <Sparkles size={14} />
                Your Rental Dashboard
              </span>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                My Bookings
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
                Manage your reservations, track booking status and keep all your
                rental details organized in one place.
              </p>
            </div>

            <button
              onClick={fetchBookings}
              disabled={loading}
              className="inline-flex w-fit cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
              Refresh Bookings
            </button>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* ================= SUMMARY CARDS ================= */}
        <section className="relative -mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {summaryCards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {item.label}
                    </p>

                    <h3 className="mt-2 text-2xl font-extrabold text-gray-900">
                      {item.value}
                    </h3>
                  </div>

                  <div
                    className={`rounded-2xl p-4 transition group-hover:scale-110 ${item.iconBg}`}
                  >
                    <Icon size={25} className={item.iconColor} />
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* ================= RESERVATIONS ================= */}
        <section className="mt-12">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
                  Your Reservations
                </h2>
                <span className="rounded-full bg-blue-50 p-1.5 text-blue-600">
                  <FileText size={15} />
                </span>
              </div>

              <p className="mt-2 text-sm text-gray-500">
                View and manage your car rental bookings.
              </p>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-sm">
              <ClipboardList size={17} className="text-blue-600" />
              <span className="text-sm font-semibold text-gray-700">
                {totalBookings} Booking(s)
              </span>
            </div>
          </div>

          {/* FILTER BUTTONS */}
          <div className="mb-7 flex gap-2 overflow-x-auto pb-3">
            {filters.map((filter) => (
              <button
                key={filter.value || "all"}
                onClick={() => handleFilter(filter.value)}
                className={`shrink-0 cursor-pointer rounded-xl border px-5 py-3 text-sm font-semibold transition duration-200 ${
                  activeFilter === filter.value
                    ? "border-gray-900 bg-gray-900 text-white shadow-md"
                    : "border-gray-200 bg-white text-gray-600 hover:border-gray-400 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* LOADING SKELETON */}
          {loading && (
            <div className="space-y-6">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="animate-pulse overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-col gap-5 sm:flex-row">
                    <div className="h-52 rounded-xl bg-gray-200 sm:w-64" />

                    <div className="flex-1 space-y-5">
                      <div className="h-5 w-1/3 rounded bg-gray-200" />
                      <div className="h-4 w-2/3 rounded bg-gray-200" />
                      <div className="h-4 w-1/2 rounded bg-gray-200" />
                      <div className="h-12 w-full rounded bg-gray-200" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ERROR STATE */}
          {!loading && error && (
            <div className="rounded-3xl border border-red-100 bg-white px-5 py-14 text-center shadow-sm">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50">
                <AlertCircle size={30} className="text-red-500" />
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                Something went wrong
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
                {error}
              </p>

              <button
                onClick={fetchBookings}
                className="mt-6 cursor-pointer rounded-xl bg-gray-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-700"
              >
                Try Again
              </button>
            </div>
          )}

          {/* EMPTY STATE */}
          {!loading && !error && bookings.length === 0 && (
            <div className="rounded-3xl border border-gray-100 bg-white px-5 py-16 text-center shadow-sm">
              <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-blue-50">
                <CarFront size={45} className="text-blue-600" />
              </div>

              <h3 className="text-2xl font-extrabold text-gray-900">
                No Bookings Found
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
                {activeFilter
                  ? `You don't have any ${activeFilter} bookings right now.`
                  : "You haven't booked a car yet. Explore our available cars and plan your next journey."}
              </p>

              {activeFilter ? (
                <button
                  onClick={() => handleFilter("")}
                  className="mt-7 cursor-pointer rounded-xl bg-gray-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-700"
                >
                  View All Bookings
                </button>
              ) : (
                <a
                  href="/cars"
                  className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gray-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-700"
                >
                  Explore Cars
                  <ArrowRight size={17} />
                </a>
              )}
            </div>
          )}

          {/* ================= BOOKING CARDS ================= */}
          {!loading && !error && bookings.length > 0 && (
            <div className="space-y-6">
              {bookings.map((booking) => {
                const carImage = getCarImage(booking);
                const carName = getCarName(booking);

                return (
                  <article
                    key={booking._id}
                    className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.035)] transition duration-300 hover:-translate-y-1 hover:border-gray-200 hover:shadow-xl"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">
                      {/* CAR IMAGE */}
                      <div className="relative h-60 overflow-hidden bg-gray-100 lg:h-full lg:min-h-[300px]">
                        {carImage ? (
                          <img
                            src={carImage}
                            alt={carName}
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full min-h-48 items-center justify-center">
                            <CarFront size={70} className="text-gray-300" />
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                        <div className="absolute left-4 top-4">
                          <span
                            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold capitalize shadow-sm backdrop-blur-md ${getStatusStyle(booking.status)}`}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                            {booking.status || "Unknown"}
                          </span>
                        </div>

                        <div className="absolute bottom-4 left-4 text-white">
                          <p className="text-xs font-medium text-white/80">
                            Your Rental Vehicle
                          </p>
                          <h3 className="mt-1 text-xl font-bold">{carName}</h3>
                        </div>
                      </div>

                      {/* BOOKING DETAILS */}
                      <div className="p-5 sm:p-7">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row">
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">
                              Booking Reference
                            </p>

                            <p className="mt-1 break-all text-sm font-bold text-gray-700">
                              #{booking._id}
                            </p>

                            <h3 className="mt-3 text-xl font-extrabold text-gray-900">
                              {carName}
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                              {booking.car?.year || ""}
                              {booking.car?.category
                                ? ` • ${booking.car.category}`
                                : ""}
                            </p>
                          </div>

                          <div className="rounded-2xl bg-gray-50 p-4 sm:min-w-[170px] sm:text-right">
                            <p className="text-xs font-medium text-gray-500">
                              Total Amount
                            </p>

                            <p className="mt-2 flex items-center text-2xl font-extrabold text-gray-900 sm:justify-end">
                              <IndianRupee size={21} />
                              {Number(booking.totalPrice || 0).toLocaleString(
                                "en-IN",
                              )}
                            </p>

                            <p
                              className={`mt-2 text-xs font-bold capitalize ${getPaymentStyle(booking.paymentStatus)}`}
                            >
                              Payment: {booking.paymentStatus || "Pending"}
                            </p>
                          </div>
                        </div>

                        {/* DATE AND LOCATION */}
                        <div className="my-6 grid grid-cols-1 gap-4 border-y border-gray-100 py-6 sm:grid-cols-2 xl:grid-cols-3">
                          <div className="flex items-start gap-3">
                            <div className="rounded-xl bg-blue-50 p-3">
                              <CalendarDays
                                size={19}
                                className="text-blue-600"
                              />
                            </div>

                            <div>
                              <p className="text-xs text-gray-400">
                                Pickup Date
                              </p>
                              <p className="mt-1 text-sm font-bold text-gray-800">
                                {formatDate(booking.pickupDate)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <div className="rounded-xl bg-violet-50 p-3">
                              <CalendarClock
                                size={19}
                                className="text-violet-600"
                              />
                            </div>

                            <div>
                              <p className="text-xs text-gray-400">
                                Return Date
                              </p>
                              <p className="mt-1 text-sm font-bold text-gray-800">
                                {formatDate(booking.returnDate)}
                              </p>
                            </div>
                          </div>

                          <div className="flex min-w-0 items-start gap-3 sm:col-span-2 xl:col-span-1">
                            <div className="rounded-xl bg-emerald-50 p-3">
                              <MapPin size={19} className="text-emerald-600" />
                            </div>

                            <div className="min-w-0">
                              <p className="text-xs text-gray-400">
                                Pickup Location
                              </p>
                              <p className="mt-1 break-words text-sm font-bold text-gray-800">
                                {formatAddress(booking.pickupLocation)}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* VENDOR AND ACTIONS */}
                        <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
                          <div>
                            <p className="text-xs font-medium text-gray-400">
                              Rental Partner
                            </p>

                            <p className="mt-2 flex items-center gap-2 text-sm font-bold text-gray-800">
                              <UserRound size={17} className="text-gray-400" />
                              {getVendorName(booking)}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() => handleViewDetails(booking._id)}
                              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-gray-900 hover:bg-gray-900 hover:text-white"
                            >
                              <Eye size={16} />
                              Details
                            </button>
                            {booking.status?.toLowerCase() === "completed" &&
                              (booking.isReviewed ? (
                                <span className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                                  <CheckCircle2 size={16} />
                                  Reviewed
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => openReviewModal(booking)}
                                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
                                >
                                  <Star size={16} />
                                  Write Review
                                </button>
                              ))}
                            <button
                              type="button"
                              onClick={() =>
                                navigate(`/payment/${booking._id}`)
                              }
                              disabled={
                                booking.paymentStatus === "paid" ||
                                booking.status === "cancelled"
                              }
                              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <Wallet size={17} />
                              {booking.paymentStatus === "paid"
                                ? "Paid"
                                : "Pay Now"}
                            </button>

                            <button
                              onClick={() => handleDownloadInvoice(booking._id)}
                              disabled={invoiceLoading === booking._id}
                              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-blue-600 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {invoiceLoading === booking._id ? (
                                <Loader2 size={16} className="animate-spin" />
                              ) : (
                                <Download size={16} />
                              )}
                              Invoice
                            </button>

                            {canReschedule(booking) && (
                              <button
                                onClick={() => openRescheduleModal(booking)}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                              >
                                <RefreshCw size={16} />
                                Reschedule
                              </button>
                            )}

                            {canCancel(booking) && (
                              <button
                                onClick={() => openCancelModal(booking)}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                              >
                                <XCircle size={16} />
                                Cancel
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* ================= PAGINATION ================= */}
          {!loading && !error && bookings.length > 0 && totalPages > 1 && (
            <div className="mt-9 flex flex-col justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
              <p className="text-sm text-gray-500">
                Page{" "}
                <span className="font-extrabold text-gray-900">
                  {currentPage}
                </span>{" "}
                of{" "}
                <span className="font-extrabold text-gray-900">
                  {totalPages}
                </span>
              </p>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(1, prev - 1))
                  }
                  disabled={currentPage <= 1}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={17} />
                  Previous
                </button>

                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                  }
                  disabled={currentPage >= totalPages}
                  className="flex cursor-pointer items-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* ================= BOOKING DETAILS MODAL ================= */}
      {(selectedBooking || detailsLoading) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-gray-950/70 p-3 backdrop-blur-sm sm:p-5"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedBooking(null);
            }
          }}
        >
          <div className="my-auto max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-5 py-5 sm:px-7">
              <div>
                <h3 className="text-xl font-extrabold text-gray-900">
                  Booking Details
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Complete reservation information
                </p>
              </div>

              <button
                onClick={() => setSelectedBooking(null)}
                className="cursor-pointer rounded-xl bg-gray-100 p-2.5 text-gray-600 transition hover:bg-gray-200"
              >
                <X size={20} />
              </button>
            </div>

            {detailsLoading ? (
              <div className="flex flex-col items-center justify-center py-24">
                <Loader2 size={38} className="animate-spin text-blue-600" />
                <p className="mt-4 text-sm font-medium text-gray-500">
                  Loading booking details...
                </p>
              </div>
            ) : (
              selectedBooking && (
                <div className="space-y-6 p-5 sm:p-7">
                  <div className="flex flex-col gap-4 sm:flex-row">
                    {getCarImage(selectedBooking) ? (
                      <img
                        src={getCarImage(selectedBooking)}
                        alt={getCarName(selectedBooking)}
                        className="h-44 w-full rounded-2xl object-cover sm:w-52"
                      />
                    ) : (
                      <div className="flex h-44 w-full items-center justify-center rounded-2xl bg-gray-100 sm:w-52">
                        <CarFront size={50} className="text-gray-300" />
                      </div>
                    )}

                    <div className="flex-1">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-bold capitalize ${getStatusStyle(selectedBooking.status)}`}
                      >
                        {selectedBooking.status}
                      </span>

                      <h4 className="mt-3 text-xl font-extrabold text-gray-900">
                        {getCarName(selectedBooking)}
                      </h4>

                      <p className="mt-2 break-all text-xs text-gray-500">
                        Booking ID: {selectedBooking._id}
                      </p>

                      <p className="mt-3 text-2xl font-extrabold text-gray-900">
                        {formatCurrency(selectedBooking.totalPrice)}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 rounded-2xl bg-gray-50 p-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-gray-400">Pickup Date</p>
                      <p className="mt-1 text-sm font-bold text-gray-800">
                        {formatDate(selectedBooking.pickupDate)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Return Date</p>
                      <p className="mt-1 text-sm font-bold text-gray-800">
                        {formatDate(selectedBooking.returnDate)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Total Days</p>
                      <p className="mt-1 text-sm font-bold text-gray-800">
                        {selectedBooking.totalDays || 0} Days
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Price Per Day</p>
                      <p className="mt-1 text-sm font-bold text-gray-800">
                        {formatCurrency(selectedBooking.pricePerDay)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Payment Method</p>
                      <p className="mt-1 text-sm font-bold capitalize text-gray-800">
                        {selectedBooking.paymentMethod || "Not available"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400">Payment Status</p>
                      <p
                        className={`mt-1 text-sm font-bold capitalize ${getPaymentStyle(selectedBooking.paymentStatus)}`}
                      >
                        {selectedBooking.paymentStatus || "Pending"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-gray-900">
                      <MapPin size={17} className="text-blue-600" />
                      Pickup Information
                    </h4>

                    <div className="space-y-3 rounded-2xl border border-gray-100 p-5">
                      <p className="flex items-start gap-2 text-sm leading-6 text-gray-600">
                        <MapPin
                          size={17}
                          className="mt-0.5 shrink-0 text-blue-600"
                        />
                        {formatAddress(selectedBooking.pickupLocation)}
                      </p>

                      <p className="flex items-center gap-2 text-sm text-gray-600">
                        <CreditCard size={17} className="text-blue-600" />
                        Mobile:{" "}
                        {selectedBooking.mobileNumber || "Not available"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-gray-900">
                      <UserRound size={17} className="text-blue-600" />
                      Rental Partner
                    </h4>

                    <div className="rounded-2xl border border-gray-100 p-5">
                      <p className="font-bold text-gray-800">
                        {getVendorName(selectedBooking)}
                      </p>

                      <p className="mt-2 text-sm leading-6 text-gray-500">
                        {formatAddress(selectedBooking.owner?.address)}
                      </p>
                    </div>
                  </div>

                  {selectedBooking.specialRequest && (
                    <div>
                      <h4 className="mb-3 text-sm font-extrabold text-gray-900">
                        Special Request
                      </h4>

                      <p className="rounded-2xl bg-gray-50 p-5 text-sm leading-7 text-gray-600">
                        {selectedBooking.specialRequest}
                      </p>
                    </div>
                  )}

                  <button
                    onClick={() => handleDownloadInvoice(selectedBooking._id)}
                    disabled={invoiceLoading === selectedBooking._id}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gray-900 px-5 py-4 text-sm font-bold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {invoiceLoading === selectedBooking._id ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Download size={18} />
                    )}
                    Download Booking Invoice
                  </button>
                </div>
              )
            )}
          </div>
        </div>
      )}

      {/* ================= CANCEL CONFIRMATION MODAL ================= */}
      {cancelModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-950/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="p-6 sm:p-7">
              <div className="mb-6 flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50">
                  <AlertCircle size={27} className="text-red-600" />
                </div>

                <button
                  onClick={() => setCancelModal(false)}
                  className="cursor-pointer rounded-xl bg-gray-100 p-2.5 text-gray-500 transition hover:bg-gray-200"
                >
                  <X size={19} />
                </button>
              </div>

              <h3 className="text-2xl font-extrabold text-gray-900">
                Cancel This Booking?
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                Are you sure you want to cancel your reservation for{" "}
                <span className="font-bold text-gray-800">
                  {getCarName(actionBooking)}
                </span>
                ?
              </p>

              <div className="mt-6">
                <label className="mb-2 block text-sm font-bold text-gray-700">
                  Cancellation Reason
                </label>

                <textarea
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  rows={4}
                  placeholder="Tell us why you want to cancel..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-50"
                />
              </div>

              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">
                <button
                  onClick={() => setCancelModal(false)}
                  className="flex-1 cursor-pointer rounded-xl border border-gray-200 px-4 py-3.5 text-sm font-bold text-gray-700 transition hover:bg-gray-50"
                >
                  Keep Booking
                </button>

                <button
                  onClick={handleCancelBooking}
                  disabled={cancelLoading}
                  className="flex-1 cursor-pointer rounded-xl bg-red-600 px-4 py-3.5 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {cancelLoading ? (
                    <span className="inline-flex items-center justify-center gap-2">
                      <Loader2 size={17} className="animate-spin" />
                      Cancelling...
                    </span>
                  ) : (
                    "Yes, Cancel"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* ================= RESCHEDULE MODAL ================= */}
      {rescheduleModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-950/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="p-6 sm:p-7">
              <div className="mb-6 flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                  <CalendarClock size={27} className="text-blue-600" />
                </div>

                <button
                  onClick={() => setRescheduleModal(false)}
                  className="cursor-pointer rounded-xl bg-gray-100 p-2.5 text-gray-500 transition hover:bg-gray-200"
                >
                  <X size={19} />
                </button>
              </div>

              <h3 className="text-2xl font-extrabold text-gray-900">
                Reschedule Booking
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                Choose your new pickup and return dates for your rental.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Pickup Date
                  </label>

                  <div className="relative">
                    <CalendarDays
                      size={18}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="date"
                      min={getToday()}
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full cursor-pointer rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-gray-700">
                    Return Date
                  </label>

                  <div className="relative">
                    <CalendarClock
                      size={18}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="date"
                      min={pickupDate || getToday()}
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full cursor-pointer rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">
                <button
                  onClick={() => setRescheduleModal(false)}
                  className="flex-1 cursor-pointer rounded-xl border border-gray-200 px-4 py-3.5 text-sm font-bold text-gray-700 transition hover:bg-gray-50"
                >
                  Go Back
                </button>

                <button
                  onClick={handleRescheduleBooking}
                  disabled={rescheduleLoading}
                  className="flex-1 cursor-pointer rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {rescheduleLoading ? (
                    <span className="inline-flex items-center justify-center gap-2">
                      <Loader2 size={17} className="animate-spin" />
                      Updating...
                    </span>
                  ) : (
                    "Confirm Changes"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= REVIEW MODAL ================= */}
      {reviewModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-gray-950/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-6">
              <div>
                <h3 className="text-xl font-extrabold text-gray-900">
                  Rate Your Experience
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {getCarName(reviewBooking)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setReviewModal(false)}
                disabled={reviewLoading}
                className="rounded-xl bg-gray-100 p-2.5 text-gray-500 hover:bg-gray-200 disabled:opacity-50"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-6">
              <p className="text-sm font-bold text-gray-700">
                Select your rating
              </p>

              <div className="mt-4 flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    disabled={reviewLoading}
                    onClick={() => setReviewRating(star)}
                    aria-label={`${star} star rating`}
                    className="cursor-pointer transition hover:scale-110 disabled:cursor-not-allowed"
                  >
                    <Star
                      size={34}
                      className={
                        star <= reviewRating
                          ? "fill-amber-400 text-amber-400"
                          : "text-gray-300"
                      }
                    />
                  </button>
                ))}
              </div>

              <p className="mt-2 text-sm font-semibold text-amber-600">
                {reviewRating} out of 5 stars
              </p>

              <div className="mt-6">
                <label className="mb-2 block text-sm font-bold text-gray-700">
                  Your Review
                  <span className="ml-1 font-normal text-gray-400">
                    (Optional)
                  </span>
                </label>

                <textarea
                  rows={4}
                  maxLength={1000}
                  value={reviewComment}
                  disabled={reviewLoading}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your experience with this car..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-50 disabled:bg-gray-100"
                />

                <p className="mt-1 text-right text-xs text-gray-400">
                  {reviewComment.length}/1000
                </p>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setReviewModal(false)}
                  disabled={reviewLoading}
                  className="flex-1 rounded-xl border border-gray-200 px-4 py-3.5 text-sm font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleSubmitReview}
                  disabled={reviewLoading}
                  className="flex-1 rounded-xl bg-amber-500 px-4 py-3.5 text-sm font-bold text-white hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {reviewLoading ? (
                    <span className="inline-flex items-center justify-center gap-2">
                      <Loader2 size={17} className="animate-spin" />
                      Submitting...
                    </span>
                  ) : (
                    "Submit Review"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Mybooking;
