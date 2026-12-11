
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
    Search,
    SlidersHorizontal,
    X,
    MapPin,
    Users,
    Fuel,
    Settings2,
    ArrowUpDown,
    CarFront,
    ChevronLeft,
    ChevronRight,
    RotateCcw,
    CalendarDays,
    Star,
    ArrowRight,
    CheckCircle2,
    ShieldCheck,
    Gauge,
    Sparkles,
} from "lucide-react";

import {
    viewAllCars,
    searchCars,
    filterCars,
} from "../Redux/Api/userApi";

const CATEGORIES = [
    "ALL",
    "SUV",
    "SEDAN",
    "HATCHBACK",
    "LUXURY",
    "SPORTS",
    "CONVERTIBLE",
    "ELECTRIC",
    "VAN",
];

const FUEL_TYPES = ["Petrol", "Diesel", "Electric", "Hybrid", "CNG"];

const TRANSMISSIONS = [
    "Manual",
    "Automatic",
    "Semi-Automatic",
];

const LIMIT = 9;

const getCarsFromResponse = (response) => {
    if (Array.isArray(response)) return response;

    return (
        response?.cars ||
        response?.data?.cars ||
        response?.data?.data?.cars ||
        []
    );
};

const getCategoryFromSearch = (value) => {
    const normalized = String(value || "").trim().toUpperCase();

    return CATEGORIES.includes(normalized) && normalized !== "ALL"
        ? normalized
        : "";
};

const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

