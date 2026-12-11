
import React, { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
    Heart,
    Trash2,
    CarFront,
    MapPin,
    Fuel,
    Settings2,
    Users,
    ArrowLeft,
    ArrowRight,
    LoaderCircle,
    HeartOff,
    CalendarDays,
    Building2,
} from "lucide-react";
import toast from "react-hot-toast";
import { removeFromWishlist, viewMyWishlist } from "../Redux/Api/userApi";


const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
        maximumFractionDigits: 0,
    }).format(Number(price) || 0);
};

const getImageUrl = (image) => {
    if (typeof image === "string") return image;

    if (image && typeof image === "object") {
        return (
            image.url ||
            image.secure_url ||
            image.image ||
            ""
        );
    }

    return "";
};

const getCarId = (item) => {
    if (!item) return "";

    const car = item.car || item.carId;

    if (car && typeof car === "object") {
        return String(car._id || car.id || "");
    }

    if (typeof car === "string") {
        return car;
    }

    return "";
};

const Mywishlist = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [removingId, setRemovingId] = useState("");
    const [error, setError] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalWishlist, setTotalWishlist] = useState(0);

    const limit = 10;

    // Fetch Wishlist
    const fetchWishlist = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const response = await dispatch(
                viewMyWishlist({
                    page: currentPage,
                    limit,
                })
            ).unwrap();

            setWishlist(
                Array.isArray(response?.wishlist)
                    ? response.wishlist
                    : []
            );

            setTotalWishlist(
                Number(response?.totalWishlist) || 0
            );

            setTotalPages(
                Math.max(
                    1,
                    Number(response?.totalPages) || 1
                )
            );
        } catch (err) {
            console.error("Wishlist Error:", err);

            setError(
                err?.message ||
                "Unable to load your wishlist."
            );

            setWishlist([]);
        } finally {
            setLoading(false);
        }
    }, [dispatch, currentPage]);

    useEffect(() => {
        fetchWishlist();
    }, [fetchWishlist]);

    useEffect(()=>{
        window.scrollTo(0,0);
    },[])

    // Remove Car From Wishlist
    const handleRemove = async (carId) => {
        if (!carId || removingId) return;

        setRemovingId(carId);

        try {
            await dispatch(
                removeFromWishlist(carId)
            ).unwrap();

            toast.success(
                "Car removed from your wishlist."
            );

            // Last item on current page?
            if (wishlist.length === 1 && currentPage > 1) {
                setCurrentPage((page) => page - 1);
            } else {
                await fetchWishlist();
            }
        } catch (err) {
            console.error("Remove Wishlist Error:", err);

            toast.error(
                err?.message ||
                "Unable to remove car from wishlist."
            );
        } finally {
            setRemovingId("");
        }
    };

    // Open Car Details
    const handleViewDetails = (carId) => {
        if (!carId) return;
        navigate(`/cars/${carId}`);
    };

    return (
        <div className="min-h-screen bg-[#f6f7f9] px-4 py-8 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-7xl">

                {/* HEADER */}

                <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                    <div>
                        <div className="mb-3 flex items-center gap-2">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                                <Heart
                                    size={19}
                                    className="fill-current"
                                />
                            </span>

                            <span className="text-xs font-black uppercase tracking-[0.2em] text-rose-600">
                                Your Collection
                            </span>
                        </div>

                        <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                            My Wishlist
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            All your favourite cars, saved in one place.
                        </p>
                    </div>

                    <div className="flex w-fit items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
                            <Heart size={22} />
                        </div>

                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                Saved cars
                            </p>

                            <p className="text-xl font-black text-slate-900">
                                {totalWishlist}
                            </p>
                        </div>
                    </div>
                </div>

                {/* LOADING */}

                {loading && (
                    <div className="flex min-h-[350px] flex-col items-center justify-center rounded-[28px] border border-slate-200 bg-white">
                        <LoaderCircle
                            size={38}
                            className="animate-spin text-orange-500"
                        />

                        <p className="mt-4 text-sm font-semibold text-slate-600">
                            Loading your wishlist...
                        </p>
                    </div>
                )}

                {/* ERROR */}

                {!loading && error && (
                    <div className="rounded-[28px] border border-red-100 bg-white px-6 py-12 text-center shadow-sm">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                            <HeartOff size={27} />
                        </div>

                        <h2 className="mt-5 text-xl font-black text-slate-900">
                            Something went wrong
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            {error}
                        </p>

                        <button
                            type="button"
                            onClick={fetchWishlist}
                            className="mt-6 cursor-pointer rounded-xl bg-slate-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* EMPTY WISHLIST */}

                {!loading &&
                    !error &&
                    wishlist.length === 0 && (
                        <div className="rounded-[28px] border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[26px] bg-rose-50 text-rose-400">
                                <HeartOff size={36} />
                            </div>

                            <h2 className="mt-6 text-2xl font-black text-slate-900">
                                Your wishlist is empty
                            </h2>

                            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
                                You haven't saved any cars yet.
                                Explore our collection and add your
                                favourite vehicles here.
                            </p>

                            <button
                                type="button"
                                onClick={() => navigate("/cars")}
                                className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-orange-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600"
                            >
                                <CarFront size={18} />
                                Explore Cars
                            </button>
                        </div>
                    )}

                {/* WISHLIST GRID */}

                {!loading &&
                    !error &&
                    wishlist.length > 0 && (
                        <>
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <h2 className="text-lg font-black text-slate-900">
                                        Your saved vehicles
                                    </h2>

                                    <p className="mt-1 text-xs text-slate-500">
                                        {totalWishlist} saved{" "}
                                        {totalWishlist === 1
                                            ? "vehicle"
                                            : "vehicles"}
                                    </p>
                                </div>

                                <div className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-500 shadow-sm">
                                    Page {currentPage} / {totalPages}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">

                                {wishlist.map((item) => {
                                    const car = item.car;

                                    if (!car || typeof car !== "object") {
                                        return null;
                                    }

                                    const carId = getCarId(item);
                                    const image = getImageUrl(car.image);

                                    const carName = [
                                        car.brand,
                                        car.model,
                                    ]
                                        .filter(Boolean)
                                        .join(" ") || "Rental Car";

                                    const vendor =
                                        car.owner || {};

                                    const vendorName =
                                        vendor.businessName ||
                                        vendor.name ||
                                        "Rental Partner";

                                    return (
                                        <div
                                            key={item._id || carId}
                                            className="group overflow-hidden rounded-[25px] border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60"
                                        >
                                            {/* IMAGE */}

                                            <div className="relative flex h-56 items-center justify-center overflow-hidden bg-slate-100">

                                                {image ? (
                                                    <img
                                                        src={image}
                                                        alt={carName}
                                                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center text-slate-300">
                                                        <CarFront size={75} />
                                                    </div>
                                                )}

                                                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-orange-600 shadow-sm">
                                                    {car.category || "Vehicle"}
                                                </span>

                                                {/* REMOVE BUTTON */}

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleRemove(carId)
                                                    }
                                                    disabled={
                                                        removingId === carId
                                                    }
                                                    aria-label="Remove from wishlist"
                                                    className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-white text-rose-500 shadow-lg transition hover:scale-105 hover:bg-rose-500 hover:text-white disabled:cursor-wait disabled:opacity-60"
                                                >
                                                    {removingId === carId ? (
                                                        <LoaderCircle
                                                            size={18}
                                                            className="animate-spin"
                                                        />
                                                    ) : (
                                                        <Trash2 size={18} />
                                                    )}
                                                </button>

                                                {car.year && (
                                                    <span className="absolute bottom-4 left-4 rounded-lg bg-slate-950/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
                                                        {car.year}
                                                    </span>
                                                )}
                                            </div>

                                            {/* CARD CONTENT */}

                                            <div className="p-5">

                                                <div className="flex items-start justify-between gap-3">
                                                    <div className="min-w-0">
                                                        <h3 className="truncate text-lg font-black text-slate-900">
                                                            {carName}
                                                        </h3>

                                                        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                                                            <MapPin
                                                                size={13}
                                                                className="shrink-0"
                                                            />

                                                            <span className="truncate">
                                                                {car.location ||
                                                                    "Location not specified"}
                                                            </span>
                                                        </p>
                                                    </div>

                                                    <div className="shrink-0 text-right">
                                                        <p className="text-xl font-black text-orange-600">
                                                            ₹{formatPrice(
                                                                car.pricePerDay
                                                            )}
                                                        </p>

                                                        <p className="text-[10px] font-semibold text-slate-400">
                                                            Per day
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* SPECIFICATIONS */}

                                                <div className="mt-5 grid grid-cols-3 gap-2 border-y border-slate-100 py-4">

                                                    <div className="flex flex-col items-center gap-1.5 text-center">
                                                        <Fuel
                                                            size={17}
                                                            className="text-orange-500"
                                                        />

                                                        <span className="text-[10px] font-bold text-slate-600">
                                                            {car.fuel ||
                                                                car.fuelType ||
                                                                car.fuel_type ||
                                                                "N/A"}
                                                        </span>
                                                    </div>

                                                    <div className="flex flex-col items-center gap-1.5 text-center">
                                                        <Settings2
                                                            size={17}
                                                            className="text-orange-500"
                                                        />

                                                        <span className="text-[10px] font-bold text-slate-600">
                                                            {car.transmission ||
                                                                "N/A"}
                                                        </span>
                                                    </div>

                                                    <div className="flex flex-col items-center gap-1.5 text-center">
                                                        <Users
                                                            size={17}
                                                            className="text-orange-500"
                                                        />

                                                        <span className="text-[10px] font-bold text-slate-600">
                                                            {car.seating ||
                                                                car.seating_capacity ||
                                                                "N/A"}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* VENDOR */}

                                                <div className="mt-4 flex items-center gap-2">
                                                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                                                        <Building2 size={15} />
                                                    </span>

                                                    <div className="min-w-0">
                                                        <p className="text-[10px] font-semibold text-slate-400">
                                                            Rental partner
                                                        </p>

                                                        <p className="truncate text-xs font-bold text-slate-700">
                                                            {vendorName}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* BUTTONS */}

                                                <div className="mt-5 grid grid-cols-[1fr_auto] gap-3">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleViewDetails(
                                                                carId
                                                            )
                                                        }
                                                        className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-xs font-bold text-white transition hover:bg-orange-600"
                                                    >
                                                        View Details
                                                        <ArrowRight
                                                            size={15}
                                                        />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleRemove(
                                                                carId
                                                            )
                                                        }
                                                        disabled={
                                                            removingId === carId
                                                        }
                                                        className="flex cursor-pointer items-center justify-center rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-rose-500 transition hover:bg-rose-500 hover:text-white disabled:cursor-wait disabled:opacity-60"
                                                        aria-label="Remove car"
                                                    >
                                                        {removingId === carId ? (
                                                            <LoaderCircle
                                                                size={17}
                                                                className="animate-spin"
                                                            />
                                                        ) : (
                                                            <Trash2 size={17} />
                                                        )}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* PAGINATION */}

                            {totalPages > 1 && (
                                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

                                    <p className="text-xs font-medium text-slate-500">
                                        Showing page{" "}
                                        <span className="font-black text-slate-900">
                                            {currentPage}
                                        </span>{" "}
                                        of{" "}
                                        <span className="font-black text-slate-900">
                                            {totalPages}
                                        </span>
                                    </p>

                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            disabled={currentPage <= 1}
                                            onClick={() =>
                                                setCurrentPage((page) =>
                                                    Math.max(1, page - 1)
                                                )
                                            }
                                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-orange-300 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            <ArrowLeft size={17} />
                                        </button>

                                        <span className="flex h-10 min-w-10 items-center justify-center rounded-xl bg-orange-500 px-3 text-sm font-black text-white">
                                            {currentPage}
                                        </span>

                                        <button
                                            type="button"
                                            disabled={
                                                currentPage >= totalPages
                                            }
                                            onClick={() =>
                                                setCurrentPage((page) =>
                                                    Math.min(
                                                        totalPages,
                                                        page + 1
                                                    )
                                                )
                                            }
                                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-orange-300 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            <ArrowRight size={17} />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
            </div>
        </div>
    );
};

export default Mywishlist;
