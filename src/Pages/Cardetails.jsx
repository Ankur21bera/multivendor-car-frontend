
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    CarFront,
    Check,
    CheckCircle2,
    Fuel,
    Gauge,
    Heart,
    MapPin,
    Settings2,
    ShieldCheck,
    Users,
    Wallet,
    LoaderCircle,
    Phone,
    Building2,
    LockKeyhole,
    Sparkles,
    Star,
    BadgeCheck,
} from "lucide-react";
import toast from "react-hot-toast";

import {
    viewCarDetails,
    viewCarVendorDetails,
    createBooking,
    addToWishlist,
    removeFromWishlist,
    viewMyWishlist,
    viewCarReviews,
} from "../redux/api/userApi";

/* -----------------------------------------
   HELPERS
----------------------------------------- */

const safeText = (value, fallback = "Not specified") => {
    if (value === null || value === undefined || value === "") {
        return fallback;
    }

    if (typeof value === "string" || typeof value === "number") {
        return String(value);
    }

    if (typeof value === "boolean") {
        return value ? "Yes" : "No";
    }

    if (Array.isArray(value)) {
        const result = value
            .map((item) => safeText(item, ""))
            .filter(Boolean);

        return result.length ? result.join(", ") : fallback;
    }

    if (typeof value === "object") {
        const keys = [
            "name",
            "title",
            "label",
            "value",
            "businessName",
            "text",
        ];

        for (const key of keys) {
            const item = value[key];

            if (
                typeof item === "string" ||
                typeof item === "number"
            ) {
                return String(item);
            }
        }

        return fallback;
    }

    return fallback;
};

const formatAddress = (address) => {
    if (!address) return "";

    if (typeof address === "string") {
        return address.trim();
    }

    if (Array.isArray(address)) {
        return address
            .map((item) => formatAddress(item))
            .filter(Boolean)
            .join(", ");
    }

    if (typeof address !== "object") {
        return "";
    }

    const addressKeys = [
        "addressLine1",
        "addressLine2",
        "street",
        "streetAddress",
        "area",
        "locality",
        "landmark",
        "city",
        "district",
        "state",
        "pincode",
        "pinCode",
        "postalCode",
        "zipCode",
        "country",
    ];

    const parts = [];

    addressKeys.forEach((key) => {
        const value = address[key];

        if (
            typeof value === "string" &&
            value.trim() &&
            !parts.includes(value.trim())
        ) {
            parts.push(value.trim());
        } else if (typeof value === "number") {
            parts.push(String(value));
        } else if (value && typeof value === "object") {
            const nested = formatAddress(value);

            if (nested && !parts.includes(nested)) {
                parts.push(nested);
            }
        }
    });

    return parts.join(", ");
};

const getImageUrl = (value) => {
    if (typeof value === "string") return value;

    if (value && typeof value === "object") {
        return (
            value.url ||
            value.secure_url ||
            value.image ||
            ""
        );
    }

    return "";
};

const getToday = () => {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const formatPrice = (amount) => {
    const number = Number(amount);

    if (!Number.isFinite(number)) return "0";

    return new Intl.NumberFormat("en-IN", {
        maximumFractionDigits: 0,
    }).format(number);
};

const getRentalDays = (pickupDate, returnDate) => {
    if (!pickupDate || !returnDate) return 0;

    const start = new Date(`${pickupDate}T00:00:00`);
    const end = new Date(`${returnDate}T00:00:00`);

    const difference = end.getTime() - start.getTime();

    if (difference <= 0) return 0;

    return Math.ceil(
        difference / (1000 * 60 * 60 * 24)
    );
};

const formatDate = (date) => {
    if (!date) return "";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric",
        }
    );
};

const formatReviewDate = (date) => {
    if (!date) return "Recently";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Recently";
    }

    return parsedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
};

/* -----------------------------------------
   WISHLIST HELPERS
----------------------------------------- */

const getCarIdFromWishlistItem = (item) => {
    if (!item) return "";

    if (typeof item === "string") return item;

    if (typeof item !== "object") return "";

    const possibleCar =
        item.car ||
        item.carId ||
        item.carDetails ||
        item.vehicle;

    if (possibleCar && typeof possibleCar === "object") {
        return String(
            possibleCar._id ||
            possibleCar.id ||
            ""
        );
    }

    if (typeof possibleCar === "string") {
        return possibleCar;
    }

    return String(item._id || item.id || "");
};

const extractWishlistCars = (response) => {
    if (!response) return [];

    if (Array.isArray(response)) {
        return response;
    }

    if (typeof response !== "object") {
        return [];
    }

    const possibleLists = [
        response.wishlist,
        response.wishlists,
        response.cars,
        response.items,
        response.data,
        response.results,
    ];

    for (const list of possibleLists) {
        if (Array.isArray(list)) return list;

        if (list && typeof list === "object") {
            const nested = extractWishlistCars(list);

            if (nested.length) return nested;
        }
    }

    return [];
};

/* -----------------------------------------
   REUSABLE COMPONENTS
----------------------------------------- */

const DetailCard = ({ icon: Icon, label, value }) => (
    <div className="group flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200/70 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg hover:shadow-slate-200/50">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-700 transition group-hover:bg-orange-50 group-hover:text-orange-600">
            <Icon size={21} strokeWidth={1.8} />
        </div>

        <div className="min-w-0">
            <p className="text-xs font-medium text-slate-400">
                {label}
            </p>

            <p className="mt-1 truncate text-sm font-bold text-slate-800">
                {safeText(value)}
            </p>
        </div>
    </div>
);