const Cars = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchInput, setSearchInput] = useState(
        searchParams.get("search") || ""
    );

    const [category, setCategory] = useState(
        searchParams.get("category") || ""
    );

    const [fuelType, setFuelType] = useState(
        searchParams.get("fuel_type") || ""
    );

    const [transmission, setTransmission] = useState(
        searchParams.get("transmission") || ""
    );

    const [minPrice, setMinPrice] = useState(
        searchParams.get("minPrice") || ""
    );

    const [maxPrice, setMaxPrice] = useState(
        searchParams.get("maxPrice") || ""
    );

    const [minSeats, setMinSeats] = useState(
        searchParams.get("minSeats") || ""
    );

    const [sortBy, setSortBy] = useState(
        searchParams.get("sort") || "latest"
    );

    const [showFilters, setShowFilters] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);

    // Sync URL parameters with filter controls
    useEffect(() => {
        setSearchInput(searchParams.get("search") || "");
        setCategory(searchParams.get("category") || "");
        setFuelType(searchParams.get("fuel_type") || "");
        setTransmission(searchParams.get("transmission") || "");
        setMinPrice(searchParams.get("minPrice") || "");
        setMaxPrice(searchParams.get("maxPrice") || "");
        setMinSeats(searchParams.get("minSeats") || "");
        setSortBy(searchParams.get("sort") || "latest");
        setCurrentPage(1);
    }, [searchParams]);

      useEffect(()=>{
            window.scrollTo(0,0);
        },[])

    // Fetch cars
    useEffect(() => {
        let isMounted = true;

        const fetchCars = async () => {
            setLoading(true);
            setError("");

            try {
                const keyword = searchParams.get("search") || "";
                const selectedCategory =
                    searchParams.get("category") || "";

                const exactSearchCategory =
                    getCategoryFromSearch(keyword);

                const categoryToFetch =
                    selectedCategory || exactSearchCategory;

                const params = {
                    page: 1,
                    limit: 50,
                };

                let response;

                if (categoryToFetch) {
                    response = await dispatch(
                        filterCars({
                            ...params,
                            category: categoryToFetch,
                        })
                    ).unwrap();
                } else if (keyword.trim()) {
                    response = await dispatch(
                        searchCars({
                            ...params,
                            q: keyword.trim(),
                        })
                    ).unwrap();
                } else {
                    response = await dispatch(
                        viewAllCars(params)
                    ).unwrap();
                }

                if (isMounted) {
                    setCars(getCarsFromResponse(response));
                }
            } catch (err) {
                console.error("Cars fetching error:", err);

                if (isMounted) {
                    setCars([]);
                    setError(
                        err?.message ||
                        err?.data?.message ||
                        "Unable to load cars. Please try again."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchCars();

        return () => {
            isMounted = false;
        };
    }, [dispatch, searchParams]);

    // Apply schema-based filters and sorting
    const filteredCars = useMemo(() => {
        let result = [...cars];

        const keyword = (
            searchParams.get("search") || ""
        ).trim().toLowerCase();

        const selectedCategory = (
            searchParams.get("category") || ""
        ).toUpperCase();

        const exactSearchCategory = getCategoryFromSearch(
            searchParams.get("search") || ""
        );

        const finalCategory =
            selectedCategory || exactSearchCategory;

        const selectedFuel = searchParams.get("fuel_type") || "";
        const selectedTransmission =
            searchParams.get("transmission") || "";

        const min = Number(searchParams.get("minPrice") || 0);
        const max = Number(searchParams.get("maxPrice") || 0);
        const seats = Number(searchParams.get("minSeats") || 0);

        if (finalCategory) {
            result = result.filter(
                (car) =>
                    String(car.category || "").toUpperCase() ===
                    finalCategory
            );
        }

        if (keyword && !exactSearchCategory) {
            result = result.filter((car) => {
                const fields = [
                    car.brand,
                    car.model,
                    car.location,
                    car.addressLine1,
                    car.addressLine2,
                    car.description,
                ];

                return fields.some((field) =>
                    String(field || "").toLowerCase().includes(keyword)
                );
            });
        }

        if (selectedFuel) {
            result = result.filter(
                (car) =>
                    String(car.fuel_type || "").toLowerCase() ===
                    selectedFuel.toLowerCase()
            );
        }

        if (selectedTransmission) {
            result = result.filter(
                (car) =>
                    String(car.transmission || "").toLowerCase() ===
                    selectedTransmission.toLowerCase()
            );
        }

        if (min > 0) {
            result = result.filter(
                (car) => Number(car.pricePerDay || 0) >= min
            );
        }

        if (max > 0) {
            result = result.filter(
                (car) => Number(car.pricePerDay || 0) <= max
            );
        }

        if (seats > 0) {
            result = result.filter(
                (car) =>
                    Number(car.seating_capacity || 0) >= seats
            );
        }

        const sort = searchParams.get("sort") || "latest";

        switch (sort) {
            case "price-low":
                result.sort(
                    (a, b) =>
                        Number(a.pricePerDay || 0) -
                        Number(b.pricePerDay || 0)
                );
                break;

            case "price-high":
                result.sort(
                    (a, b) =>
                        Number(b.pricePerDay || 0) -
                        Number(a.pricePerDay || 0)
                );
                break;

            case "rating":
                result.sort(
                    (a, b) =>
                        Number(b.rating || 0) -
                        Number(a.rating || 0)
                );
                break;

            case "year":
                result.sort(
                    (a, b) =>
                        Number(b.year || 0) -
                        Number(a.year || 0)
                );
                break;

            default:
                result.sort(
                    (a, b) =>
                        new Date(b.createdAt || 0) -
                        new Date(a.createdAt || 0)
                );
        }

        return result;
    }, [cars, searchParams]);

    const totalPages = Math.ceil(filteredCars.length / LIMIT);

    const paginatedCars = filteredCars.slice(
        (currentPage - 1) * LIMIT,
        currentPage * LIMIT
    );

    const updateURL = (values = {}) => {
        const params = new URLSearchParams(searchParams);

        Object.entries(values).forEach(([key, value]) => {
            if (
                value === "" ||
                value === null ||
                value === undefined
            ) {
                params.delete(key);
            } else {
                params.set(key, String(value));
            }
        });

        setSearchParams(params);
        setCurrentPage(1);
    };

    const handleSearch = (e) => {
        e.preventDefault();

        const keyword = searchInput.trim();
        const exactCategory = getCategoryFromSearch(keyword);

        updateURL({
            search: keyword,
            category: exactCategory || category,
        });
    };

    const handleCategory = (value) => {
        const selected = value === "ALL" ? "" : value;

        setCategory(selected);
        updateURL({ category: selected });
    };

    const applyFilters = () => {
        updateURL({
            category,
            fuel_type: fuelType,
            transmission,
            minPrice,
            maxPrice,
            minSeats,
            sort: sortBy === "latest" ? "" : sortBy,
        });

        setShowFilters(false);
    };

    const clearFilters = () => {
        setSearchInput("");
        setCategory("");
        setFuelType("");
        setTransmission("");
        setMinPrice("");
        setMaxPrice("");
        setMinSeats("");
        setSortBy("latest");
        setSearchParams({});
        setCurrentPage(1);
        setShowFilters(false);
    };

    const activeCategory =
        searchParams.get("category") ||
        getCategoryFromSearch(searchParams.get("search") || "");

    const activeFilterCount = [
        searchParams.get("category"),
        searchParams.get("fuel_type"),
        searchParams.get("transmission"),
        searchParams.get("minPrice"),
        searchParams.get("maxPrice"),
        searchParams.get("minSeats"),
    ].filter(Boolean).length;

    const openCarDetails = (carId) => {
        navigate(`/cars/${carId}`);
    };

    useEffect(()=>{
        window.scrollTo(0,0);
    },[])
    return (
        <div className="min-h-screen bg-[#f5f7fb] text-slate-900">

            {/* HERO */}
            <section className="relative overflow-hidden bg-[#0b1730]">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute -right-20 -top-36 h-[440px] w-[440px] rounded-full border-[70px] border-blue-400/20" />
                    <div className="absolute -bottom-64 left-1/3 h-[500px] w-[500px] rounded-full border-[80px] border-indigo-400/20" />
                </div>

                <div className="relative mx-auto max-w-[1400px] px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pb-24 lg:pt-24">
                    <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">

                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold tracking-[0.15em] text-blue-200">
                                <Sparkles size={14} />
                                YOUR JOURNEY STARTS HERE
                            </div>

                            <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[62px]">
                                Find your perfect
                                <span className="mt-2 block text-blue-400">
                                    ride, your way.
                                </span>
                            </h1>

                            <p className="mt-6 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
                                Discover premium cars, compare your options
                                and book the right ride for every journey.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-6">
                                <div className="flex items-center gap-2 text-sm text-slate-200">
                                    <ShieldCheck size={18} className="text-blue-400" />
                                    Trusted vehicles
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-200">
                                    <CheckCircle2 size={18} className="text-blue-400" />
                                    Easy booking
                                </div>
                            </div>
                        </div>

                        <div className="mx-auto w-full max-w-xl lg:ml-auto lg:mr-0">
                            <div className="rounded-[28px] border border-white/10 bg-white/10 p-3 shadow-2xl backdrop-blur-xl sm:p-5">
                                <div className="px-2 pb-4 pt-2">
                                    <p className="text-lg font-bold text-white">
                                        What are you looking for?
                                    </p>
                                    <p className="mt-1 text-sm text-slate-300">
                                        Search by car, category or location.
                                    </p>
                                </div>

                                <form onSubmit={handleSearch} className="space-y-3">
                                    <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4">
                                        <Search size={20} className="shrink-0 text-blue-600" />
                                        <input
                                            type="text"
                                            value={searchInput}
                                            onChange={(e) =>
                                                setSearchInput(e.target.value)
                                            }
                                            placeholder="SUV, Sedan, Maruti Suzuki..."
                                            className="min-w-0 flex-1 bg-transparent text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400"
                                        />
                                        {searchInput && (
                                            <button
                                                type="button"
                                                onClick={() => setSearchInput("")}
                                                className="text-slate-400 hover:text-slate-700 cursor-pointer"
                                            >
                                                <X size={17} />
                                            </button>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        className="flex w-full items-center justify-center gap-2 cursor-pointer rounded-2xl bg-blue-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-500"
                                    >
                                        <Search size={18} />
                                        Find My Car
                                        <ArrowRight size={17} />
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* MAIN */}
            <main className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">

                {/* CATEGORY NAVIGATION */}
                <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <div>
                            <h2 className="text-base font-extrabold text-slate-900">
                                Browse by category
                            </h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Choose the car that suits your journey.
                            </p>
                        </div>

                        <CarFront size={23} className="text-blue-600" />
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-1">
                        {CATEGORIES.map((item) => {
                            const selected =
                                item === "ALL"
                                    ? !activeCategory
                                    : activeCategory === item;

                            return (
                                <button
                                    key={item}
                                    onClick={() => handleCategory(item)}
                                    className={`shrink-0 rounded-xl px-5 py-3 text-xs font-bold transition cursor-pointer ${
                                        selected
                                            ? "bg-[#0b1730] text-white shadow-md"
                                            : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                                    }`}
                                >
                                    {item === "ALL" ? "All Cars" : item}
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* PAGE HEADING */}
                <div className="mb-7 mt-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-600">
                            Explore our collection
                        </p>

                        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                            Find your next car
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Compare vehicles and choose your perfect ride.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm cursor-pointer font-bold text-slate-700 shadow-sm transition hover:border-blue-300"
                        >
                            <SlidersHorizontal size={17} />
                            Filters
                            {activeFilterCount > 0 && (
                                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] text-white">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>

                        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 shadow-sm">
                            <ArrowUpDown size={16} className="text-slate-400" />
                            <select
                                value={sortBy}
                                onChange={(e) => {
                                    setSortBy(e.target.value);
                                    updateURL({
                                        sort:
                                            e.target.value === "latest"
                                                ? ""
                                                : e.target.value,
                                    });
                                }}
                                className="max-w-[170px] bg-transparent py-3 text-sm font-semibold text-slate-700 outline-none cursor-pointer"
                            >
                                <option value="latest">Latest First</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="rating">Top Rated</option>
                                <option value="year">Newest Model</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* CONTENT GRID */}
                <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[270px_minmax(0,1fr)] xl:gap-8">

                    {/* FILTER SIDEBAR */}
                    <aside
                        className={`${
                            showFilters ? "block" : "hidden"
                        } h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-6 lg:block`}
                    >
                        <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                            <div>
                                <h3 className="text-lg font-extrabold text-slate-900">
                                    Refine search
                                </h3>
                                <p className="mt-1 text-xs text-slate-500">
                                    Customize your preferences.
                                </p>
                            </div>

                            <button
                                onClick={clearFilters}
                                title="Reset filters"
                                className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500 cursor-pointer"
                            >
                                <RotateCcw size={17} />
                            </button>
                        </div>

                        <div className="space-y-6 pt-5">

                            <div>
                                <label className="mb-2.5 block text-sm font-bold text-slate-800">
                                    Fuel type
                                </label>
                                <select
                                    value={fuelType}
                                    onChange={(e) => setFuelType(e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm cursor-pointer text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white"
                                >
                                    <option value="">All fuel types</option>
                                    {FUEL_TYPES.map((item) => (
                                        <option key={item} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-2.5 block text-sm font-bold text-slate-800">
                                    Transmission
                                </label>
                                <select
                                    value={transmission}
                                    onChange={(e) =>
                                        setTransmission(e.target.value)
                                    }
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 cursor-pointer py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white"
                                >
                                    <option value="">All transmissions</option>
                                    {TRANSMISSIONS.map((item) => (
                                        <option key={item} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-2.5 block text-sm font-bold text-slate-800">
                                    Price per day
                                </label>

                                <div className="grid grid-cols-2 gap-2">
                                    <input
                                        type="number"
                                        min="0"
                                        value={minPrice}
                                        onChange={(e) =>
                                            setMinPrice(e.target.value)
                                        }
                                        placeholder="Min ₹"
                                        className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-500 focus:bg-white"
                                    />

                                    <input
                                        type="number"
                                        min="0"
                                        value={maxPrice}
                                        onChange={(e) =>
                                            setMaxPrice(e.target.value)
                                        }
                                        placeholder="Max ₹"
                                        className="w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-500 focus:bg-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2.5 block text-sm font-bold text-slate-800">
                                    Seating capacity
                                </label>
                                <select
                                    value={minSeats}
                                    onChange={(e) => setMinSeats(e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 cursor-pointer bg-slate-50 px-3.5 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:bg-white"
                                >
                                    <option value="">Any seating</option>
                                    <option value="2">2+ Seats</option>
                                    <option value="4">4+ Seats</option>
                                    <option value="5">5+ Seats</option>
                                    <option value="7">7+ Seats</option>
                                </select>
                            </div>

                            <button
                                onClick={applyFilters}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3.5 cursor-pointer text-sm font-bold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700"
                            >
                                Apply Filters
                                <ArrowRight size={17} />
                            </button>

                            <button
                                onClick={clearFilters}
                                className="w-full py-1 text-center text-xs font-semibold text-slate-400 cursor-pointer transition hover:text-red-500"
                            >
                                Clear all filters
                            </button>
                        </div>
                    </aside>

                    {/* RESULTS */}
                    <section className="min-w-0">

                        {/* RESULTS TOOLBAR */}
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
                            <div>
                                <p className="text-sm font-bold text-slate-900">
                                    {filteredCars.length} vehicles found
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    Choose from our available collection.
                                </p>
                            </div>

                            {searchParams.toString() && (
                                <button
                                    onClick={clearFilters}
                                    className="flex items-center gap-1.5 rounded-lg px-3 py-2 cursor-pointer text-xs font-bold text-red-500 transition hover:bg-red-50"
                                >
                                    <X size={14} />
                                    Clear search
                                </button>
                            )}
                        </div>

                        {/* LOADING */}
                        {loading ? (
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                                {[1, 2, 3, 4, 5, 6].map((item) => (
                                    <div
                                        key={item}
                                        className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                                    >
                                        <div className="h-56 animate-pulse bg-slate-200" />
                                        <div className="space-y-4 p-5">
                                            <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
                                            <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
                                            <div className="h-10 animate-pulse rounded bg-slate-200" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : error ? (
                            <div className="rounded-2xl border border-red-100 bg-white px-6 py-16 text-center shadow-sm">
                                <CarFront size={38} className="mx-auto text-red-400" />
                                <h3 className="mt-4 text-lg font-bold text-slate-900">
                                    Something went wrong
                                </h3>
                                <p className="mt-2 text-sm text-slate-500">
                                    {error}
                                </p>
                                <button
                                    onClick={() => window.location.reload()}
                                    className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
                                >
                                    Try again
                                </button>
                            </div>
                        ) : paginatedCars.length === 0 ? (
                            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center shadow-sm">
                                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-600">
                                    <CarFront size={38} />
                                </div>

                                <h3 className="mt-6 text-xl font-extrabold text-slate-900">
                                    No cars found
                                </h3>

                                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                                    We couldn't find a vehicle matching your
                                    current search. Try another category or
                                    clear your filters.
                                </p>

                                <button
                                    onClick={clearFilters}
                                    className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                                >
                                    <RotateCcw size={16} />
                                    View all cars
                                </button>
                            </div>
                        ) : (
                            <>
                                {/* CAR GRID */}
                                <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-3">

                                    {paginatedCars.map((car) => (
                                        <article
                                            key={car._id}
                                            className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/70"
                                        >
                                            {/* IMAGE */}
                                            <div className="relative h-56 shrink-0 overflow-hidden bg-slate-100">
                                                <img
                                                    src={car.image}
                                                    alt={`${car.brand || ""} ${car.model || "Car"}`}
                                                    loading="lazy"
                                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                                    onError={(e) => {
                                                        e.currentTarget.onerror = null;
                                                        e.currentTarget.src =
                                                            "https://placehold.co/800x500?text=Car+Image";
                                                    }}
                                                />

                                                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />

                                                <span className="absolute left-4 top-4 rounded-lg bg-white px-3 py-2 text-[10px] font-extrabold tracking-wider text-blue-700 shadow-sm">
                                                    {car.category || "CAR"}
                                                </span>

                                                {car.isFeatured && (
                                                    <span className="absolute right-4 top-4 flex items-center gap-1 rounded-lg bg-amber-400 px-3 py-2 text-[10px] font-extrabold text-slate-900 shadow-sm">
                                                        <Star size={12} fill="currentColor" />
                                                        FEATURED
                                                    </span>
                                                )}

                                                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-xs font-semibold text-white">
                                                    <MapPin size={14} />
                                                    {car.location || "Location unavailable"}
                                                </div>
                                            </div>

                                            {/* CARD BODY */}
                                            <div className="flex flex-1 flex-col p-5">

                                                {/* Title */}
                                                <div className="min-h-[58px]">
                                                    <h3 className="line-clamp-1 text-lg font-extrabold text-slate-900">
                                                        {car.brand} {car.model}
                                                    </h3>

                                                    <div className="mt-2 flex items-center gap-2">
                                                        <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                                                            <Star size={13} fill="currentColor" />
                                                            {Number(car.rating || 0).toFixed(1)}
                                                        </span>

                                                        <span className="text-xs text-slate-400">
                                                            ({car.totalReviews || 0} reviews)
                                                        </span>

                                                        <span className="ml-auto text-xs font-semibold text-slate-500">
                                                            {car.year || "—"} Model
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Specifications */}
                                                <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-4">
                                                    <div className="flex min-w-0 items-center gap-2.5">
                                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
                                                            <Users size={15} />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-[10px] text-slate-400">
                                                                Seats
                                                            </p>
                                                            <p className="truncate text-xs font-bold text-slate-700">
                                                                {car.seating_capacity || "N/A"} Seats
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex min-w-0 items-center gap-2.5">
                                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
                                                            <Fuel size={15} />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-[10px] text-slate-400">
                                                                Fuel
                                                            </p>
                                                            <p className="truncate text-xs font-bold text-slate-700">
                                                                {car.fuel_type || "N/A"}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex min-w-0 items-center gap-2.5">
                                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
                                                            <Settings2 size={15} />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-[10px] text-slate-400">
                                                                Gear
                                                            </p>
                                                            <p className="truncate text-xs font-bold text-slate-700">
                                                                {car.transmission || "N/A"}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex min-w-0 items-center gap-2.5">
                                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
                                                            <Gauge size={15} />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-[10px] text-slate-400">
                                                                Mileage
                                                            </p>
                                                            <p className="truncate text-xs font-bold text-slate-700">
                                                                {car.mileage || "N/A"}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="mt-auto flex items-end justify-between gap-3 border-t border-slate-100 pt-5">
                                                    <div className="min-w-0">
                                                        <p className="text-[11px] font-medium text-slate-400">
                                                            Price per day
                                                        </p>
                                                        <p className="mt-1 whitespace-nowrap text-2xl font-extrabold tracking-tight text-slate-900">
                                                            ₹{formatPrice(car.pricePerDay)}
                                                        </p>
                                                    </div>
                                                    <button
                                                        onClick={() =>
                                                            openCarDetails(car._id)
                                                        }
                                                        className="inline-flex shrink-0 items-center justify-center cursor-pointer gap-2 rounded-xl bg-[#0b1730] px-4 py-3 text-xs font-bold text-white transition hover:bg-blue-600"
                                                    >
                                                        View Details
                                                        <ArrowRight size={15} />
                                                    </button>
                                                </div>
                                            </div>
                                        </article>
                                    ))}
                                </div>

                                {totalPages > 1 && (
                                    <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
                                        <p className="text-xs font-medium text-slate-500">
                                            Page{" "}
                                            <span className="font-extrabold text-slate-900">
                                                {currentPage}
                                            </span>{" "}
                                            of{" "}
                                            <span className="font-extrabold text-slate-900">
                                                {totalPages}
                                            </span>
                                        </p>

                                        <div className="flex items-center gap-2">
                                            <button
                                                disabled={currentPage === 1}
                                                onClick={() => {
                                                    setCurrentPage((prev) => prev - 1);
                                                    window.scrollTo({
                                                        top: 0,
                                                        behavior: "smooth",
                                                    });
                                                }}
                                                className="flex h-10 w-10 items-center justify-center rounded-xl cursor-pointer border border-slate-200 text-slate-600 transition hover:border-blue-300 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30"
                                            >
                                                <ChevronLeft size={18} />
                                            </button>
                                            {Array.from(
                                                { length: totalPages },
                                                (_, index) => index + 1
                                            ).map((page) => (
                                                <button
                                                    key={page}
                                                    onClick={() => {
                                                        setCurrentPage(page);
                                                        window.scrollTo({
                                                            top: 0,
                                                            behavior: "smooth",
                                                        });
                                                    }}
                                                    className={`h-10 min-w-10 rounded-xl px-3 text-xs font-extrabold cursor-pointer transition ${
                                                        currentPage === page
                                                            ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                                                            : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
                                                    }`}
                                                >
                                                    {page}
                                                </button>
                                            ))}

                                            <button
                                                disabled={currentPage === totalPages}
                                                onClick={() => {
                                                    setCurrentPage((prev) => prev + 1);
                                                    window.scrollTo({
                                                        top: 0,
                                                        behavior: "smooth",
                                                    });
                                                }}
                                                className="flex h-10 w-10 items-center justify-center cursor-pointer rounded-xl border border-slate-200 text-slate-600 transition hover:border-blue-300 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30"
                                            >
                                                <ChevronRight size={18} />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </section>
                </div>
            </main>
        </div>
    );
};
export default Cars;
