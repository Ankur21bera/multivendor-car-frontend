
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import {
    Star,
    Search,
    MessageSquare,
    CarFront,
    CalendarDays,
    ArrowRight,
    RefreshCw,
    MessageCircle,
    Award,
    TrendingUp,
    Filter
} from "lucide-react";

import { viewMyReviews } from "../Redux/Api/userApi";

const Myreviews = () => {

    const dispatch = useDispatch();

    const [search, setSearch] = useState("");
    const [ratingFilter, setRatingFilter] = useState("all");

    // Redux State
    const reviewResponse = useSelector(
        (state) => state.user.responses.viewMyReviews
    );

    const loading = useSelector(
        (state) => state.user.loading.viewMyReviews
    );

    const error = useSelector(
        (state) => state.user.errors.viewMyReviews
    );

    // Fetch My Reviews
    useEffect(() => {
        dispatch(viewMyReviews());
    }, [dispatch]);

    useEffect(()=>{
      window.scrollTo(0,0);
    },[])

    // Handle API response
    const reviews = useMemo(() => {
        if (Array.isArray(reviewResponse)) {
            return reviewResponse;
        }

        return (
            reviewResponse?.reviews ||
            reviewResponse?.data?.reviews ||
            reviewResponse?.data ||
            []
        );
    }, [reviewResponse]);

    // Review statistics
    const totalReviews = reviews.length;

    const averageRating = totalReviews
        ? (
            reviews.reduce(
                (total, review) => total + Number(review.rating || 0),
                0
            ) / totalReviews
        ).toFixed(1)
        : "0.0";

    const fiveStarReviews = reviews.filter(
        (review) => Number(review.rating) === 5
    ).length;

    // Search and rating filter
    const filteredReviews = useMemo(() => {
        return reviews.filter((review) => {

            const carName = [
                review.car?.brand,
                review.car?.model
            ].filter(Boolean).join(" ");

            const comment = review.comment || "";

            const matchesSearch =
                carName.toLowerCase().includes(search.toLowerCase()) ||
                comment.toLowerCase().includes(search.toLowerCase());

            const matchesRating =
                ratingFilter === "all" ||
                Number(review.rating) === Number(ratingFilter);

            return matchesSearch && matchesRating;
        });
    }, [reviews, search, ratingFilter]);

    // Refresh reviews
    const handleRefresh = () => {
        dispatch(viewMyReviews())
            .unwrap()
            .then(() => toast.success("Reviews refreshed!"))
            .catch(() => toast.error("Unable to refresh reviews."));
    };

    // Date formatting
    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date unavailable";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    // Star Rating
    const RatingStars = ({ rating = 0 }) => (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    size={16}
                    fill={
                        star <= Number(rating)
                            ? "currentColor"
                            : "none"
                    }
                    className={
                        star <= Number(rating)
                            ? "text-amber-400"
                            : "text-gray-300"
                    }
                />
            ))}
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50">

            {/* Page Header */}
            <section className="relative overflow-hidden bg-slate-950">

                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950" />

                <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">

                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

                        <div>
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
                                <MessageSquare size={16} />
                                Customer Feedback
                            </div>

                            <h1 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                                My Reviews
                            </h1>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                                All your shared experiences and ratings
                                in one place. Your feedback helps us
                                improve the DriveNow experience.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={handleRefresh}
                            disabled={loading}
                            className="inline-flex cursor-pointer items-center justify-center gap-2 self-start rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60 sm:self-auto"
                        >
                            <RefreshCw
                                size={17}
                                className={loading ? "animate-spin" : ""}
                            />
                            Refresh Reviews
                        </button>

                    </div>

                </div>
            </section>

            <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                {/* Statistics */}
                <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-gray-500">
                                    Total Reviews
                                </p>

                                <h2 className="mt-2 text-3xl font-extrabold text-gray-900">
                                    {totalReviews}
                                </h2>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                <MessageSquare size={24} />
                            </div>
                        </div>

                        <p className="mt-4 text-xs text-gray-400">
                            Reviews you have submitted
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-gray-500">
                                    Average Rating
                                </p>

                                <div className="mt-2 flex items-center gap-2">
                                    <h2 className="text-3xl font-extrabold text-gray-900">
                                        {averageRating}
                                    </h2>

                                    <Star
                                        size={23}
                                        fill="currentColor"
                                        className="text-amber-400"
                                    />
                                </div>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                                <TrendingUp size={24} />
                            </div>
                        </div>

                        <p className="mt-4 text-xs text-gray-400">
                            Your average star rating
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold text-gray-500">
                                    5 Star Reviews
                                </p>

                                <h2 className="mt-2 text-3xl font-extrabold text-gray-900">
                                    {fiveStarReviews}
                                </h2>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                                <Award size={24} />
                            </div>
                        </div>

                        <p className="mt-4 text-xs text-gray-400">
                            Your highest rated experiences
                        </p>
                    </div>

                </div>

                {/* Reviews Section */}
                <section className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

                    {/* Section Heading */}
                    <div className="border-b border-gray-100 p-5 sm:p-7">

                        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

                            <div>
                                <h2 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
                                    Your Feedback History
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    View and manage your review history.
                                </p>
                            </div>

                            {/* Filters */}
                            <div className="flex flex-col gap-3 sm:flex-row">

                                <div className="relative">
                                    <Search
                                        size={18}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Search reviews..."
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 sm:w-56"
                                    />
                                </div>

                                <div className="relative">
                                    <Filter
                                        size={16}
                                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <select
                                        value={ratingFilter}
                                        onChange={(e) => setRatingFilter(e.target.value)}
                                        className="w-full cursor-pointer appearance-none rounded-xl border border-gray-200 bg-gray-50 py-3 pl-9 pr-8 text-sm font-medium text-gray-700 outline-none transition focus:border-blue-500 sm:w-40"
                                    >
                                        <option value="all">
                                            All Ratings
                                        </option>

                                        <option value="5">
                                            5 Stars
                                        </option>

                                        <option value="4">
                                            4 Stars
                                        </option>

                                        <option value="3">
                                            3 Stars
                                        </option>

                                        <option value="2">
                                            2 Stars
                                        </option>

                                        <option value="1">
                                            1 Star
                                        </option>
                                    </select>
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Loading */}
                    {loading && reviews.length === 0 && (
                        <div className="space-y-5 p-6">
                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className="animate-pulse rounded-2xl border border-gray-100 p-5"
                                >
                                    <div className="flex gap-4">
                                        <div className="h-20 w-24 rounded-xl bg-gray-200" />

                                        <div className="flex-1 space-y-3">
                                            <div className="h-4 w-40 rounded bg-gray-200" />
                                            <div className="h-3 w-24 rounded bg-gray-200" />
                                            <div className="h-3 w-full rounded bg-gray-200" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Error */}
                    {!loading && error && reviews.length === 0 && (
                        <div className="px-6 py-16 text-center">

                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500">
                                <MessageCircle size={28} />
                            </div>

                            <h3 className="mt-5 text-lg font-bold text-gray-900">
                                Unable to Load Reviews
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                {typeof error === "string"
                                    ? error
                                    : "Something went wrong while loading your reviews."}
                            </p>

                            <button
                                type="button"
                                onClick={handleRefresh}
                                className="mt-6 cursor-pointer rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                            >
                                Try Again
                            </button>

                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && !error && reviews.length === 0 && (
                        <div className="px-6 py-20 text-center">

                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                <MessageSquare size={34} />
                            </div>

                            <h3 className="mt-6 text-xl font-extrabold text-gray-900">
                                No Reviews Yet
                            </h3>

                            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
                                You haven't shared any feedback yet.
                                Complete a car booking and share your
                                experience with other customers.
                            </p>

                            <Link
                                to="/my-bookings"
                                className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-700"
                            >
                                View My Bookings
                                <ArrowRight size={17} />
                            </Link>

                        </div>
                    )}

                    {/* Review List */}
                    {!loading && filteredReviews.length > 0 && (

                        <div className="divide-y divide-gray-100">

                            {filteredReviews.map((review, index) => {

                                const carName = [
                                    review.car?.brand,
                                    review.car?.model
                                ].filter(Boolean).join(" ") || "Car Details";

                                const carImage =
                                    review.car?.image ||
                                    review.car?.images?.[0] ||
                                    null;

                                return (
                                    <article
                                        key={review._id || index}
                                        className="p-5 transition hover:bg-slate-50/70 sm:p-7"
                                    >

                                        <div className="flex flex-col gap-5 sm:flex-row">

                                            {/* Car Image */}
                                            <div className="h-36 w-full shrink-0 overflow-hidden rounded-2xl bg-gray-100 sm:h-28 sm:w-36">

                                                {carImage ? (
                                                    <img
                                                        src={carImage}
                                                        alt={carName}
                                                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center text-blue-500">
                                                        <CarFront size={40} />
                                                    </div>
                                                )}

                                            </div>

                                            {/* Review Details */}
                                            <div className="min-w-0 flex-1">

                                                <div className="flex flex-col justify-between gap-3 sm:flex-row">

                                                    <div>
                                                        <h3 className="text-lg font-extrabold text-gray-900">
                                                            {carName}
                                                        </h3>

                                                        <div className="mt-2 flex flex-wrap items-center gap-3">

                                                            <RatingStars
                                                                rating={review.rating}
                                                            />

                                                            <span className="text-sm font-bold text-gray-700">
                                                                {review.rating || 0}.0 / 5
                                                            </span>

                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-2 self-start rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-500">
                                                        <CalendarDays size={14} />
                                                        {formatDate(review.createdAt)}
                                                    </div>

                                                </div>

                                                <div className="mt-4 rounded-xl bg-slate-50 p-4">
                                                    <p className="text-sm leading-7 text-gray-600">
                                                        {review.comment || "No written comment was provided."}
                                                    </p>
                                                </div>

                                                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-gray-400">
                                                    <MessageSquare size={14} />
                                                    Your submitted review
                                                </div>

                                            </div>

                                        </div>

                                    </article>
                                );
                            })}

                        </div>

                    )}

                    {/* No Search Results */}
                    {!loading &&
                        reviews.length > 0 &&
                        filteredReviews.length === 0 && (

                            <div className="px-6 py-16 text-center">

                                <Search
                                    size={32}
                                    className="mx-auto text-gray-300"
                                />

                                <h3 className="mt-4 text-lg font-bold text-gray-900">
                                    No Matching Reviews
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Try changing your search or rating filter.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearch("");
                                        setRatingFilter("all");
                                    }}
                                    className="mt-5 cursor-pointer text-sm font-bold text-blue-600 hover:text-blue-700"
                                >
                                    Clear Filters
                                </button>

                            </div>
                        )}

                    {/* Footer */}
                    {reviews.length > 0 && (
                        <div className="flex flex-col justify-between gap-2 border-t border-gray-100 bg-gray-50 px-5 py-4 text-xs font-medium text-gray-500 sm:flex-row sm:items-center sm:px-7">
                            <p>
                                Showing {filteredReviews.length} of {totalReviews} reviews
                            </p>

                            <p>
                                Thank you for choosing DriveNow!
                            </p>
                        </div>
                    )}

                </section>

            </main>

        </div>
    );
};

export default Myreviews;