const SectionTitle = ({ label, title, description }) => (
    <div className="mb-6">
        <div className="mb-2 flex items-center gap-2">
            <span className="h-1 w-7 rounded-full bg-orange-500" />

            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-orange-600">
                {label}
            </p>
        </div>

        <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            {title}
        </h2>

        {description && (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                {description}
            </p>
        )}
    </div>
);

/* -----------------------------------------
   REVIEW STAR COMPONENT
----------------------------------------- */

const ReviewStars = ({ rating, size = 17 }) => {
    const value = Math.min(
        5,
        Math.max(0, Number(rating) || 0)
    );

    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    size={size}
                    className={
                        star <= value
                            ? "fill-amber-400 text-amber-400"
                            : "fill-slate-100 text-slate-200"
                    }
                />
            ))}
        </div>
    );
};

/* -----------------------------------------
   MAIN COMPONENT
----------------------------------------- */

const CarDetails = () => {
    const { carId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { token } = useSelector((state) => state.user);

    const [car, setCar] = useState(null);
    const [vendor, setVendor] = useState(null);

    const [pageLoading, setPageLoading] = useState(true);
    const [pageError, setPageError] = useState("");

    const [isWishlisted, setIsWishlisted] = useState(false);
    const [wishlistLoading, setWishlistLoading] = useState(false);

    const [pickupDate, setPickupDate] = useState("");
    const [returnDate, setReturnDate] = useState("");
    const [pickupLocation, setPickupLocation] = useState("");
    const [mobileNumber, setMobileNumber] = useState("");
    const [specialRequest, setSpecialRequest] = useState("");

    const [bookingLoading, setBookingLoading] = useState(false);

    // Reviews & Ratings states
    const [reviews, setReviews] = useState([]);
    const [averageRating, setAverageRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);
    const [reviewsLoading, setReviewsLoading] = useState(true);
    const [reviewsError, setReviewsError] = useState("");
    const [reviewsPage, setReviewsPage] = useState(1);
    const [reviewsTotalPages, setReviewsTotalPages] = useState(1);

    /* -----------------------------------------
       FETCH CAR AND VENDOR
    ----------------------------------------- */

    useEffect(() => {
        let active = true;

        const fetchDetails = async () => {
            if (!carId) {
                setPageError("Car ID is missing.");
                setPageLoading(false);
                return;
            }

            setPageLoading(true);
            setPageError("");

            try {
                const [carResponse, vendorResponse] =
                    await Promise.all([
                        dispatch(viewCarDetails(carId)).unwrap(),
                        dispatch(viewCarVendorDetails(carId)).unwrap(),
                    ]);

                if (!active) return;

                if (
                    !carResponse?.car ||
                    typeof carResponse.car !== "object"
                ) {
                    throw new Error(
                        carResponse?.message ||
                        "Car details not found."
                    );
                }

                setCar(carResponse.car);
                setVendor(vendorResponse?.vendor || null);
            } catch (error) {
                if (!active) return;

                setPageError(
                    safeText(
                        error?.message,
                        "Unable to load car details."
                    )
                );
            } finally {
                if (active) {
                    setPageLoading(false);
                }
            }
        };

        fetchDetails();

        return () => {
            active = false;
        };
    }, [carId, dispatch]);

      useEffect(()=>{
            window.scrollTo(0,0);
    },[])

    /* -----------------------------------------
       FETCH CAR REVIEWS
    ----------------------------------------- */

    useEffect(() => {
        let active = true;

        const fetchReviews = async () => {
            if (!carId) {
                setReviewsLoading(false);
                return;
            }

            setReviewsLoading(true);
            setReviewsError("");

            try {
                const response = await dispatch(
                    viewCarReviews({
                        carId,
                        params: {
                            page: reviewsPage,
                            limit: 10,
                        },
                    })
                ).unwrap();

                if (!active) return;

                setReviews(
                    Array.isArray(response?.reviews)
                        ? response.reviews
                        : []
                );

                setAverageRating(
                    Number(response?.averageRating) || 0
                );

                setTotalReviews(
                    Number(response?.totalReviews) || 0
                );

                setReviewsTotalPages(
                    Math.max(
                        1,
                        Number(response?.totalPages) || 1
                    )
                );
            } catch (error) {
                if (!active) return;

                setReviewsError(
                    error?.message ||
                    "Unable to load reviews."
                );

                setReviews([]);
            } finally {
                if (active) {
                    setReviewsLoading(false);
                }
            }
        };

        fetchReviews();

        return () => {
            active = false;
        };
    }, [carId, reviewsPage, dispatch]);

    /* -----------------------------------------
       FETCH EXISTING WISHLIST
    ----------------------------------------- */

    useEffect(() => {
        let active = true;

        const fetchWishlistStatus = async () => {
            if (!token || !carId) {
                setIsWishlisted(false);
                return;
            }

            try {
                const response = await dispatch(
                    viewMyWishlist()
                ).unwrap();

                if (!active) return;

                const wishlistItems =
                    extractWishlistCars(response);

                const exists = wishlistItems.some((item) => {
                    return (
                        getCarIdFromWishlistItem(item) ===
                        String(carId)
                    );
                });

                setIsWishlisted(exists);
            } catch (error) {
                if (active) {
                    console.error(
                        "Wishlist fetch error:",
                        error
                    );
                }
            }
        };

        fetchWishlistStatus();

        return () => {
            active = false;
        };
    }, [token, carId, dispatch]);

    /* -----------------------------------------
       CAR INFORMATION
    ----------------------------------------- */

    const carName = [
        safeText(car?.brand, ""),
        safeText(car?.model, ""),
    ]
        .filter(Boolean)
        .join(" ") || "Rental Car";

    const imageUrl = getImageUrl(car?.image);

    const pricePerDay = Math.max(
        0,
        Number(car?.pricePerDay) || 0
    );

    const securityDeposit = Math.max(
        0,
        Number(car?.securityDeposit) || 0
    );

    const features = Array.isArray(car?.features)
        ? car.features
        : [];

    const rentalDays = useMemo(() => {
        return getRentalDays(pickupDate, returnDate);
    }, [pickupDate, returnDate]);

    const basePrice = rentalDays * pricePerDay;
    const totalPrice = basePrice + securityDeposit;

    const vendorName = safeText(
        vendor?.businessName || vendor?.name,
        "Rental Partner"
    );

    const vendorLogo = getImageUrl(vendor?.businessLogo);

    const vendorAddress = formatAddress(
        vendor?.address ||
        vendor?.location ||
        vendor?.businessAddress
    );

    /* -----------------------------------------
       WISHLIST TOGGLE
    ----------------------------------------- */

    const handleWishlist = async () => {
        if (!token) {
            toast.error(
                "Please login to save cars to your wishlist."
            );
            navigate("/login");
            return;
        }

        if (wishlistLoading) return;

        const previousStatus = isWishlisted;

        setWishlistLoading(true);
        setIsWishlisted(!previousStatus);

        try {
            if (previousStatus) {
                await dispatch(
                    removeFromWishlist(carId)
                ).unwrap();

                toast.success(
                    "Removed from your wishlist."
                );
            } else {
                await dispatch(
                    addToWishlist(carId)
                ).unwrap();

                toast.success(
                    "Added to your wishlist."
                );
            }
        } catch (error) {
            setIsWishlisted(previousStatus);

            toast.error(
                safeText(
                    error?.message,
                    "Wishlist update failed. Please try again."
                )
            );
        } finally {
            setWishlistLoading(false);
        }
    };

    /* -----------------------------------------
       DATE HANDLERS
    ----------------------------------------- */

    const handlePickupDate = (value) => {
        setPickupDate(value);

        if (returnDate && value >= returnDate) {
            setReturnDate("");
        }
    };

    const getMinimumReturnDate = () => {
        if (!pickupDate) return getToday();

        const date = new Date(
            `${pickupDate}T00:00:00`
        );

        date.setDate(date.getDate() + 1);

        const year = date.getFullYear();
        const month = String(
            date.getMonth() + 1
        ).padStart(2, "0");
        const day = String(
            date.getDate()
        ).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    /* -----------------------------------------
       BOOKING HANDLER
    ----------------------------------------- */

    const handleBooking = async (event) => {
        event.preventDefault();

        if (!token) {
            toast.error(
                "Please login before booking this car."
            );
            navigate("/login");
            return;
        }

        if (!pickupDate || !returnDate) {
            toast.error(
                "Please select pickup and return dates."
            );
            return;
        }

        if (pickupDate < getToday()) {
            toast.error(
                "Pickup date cannot be in the past."
            );
            return;
        }

        if (returnDate <= pickupDate) {
            toast.error(
                "Return date must be after pickup date."
            );
            return;
        }

        if (!pickupLocation.trim()) {
            toast.error(
                "Please enter your pickup location."
            );
            return;
        }

        if (!/^\d{10,15}$/.test(mobileNumber.trim())) {
            toast.error(
                "Please enter a valid mobile number."
            );
            return;
        }

        const bookingData = {
            carId,
            pickupDate,
            returnDate,
            pickupLocation: pickupLocation.trim(),
            mobileNumber: mobileNumber.trim(),
            specialRequest: specialRequest.trim(),
        };

        setBookingLoading(true);

        try {
            const response = await dispatch(
                createBooking(bookingData)
            ).unwrap();

            toast.success(
                safeText(
                    response?.message,
                    "Booking request created successfully."
                )
            );

            navigate("/my-bookings");
        } catch (error) {
            toast.error(
                safeText(
                    error?.message,
                    "Unable to create booking. Please try again."
                )
            );
        } finally {
            setBookingLoading(false);
        }
    };

    /* -----------------------------------------
       LOADING
    ----------------------------------------- */

    if (pageLoading) {
        return (
            <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#f6f7f9] px-5">
                <div className="relative flex h-20 w-20 items-center justify-center rounded-[28px] bg-orange-50 text-orange-600">
                    <CarFront size={34} />

                    <LoaderCircle
                        size={23}
                        className="absolute -right-2 -top-2 animate-spin"
                    />
                </div>

                <h2 className="mt-6 text-xl font-black text-slate-900">
                    Preparing your ride
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    Loading vehicle information...
                </p>
            </div>
        );
    }

    /* -----------------------------------------
       ERROR
    ----------------------------------------- */

    if (pageError || !car) {
        return (
            <div className="flex min-h-[75vh] items-center justify-center bg-[#f6f7f9] px-5">
                <div className="w-full max-w-md rounded-[28px] border border-slate-100 bg-white p-9 text-center shadow-xl shadow-slate-200/50">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                        <CarFront size={30} />
                    </div>

                    <h2 className="mt-5 text-2xl font-black text-slate-900">
                        Car not available
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        {pageError ||
                            "We couldn't find this vehicle."}
                    </p>

                    <Link
                        to="/cars"
                        className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-orange-600"
                    >
                        <ArrowLeft size={17} />
                        Explore cars
                    </Link>
                </div>
            </div>
        );
    }

    /* -----------------------------------------
       MAIN UI
    ----------------------------------------- */

    return (
        <div className="min-h-screen bg-[#f6f7f9] pb-16">

            {/* TOP BAR */}

            <div className="border-b border-slate-200/70 bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                    <Link
                        to="/cars"
                        className="group inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-slate-600 transition hover:text-orange-600"
                    >
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 transition group-hover:bg-orange-50">
                            <ArrowLeft size={17} />
                        </span>

                        Back to collection
                    </Link>

                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                        <ShieldCheck
                            size={16}
                            className="text-emerald-500"
                        />
                        Secure rental experience
                    </div>
                </div>
            </div>

            <main className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-9 lg:px-8">

                {/* BREADCRUMB */}

                <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                    <Link
                        to="/"
                        className="cursor-pointer hover:text-orange-600"
                    >
                        Home
                    </Link>

                    <span>/</span>

                    <Link
                        to="/cars"
                        className="cursor-pointer hover:text-orange-600"
                    >
                        Explore cars
                    </Link>

                    <span>/</span>

                    <span className="font-bold text-slate-700">
                        {carName}
                    </span>
                </div>

                {/* TITLE */}

                <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <div className="mb-3 flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-orange-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-orange-600">
                                {safeText(
                                    car?.category,
                                    "Premium vehicle"
                                )}
                            </span>

                            {car?.isAvailable !== false && (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-700">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                    Available
                                </span>
                            )}
                        </div>

                        <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                            {carName}
                        </h1>

                        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500">
                            {car?.year && (
                                <span className="flex items-center gap-2">
                                    <CalendarDays size={16} />
                                    {safeText(car.year)}
                                </span>
                            )}

                            {car?.location && (
                                <span className="flex items-center gap-2">
                                    <MapPin size={16} />
                                    {safeText(car.location)}
                                </span>
                            )}

                            {totalReviews > 0 && (
                                <span className="flex items-center gap-1.5 font-bold text-slate-700">
                                    <Star
                                        size={15}
                                        className="fill-amber-400 text-amber-400"
                                    />

                                    {averageRating.toFixed(1)}

                                    <span className="font-medium text-slate-400">
                                        ({totalReviews} reviews)
                                    </span>
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                Daily rental
                            </p>

                            <p className="mt-1 text-2xl font-black text-slate-950">
                                ₹{formatPrice(pricePerDay)}

                                <span className="ml-1 text-xs font-semibold text-slate-400">
                                    / day
                                </span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* HERO IMAGE */}

                <section className="relative overflow-hidden rounded-[30px] bg-[#101827] shadow-2xl shadow-slate-300/50">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(249,115,22,0.18),transparent_35%)]" />

                    <div className="relative grid min-h-[330px] grid-cols-1 items-center lg:min-h-[480px] lg:grid-cols-[0.85fr_1.15fr]">

                        {/* HERO TEXT */}

                        <div className="order-2 px-6 pb-8 pt-2 sm:px-10 lg:order-1 lg:px-12 lg:py-12">
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-300">
                                <Sparkles size={13} />
                                Your next journey starts here
                            </div>

                            <h2 className="max-w-lg text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-[46px]">
                                Make every

                                <span className="block text-orange-400">
                                    journey special.
                                </span>
                            </h2>

                            <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
                                Discover comfort, freedom and flexibility
                                with {carName}. Your next memorable drive
                                is just a booking away.
                            </p>

                            <div className="mt-7 flex flex-wrap items-center gap-3">
                                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-semibold text-slate-200">
                                    <ShieldCheck
                                        size={16}
                                        className="text-emerald-400"
                                    />
                                    Trusted partner
                                </div>

                                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-semibold text-slate-200">
                                    <CheckCircle2
                                        size={16}
                                        className="text-orange-400"
                                    />
                                    Easy booking
                                </div>
                            </div>
                        </div>

                        {/* HERO CAR IMAGE */}

                        <div className="relative order-1 flex h-[250px] items-center justify-center p-5 sm:h-[340px] lg:order-2 lg:h-full lg:p-8">
                            <div className="absolute right-5 top-5 z-20 sm:right-8 sm:top-8">
                                <button
                                    type="button"
                                    onClick={handleWishlist}
                                    disabled={wishlistLoading}
                                    aria-label={
                                        isWishlisted
                                            ? "Remove from wishlist"
                                            : "Add to wishlist"
                                    }
                                    aria-pressed={isWishlisted}
                                    className={`group flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl border backdrop-blur-xl transition duration-300 hover:scale-105 disabled:cursor-wait disabled:opacity-70 sm:h-14 sm:w-14 ${
                                        isWishlisted
                                            ? "border-rose-400/40 bg-rose-500 text-white shadow-lg shadow-rose-500/30"
                                            : "border-white/20 bg-white/10 text-white hover:border-rose-300 hover:bg-rose-500"
                                    }`}
                                >
                                    {wishlistLoading ? (
                                        <LoaderCircle
                                            size={22}
                                            className="animate-spin"
                                        />
                                    ) : (
                                        <Heart
                                            size={23}
                                            strokeWidth={2}
                                            className={
                                                isWishlisted
                                                    ? "fill-current"
                                                    : "transition group-hover:fill-current"
                                            }
                                        />
                                    )}
                                </button>
                            </div>

                            {imageUrl ? (
                                <img
                                    src={imageUrl}
                                    alt={carName}
                                    className="relative z-10 max-h-[360px] w-full object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.5)] transition duration-700 hover:scale-[1.04] lg:max-h-[430px]"
                                />
                            ) : (
                                <div className="relative z-10 flex h-56 w-full items-center justify-center text-white/30">
                                    <CarFront
                                        size={100}
                                        strokeWidth={1}
                                    />
                                </div>
                            )}

                            <div className="absolute bottom-8 left-1/2 h-10 w-3/4 -translate-x-1/2 rounded-[50%] bg-orange-400/10 blur-2xl" />
                        </div>
                    </div>

                    {/* HERO BOTTOM STRIP */}

                    <div className="relative grid grid-cols-2 border-t border-white/10 bg-white/[0.04] sm:grid-cols-4">
                        {[
                            {
                                icon: Users,
                                label: "Seating",
                                value: car?.seating_capacity
                                    ? `${safeText(car.seating_capacity)} Seats`
                                    : "Not specified",
                            },
                            {
                                icon: Fuel,
                                label: "Fuel",
                                value: safeText(car?.fuel_type),
                            },
                            {
                                icon: Settings2,
                                label: "Transmission",
                                value: safeText(car?.transmission),
                            },
                            {
                                icon: Gauge,
                                label: "Mileage",
                                value: safeText(car?.mileage),
                            },
                        ].map((item, index) => (
                            <div
                                key={item.label}
                                className={`flex items-center gap-3 px-5 py-4 sm:px-7 ${
                                    index < 3
                                        ? "border-b border-white/10 sm:border-b-0 sm:border-r"
                                        : "border-b border-white/10 sm:border-b-0"
                                } ${index === 2 ? "border-b-0" : ""}`}
                            >
                                <item.icon
                                    size={20}
                                    className="shrink-0 text-orange-400"
                                />

                                <div className="min-w-0">
                                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                                        {item.label}
                                    </p>

                                    <p className="mt-1 truncate text-xs font-bold text-white sm:text-sm">
                                        {item.value}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CONTENT GRID */}

                <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-start">

                    {/* LEFT SIDE */}

                    <div className="min-w-0">

                        {/* ABOUT */}

                        <section>
                            <SectionTitle
                                label="The experience"
                                title="More than just a car."
                                description="Everything you need to know about your selected rental vehicle."
                            />

                            <div className="rounded-[26px] border border-slate-200/70 bg-white p-6 shadow-sm sm:p-8">
                                <p className="text-sm leading-8 text-slate-600">
                                    {safeText(
                                        car?.description,
                                        `Explore ${carName} for your next journey. Check the vehicle specifications, features and booking information before confirming your rental.`
                                    )}
                                </p>

                                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div className="flex items-center gap-3 rounded-2xl bg-orange-50/70 p-4">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-orange-600 shadow-sm">
                                            <ShieldCheck size={20} />
                                        </div>

                                        <div>
                                            <p className="text-sm font-bold text-slate-800">
                                                Secure booking
                                            </p>

                                            <p className="mt-1 text-xs text-slate-500">
                                                Server-validated requests
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 rounded-2xl bg-emerald-50/70 p-4">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                                            <BadgeCheck size={20} />
                                        </div>

                                        <div>
                                            <p className="text-sm font-bold text-slate-800">
                                                Verified partner
                                            </p>

                                            <p className="mt-1 text-xs text-slate-500">
                                                Approved rental vendor
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* SPECIFICATIONS */}

                        <section className="mt-10">
                            <SectionTitle
                                label="Vehicle details"
                                title="Know your ride."
                                description="A closer look at the vehicle specifications."
                            />

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <DetailCard
                                    icon={CarFront}
                                    label="Brand"
                                    value={car?.brand}
                                />

                                <DetailCard
                                    icon={CarFront}
                                    label="Model"
                                    value={car?.model}
                                />

                                <DetailCard
                                    icon={CalendarDays}
                                    label="Manufacturing year"
                                    value={car?.year}
                                />

                                <DetailCard
                                    icon={Fuel}
                                    label="Fuel type"
                                    value={car?.fuel_type}
                                />

                                <DetailCard
                                    icon={Settings2}
                                    label="Transmission"
                                    value={car?.transmission}
                                />

                                <DetailCard
                                    icon={Users}
                                    label="Seating capacity"
                                    value={car?.seating_capacity}
                                />

                                <DetailCard
                                    icon={Gauge}
                                    label="Mileage"
                                    value={car?.mileage}
                                />

                                <DetailCard
                                    icon={Sparkles}
                                    label="Exterior color"
                                    value={car?.color}
                                />
                            </div>
                        </section>

                        {/* FEATURES */}

                        {features.length > 0 && (
                            <section className="mt-10">
                                <SectionTitle
                                    label="Comfort & convenience"
                                    title="Features you'll love."
                                    description="Available features listed for this vehicle."
                                />

                                <div className="rounded-[26px] border border-slate-200/70 bg-white p-6 shadow-sm sm:p-8">
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        {features.map((feature, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center gap-3"
                                            >
                                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                                    <Check size={17} />
                                                </span>

                                                <span className="text-sm font-semibold text-slate-700">
                                                    {safeText(
                                                        feature,
                                                        "Vehicle feature"
                                                    )}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>
                        )}

                        {/* LOCATION */}

                        {(car?.location || car?.addressLine1) && (
                            <section className="mt-10">
                                <SectionTitle
                                    label="Pickup area"
                                    title="Where your journey begins."
                                    description="Vehicle location information."
                                />

                                <div className="flex items-start gap-4 rounded-[26px] border border-slate-200/70 bg-white p-6 shadow-sm">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                                        <MapPin size={22} />
                                    </div>

                                    <div>
                                        <p className="font-bold text-slate-900">
                                            {safeText(car?.location)}
                                        </p>

                                        <p className="mt-1 text-sm leading-6 text-slate-500">
                                            {[
                                                car?.addressLine1,
                                                car?.addressLine2,
                                                car?.pincode,
                                            ]
                                                .map((item) =>
                                                    safeText(item, "")
                                                )
                                                .filter(Boolean)
                                                .join(", ") ||
                                                "Contact the rental partner for more details."}
                                        </p>
                                    </div>
                                </div>
                            </section>
                        )}

                        {/* VENDOR */}

                        <section className="mt-10">
                            <SectionTitle
                                label="Your rental partner"
                                title="Provided by a trusted vendor."
                                description="Information about the partner providing this vehicle."
                            />

                            <div className="overflow-hidden rounded-[26px] border border-slate-200/70 bg-white shadow-sm">
                                <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
                                    <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-orange-50 text-orange-600">
                                        {vendorLogo ? (
                                            <img
                                                src={vendorLogo}
                                                alt={vendorName}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <Building2 size={30} />
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                                            Rental company
                                        </p>

                                        <h3 className="mt-1 text-xl font-black text-slate-900">
                                            {vendorName}
                                        </h3>

                                        {vendor?.name &&
                                            vendor?.businessName && (
                                                <p className="mt-1 text-sm text-slate-500">
                                                    Contact person:{" "}
                                                    {safeText(vendor.name)}
                                                </p>
                                            )}
                                    </div>

                                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700">
                                        <CheckCircle2 size={15} />
                                        Approved
                                    </span>
                                </div>

                                {vendorAddress && (
                                    <div className="flex items-start gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-5 text-sm text-slate-600 sm:px-8">
                                        <MapPin
                                            size={18}
                                            className="mt-0.5 shrink-0 text-orange-500"
                                        />

                                        <span className="leading-6">
                                            {vendorAddress}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </section>

                        {/* CUSTOMER REVIEWS */}

                        <section className="mt-10">
                            <SectionTitle
                                label="Customer feedback"
                                title="Reviews & ratings."
                                description="See what customers think about this rental vehicle."
                            />

                            <div className="rounded-[26px] border border-slate-200/70 bg-white p-6 shadow-sm sm:p-8">

                                {/* RATING SUMMARY */}

                                <div className="mb-7 flex flex-col gap-5 border-b border-slate-100 pb-7 sm:flex-row sm:items-center">
                                    <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-2xl bg-orange-50">
                                        <p className="text-4xl font-black text-slate-950">
                                            {totalReviews > 0
                                                ? averageRating.toFixed(1)
                                                : "—"}
                                        </p>

                                        <ReviewStars
                                            rating={averageRating}
                                            size={14}
                                        />

                                        <p className="mt-1 text-[10px] font-bold text-slate-500">
                                            Out of 5
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-black text-slate-900">
                                            {totalReviews > 0
                                                ? "Customer ratings"
                                                : "No ratings yet"}
                                        </h3>

                                        <p className="mt-2 text-sm leading-6 text-slate-500">
                                            {totalReviews > 0
                                                ? `Based on ${totalReviews} customer ${totalReviews === 1 ? "review" : "reviews"} for this vehicle.`
                                                : "Be the first customer to share your experience after completing a booking."}
                                        </p>
                                    </div>
                                </div>

                                {/* REVIEWS LOADING */}

                                {reviewsLoading && (
                                    <div className="flex flex-col items-center justify-center py-12">
                                        <LoaderCircle
                                            size={30}
                                            className="animate-spin text-orange-500"
                                        />

                                        <p className="mt-3 text-sm font-medium text-slate-500">
                                            Loading customer reviews...
                                        </p>
                                    </div>
                                )}

                                {/* REVIEWS ERROR */}

                                {!reviewsLoading && reviewsError && (
                                    <div className="rounded-2xl border border-red-100 bg-red-50 p-5 text-center">
                                        <p className="text-sm font-semibold text-red-600">
                                            {reviewsError}
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setReviewsPage(1);
                                            }}
                                            className="mt-3 cursor-pointer text-xs font-bold text-red-700 underline"
                                        >
                                            Try again
                                        </button>
                                    </div>
                                )}

                                {/* EMPTY REVIEWS */}

                                {!reviewsLoading &&
                                    !reviewsError &&
                                    reviews.length === 0 && (
                                        <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-5 py-10 text-center">
                                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-amber-400 shadow-sm">
                                                <Star size={27} />
                                            </div>

                                            <h3 className="mt-4 text-base font-black text-slate-800">
                                                No reviews yet
                                            </h3>

                                            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                                                Customer reviews will appear
                                                here after a completed
                                                booking is reviewed.
                                            </p>
                                        </div>
                                    )}

                                {/* REVIEW LIST */}

                                {!reviewsLoading &&
                                    !reviewsError &&
                                    reviews.length > 0 && (
                                        <div className="space-y-5">
                                            {reviews.map((review, index) => (
                                                <div
                                                    key={
                                                        review._id ||
                                                        `${review.createdAt}-${index}`
                                                    }
                                                    className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5"
                                                >
                                                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-black uppercase text-orange-700">
                                                                {safeText(
                                                                    review.user?.name,
                                                                    "U"
                                                                )
                                                                    .charAt(0)
                                                                    .toUpperCase()}
                                                            </div>

                                                            <div>
                                                                <h4 className="text-sm font-black text-slate-900">
                                                                    {safeText(
                                                                        review.user?.name,
                                                                        "Customer"
                                                                    )}
                                                                </h4>

                                                                <p className="mt-1 text-xs text-slate-400">
                                                                    {formatReviewDate(
                                                                        review.createdAt
                                                                    )}
                                                                </p>
                                                            </div>
                                                        </div>

                                                        <div className="flex items-center gap-2">
                                                            <ReviewStars
                                                                rating={review.rating}
                                                                size={15}
                                                            />

                                                            <span className="text-xs font-black text-slate-700">
                                                                {Number(
                                                                    review.rating
                                                                ) || 0}/5
                                                            </span>
                                                        </div>
                                                    </div>

                                                    {review.comment && (
                                                        <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-600">
                                                            {review.comment}
                                                        </p>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                {/* REVIEWS PAGINATION */}

                                {!reviewsLoading &&
                                    !reviewsError &&
                                    reviewsTotalPages > 1 && (
                                        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
                                            <p className="text-xs font-medium text-slate-500">
                                                Page {reviewsPage} of{" "}
                                                {reviewsTotalPages}
                                            </p>

                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    disabled={reviewsPage <= 1}
                                                    onClick={() =>
                                                        setReviewsPage(
                                                            (page) =>
                                                                Math.max(
                                                                    1,
                                                                    page - 1
                                                                )
                                                        )
                                                    }
                                                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-orange-300 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
                                                    aria-label="Previous reviews page"
                                                >
                                                    <ArrowLeft size={17} />
                                                </button>

                                                <button
                                                    type="button"
                                                    disabled={
                                                        reviewsPage >=
                                                        reviewsTotalPages
                                                    }
                                                    onClick={() =>
                                                        setReviewsPage(
                                                            (page) =>
                                                                Math.min(
                                                                    reviewsTotalPages,
                                                                    page + 1
                                                                )
                                                        )
                                                    }
                                                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-orange-300 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
                                                    aria-label="Next reviews page"
                                                >
                                                    <ArrowRight size={17} />
                                                </button>
                                            </div>
                                        </div>
                                    )}
                            </div>
                        </section>
                    </div>

                    {/* RIGHT SIDE - BOOKING */}

                    <aside className="lg:sticky lg:top-6">
                        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
                            <div className="relative overflow-hidden bg-slate-950 p-6 text-white sm:p-7">
                                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange-500/20 blur-3xl" />

                                <div className="relative">
                                    <div className="flex items-center justify-between gap-3">
                                        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-orange-400">
                                            Reserve your ride
                                        </p>

                                        <Sparkles
                                            size={18}
                                            className="text-orange-400"
                                        />
                                    </div>

                                    <div className="mt-4 flex items-end gap-2">
                                        <span className="text-4xl font-black tracking-tight">
                                            ₹{formatPrice(pricePerDay)}
                                        </span>

                                        <span className="pb-1.5 text-sm text-slate-400">
                                            / day
                                        </span>
                                    </div>

                                    <p className="mt-2 text-xs leading-5 text-slate-400">
                                        Choose your dates and send a
                                        booking request.
                                    </p>
                                </div>
                            </div>

                            <form
                                onSubmit={handleBooking}
                                className="space-y-5 p-5 sm:p-6"
                            >
                                <div>
                                    <label
                                        htmlFor="pickupDate"
                                        className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700"
                                    >
                                        <CalendarDays
                                            size={15}
                                            className="text-orange-500"
                                        />
                                        Pickup date
                                    </label>

                                    <input
                                        id="pickupDate"
                                        type="date"
                                        min={getToday()}
                                        value={pickupDate}
                                        onChange={(event) =>
                                            handlePickupDate(
                                                event.target.value
                                            )
                                        }
                                        required
                                        className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-semibold text-slate-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="returnDate"
                                        className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700"
                                    >
                                        <CalendarDays
                                            size={15}
                                            className="text-orange-500"
                                        />
                                        Return date
                                    </label>

                                    <input
                                        id="returnDate"
                                        type="date"
                                        min={getMinimumReturnDate()}
                                        value={returnDate}
                                        onChange={(event) =>
                                            setReturnDate(
                                                event.target.value
                                            )
                                        }
                                        required
                                        className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-semibold text-slate-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="pickupLocation"
                                        className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700"
                                    >
                                        <MapPin
                                            size={15}
                                            className="text-orange-500"
                                        />
                                        Pickup location
                                    </label>

                                    <input
                                        id="pickupLocation"
                                        type="text"
                                        value={pickupLocation}
                                        onChange={(event) =>
                                            setPickupLocation(
                                                event.target.value
                                            )
                                        }
                                        placeholder="Enter pickup location"
                                        maxLength={200}
                                        required
                                        className="w-full cursor-text rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="mobileNumber"
                                        className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-700"
                                    >
                                        <Phone
                                            size={15}
                                            className="text-orange-500"
                                        />
                                        Mobile number
                                    </label>

                                    <input
                                        id="mobileNumber"
                                        type="tel"
                                        inputMode="numeric"
                                        value={mobileNumber}
                                        onChange={(event) =>
                                            setMobileNumber(
                                                event.target.value
                                                    .replace(/\D/g, "")
                                                    .slice(0, 15)
                                            )
                                        }
                                        placeholder="Enter mobile number"
                                        required
                                        className="w-full cursor-text rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="specialRequest"
                                        className="mb-2 block text-xs font-bold text-slate-700"
                                    >
                                        Special request

                                        <span className="ml-1 font-medium text-slate-400">
                                            (Optional)
                                        </span>
                                    </label>

                                    <textarea
                                        id="specialRequest"
                                        rows={3}
                                        maxLength={500}
                                        value={specialRequest}
                                        onChange={(event) =>
                                            setSpecialRequest(
                                                event.target.value
                                            )
                                        }
                                        placeholder="Any additional information..."
                                        className="w-full cursor-text resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                                    />
                                </div>

                                {/* PRICE BREAKDOWN */}

                                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                                    <div className="mb-4 flex items-center justify-between">
                                        <h3 className="text-sm font-black text-slate-900">
                                            Price breakdown
                                        </h3>

                                        <Wallet
                                            size={19}
                                            className="text-orange-500"
                                        />
                                    </div>

                                    {rentalDays > 0 ? (
                                        <div className="mb-4 rounded-xl border border-slate-100 bg-white p-3">
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                                Rental duration
                                            </p>

                                            <p className="mt-1 text-sm font-bold text-slate-800">
                                                {formatDate(pickupDate)} –{" "}
                                                {formatDate(returnDate)}
                                            </p>

                                            <p className="mt-1 text-xs font-bold text-orange-600">
                                                {rentalDays}{" "}
                                                {rentalDays === 1
                                                    ? "day"
                                                    : "days"}
                                            </p>
                                        </div>
                                    ) : (
                                        <p className="mb-4 text-xs leading-5 text-slate-500">
                                            Select pickup and return dates
                                            to calculate the rental cost.
                                        </p>
                                    )}

                                    <div className="space-y-3 text-sm">
                                        <div className="flex items-center justify-between gap-3 text-slate-500">
                                            <span>
                                                Rental ({rentalDays} × ₹
                                                {formatPrice(pricePerDay)})
                                            </span>

                                            <span className="font-bold text-slate-800">
                                                ₹{formatPrice(basePrice)}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between gap-3 text-slate-500">
                                            <span>
                                                Security deposit
                                            </span>

                                            <span className="font-bold text-slate-800">
                                                ₹{formatPrice(securityDeposit)}
                                            </span>
                                        </div>

                                        <div className="border-t border-dashed border-slate-300 pt-3">
                                            <div className="flex items-center justify-between gap-3">
                                                <span className="font-black text-slate-900">
                                                    Estimated total
                                                </span>

                                                <span className="text-xl font-black text-orange-600">
                                                    ₹{formatPrice(totalPrice)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={
                                        bookingLoading ||
                                        car?.isAvailable === false
                                    }
                                    className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-4 text-sm font-black text-white shadow-lg shadow-orange-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-orange-500/30 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                                >
                                    {bookingLoading ? (
                                        <>
                                            <LoaderCircle
                                                size={18}
                                                className="animate-spin"
                                            />
                                            Processing...
                                        </>
                                    ) : (
                                        <>
                                            Request Booking

                                            <ArrowRight
                                                size={18}
                                                className="transition group-hover:translate-x-1"
                                            />
                                        </>
                                    )}
                                </button>

                                {!token && (
                                    <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-400">
                                        <LockKeyhole size={13} />
                                        Login required to book this car
                                    </p>
                                )}

                                <p className="text-center text-[11px] leading-5 text-slate-400">
                                    Final availability and price are
                                    validated by the server.
                                </p>
                            </form>
                        </div>

                        {/* BOOKING PROTECTION */}

                        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
                            <ShieldCheck
                                size={21}
                                className="mt-0.5 shrink-0 text-emerald-600"
                            />

                            <div>
                                <p className="text-xs font-black text-emerald-800">
                                    Your booking is protected
                                </p>

                                <p className="mt-1 text-xs leading-5 text-emerald-700/80">
                                    Booking information is validated
                                    before it is saved.
                                </p>
                            </div>
                        </div>

                        {/* WISHLIST BUTTON */}

                        <button
                            type="button"
                            onClick={handleWishlist}
                            disabled={wishlistLoading}
                            className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-bold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:cursor-wait disabled:opacity-60"
                        >
                            {wishlistLoading ? (
                                <LoaderCircle
                                    size={17}
                                    className="animate-spin"
                                />
                            ) : (
                                <Heart
                                    size={17}
                                    className={
                                        isWishlisted
                                            ? "fill-rose-500 text-rose-500"
                                            : ""
                                    }
                                />
                            )}

                            {isWishlisted
                                ? "Saved in your wishlist"
                                : "Save this car for later"}
                        </button>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default CarDetails;
