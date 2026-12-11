import React, { useEffect, useState } from "react";
import {
    Link,
    NavLink,
    useNavigate
} from "react-router-dom";

import {
    Menu,
    X,
    CarFront,
    Heart,
    CalendarDays,
    UserRound,
    LogOut,
    ChevronDown,
    LayoutDashboard,
    Settings,
    ArrowRight
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import { logout } from "../../Redux/Slice/Userslice";
import { getUserProfile } from "../../Redux/Api/userApi";

const Navbar = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [mobileMenu, setMobileMenu] = useState(false);
    const [profileMenu, setProfileMenu] = useState(false);
    const [imageError, setImageError] = useState(false);

    // Redux State
    const token = useSelector((state) => state.user.token);

    const user = useSelector(
        (state) => state.user.profile || state.user.user
    );

    const profileLoading = useSelector(
        (state) => state.user.loading.getProfile
    );

    // Profile image
    const userImage =
        user?.image ||
        user?.profileImage ||
        user?.avatar ||
        null;

    const userName = user?.name || "My Account";

    // Fetch profile after page reload
    useEffect(() => {
        if (token && !user) {
            dispatch(getUserProfile());
        }
    }, [dispatch, token, user]);

    useEffect(()=>{
        window.scrollTo(0,0);
    },[])

    // Reset image error when image changes
    useEffect(() => {
        setImageError(false);
    }, [userImage]);

    // Close menus
    const closeMenus = () => {
        setMobileMenu(false);
        setProfileMenu(false);
    };

    // Logout
    const handleLogout = () => {
        dispatch(logout());

        closeMenus();

        toast.success("Logged out successfully!");

        navigate("/login");
    };

    // Navigation styles
    const navLinkClass = ({ isActive }) =>
        `cursor-pointer text-sm font-semibold transition-colors duration-200 ${
            isActive
                ? "text-blue-600"
                : "text-gray-600 hover:text-blue-600"
        }`;

    // Profile avatar
    const ProfileAvatar = ({ size = "h-9 w-9" }) => {
        if (userImage && !imageError) {
            return (
                <img
                    src={userImage}
                    alt="Profile"
                    onError={() => setImageError(true)}
                    className={`${size} rounded-full border border-gray-200 object-cover`}
                />
            );
        }

        return (
            <div className={`${size} flex items-center justify-center rounded-full bg-blue-100 text-blue-600`}>
                <UserRound size={20} />
            </div>
        );
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-xl">

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                <div className="flex h-[76px] items-center justify-between">

                    {/* Logo */}
                    <Link
                        to="/"
                        onClick={closeMenus}
                        className="flex cursor-pointer items-center gap-2.5"
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200">
                            <CarFront size={26} strokeWidth={2.2} />
                        </div>

                        <div className="leading-tight">
                            <h1 className="text-xl font-extrabold tracking-tight text-gray-900">
                                Drive<span className="text-blue-600">Now</span>
                            </h1>

                            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[2px] text-gray-400">
                                Premium Car Rental
                            </p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-8 lg:flex">

                        <NavLink
                            to="/"
                            end
                            className={navLinkClass}
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/cars"
                            className={navLinkClass}
                        >
                            Explore Cars
                        </NavLink>

                        <NavLink
                            to="/about"
                            className={navLinkClass}
                        >
                            About Us
                        </NavLink>

                        <NavLink
                            to="/contact"
                            className={navLinkClass}
                        >
                            Contact
                        </NavLink>

                    </nav>

                    {/* Desktop Authentication */}
                    <div className="hidden items-center gap-3 lg:flex">

                        {!token ? (

                            <>
                                <Link
                                    to="/login"
                                    className="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 hover:text-blue-600"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
                                >
                                    Get Started
                                    <ArrowRight size={16} />
                                </Link>
                            </>

                        ) : (

                            <>
                                {/* Wishlist */}
                                <Link
                                    to="/wishlist"
                                    title="Wishlist"
                                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
                                >
                                    <Heart size={21} />
                                </Link>

                                {/* My Bookings */}
                                <Link
                                    to="/my-bookings"
                                    title="My Bookings"
                                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
                                >
                                    <CalendarDays size={21} />
                                </Link>

                                {/* Profile Dropdown */}
                                <div className="relative ml-2">

                                    <button
                                        type="button"
                                        onClick={() => setProfileMenu(!profileMenu)}
                                        className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-gray-100 px-2.5 py-2 transition hover:border-blue-200 hover:bg-blue-50"
                                    >
                                        <ProfileAvatar />

                                        <div className="max-w-[110px] text-left">
                                            <p className="truncate text-xs font-bold text-gray-800">
                                                {userName}
                                            </p>

                                            <p className="text-[10px] text-gray-400">
                                                My Account
                                            </p>
                                        </div>

                                        <ChevronDown
                                            size={15}
                                            className={`text-gray-400 transition ${
                                                profileMenu ? "rotate-180" : ""
                                            }`}
                                        />
                                    </button>

                                    {/* Dropdown Menu */}
                                    {profileMenu && (
                                        <div className="absolute right-0 top-14 w-64 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl shadow-gray-200/70">

                                            <div className="border-b border-gray-100 bg-gray-50 px-4 py-4">
                                                <p className="truncate text-sm font-bold text-gray-900">
                                                    {userName}
                                                </p>

                                                <p className="mt-1 truncate text-xs text-gray-500">
                                                    {user?.email || ""}
                                                </p>
                                            </div>

                                            <div className="p-2">

                                                <Link
                                                    to="/profile"
                                                    onClick={closeMenus}
                                                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
                                                >
                                                    <UserRound size={18} />
                                                    My Profile
                                                </Link>

                                                <Link
                                                    to="/my-bookings"
                                                    onClick={closeMenus}
                                                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
                                                >
                                                    <CalendarDays size={18} />
                                                    My Bookings
                                                </Link>

                                                <Link
                                                    to="/my-reviews"
                                                    onClick={closeMenus}
                                                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
                                                >
                                                    <Settings size={18} />
                                                    My Reviews
                                                </Link>

                                                <Link
                                                    to="/my-payments"
                                                    onClick={closeMenus}
                                                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
                                                >
                                                    <LayoutDashboard size={18} />
                                                    My Payments
                                                </Link>

                                            </div>

                                            <div className="border-t border-gray-100 p-2">

                                                <button
                                                    type="button"
                                                    onClick={handleLogout}
                                                    className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-50"
                                                >
                                                    <LogOut size={18} />
                                                    Logout
                                                </button>

                                            </div>

                                        </div>
                                    )}

                                </div>
                            </>

                        )}

                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setMobileMenu(!mobileMenu)}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-gray-100 text-gray-700 transition hover:bg-blue-50 hover:text-blue-600 lg:hidden"
                        aria-label="Toggle navigation menu"
                    >
                        {mobileMenu ? (
                            <X size={23} />
                        ) : (
                            <Menu size={23} />
                        )}
                    </button>

                </div>

            </div>

            {/* Mobile Navigation */}
            {mobileMenu && (

                <div className="border-t border-gray-100 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">

                    <nav className="flex flex-col gap-1">

                        <NavLink
                            to="/"
                            end
                            onClick={closeMenus}
                            className={({ isActive }) =>
                                `cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold ${
                                    isActive
                                        ? "bg-blue-50 text-blue-600"
                                        : "text-gray-700 hover:bg-gray-50"
                                }`
                            }
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/cars"
                            onClick={closeMenus}
                            className={({ isActive }) =>
                                `cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold ${
                                    isActive
                                        ? "bg-blue-50 text-blue-600"
                                        : "text-gray-700 hover:bg-gray-50"
                                }`
                            }
                        >
                            Explore Cars
                        </NavLink>

                        <NavLink
                            to="/about"
                            onClick={closeMenus}
                            className={({ isActive }) =>
                                `cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold ${
                                    isActive
                                        ? "bg-blue-50 text-blue-600"
                                        : "text-gray-700 hover:bg-gray-50"
                                }`
                            }
                        >
                            About Us
                        </NavLink>

                        <NavLink
                            to="/contact"
                            onClick={closeMenus}
                            className={({ isActive }) =>
                                `cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold ${
                                    isActive
                                        ? "bg-blue-50 text-blue-600"
                                        : "text-gray-700 hover:bg-gray-50"
                                }`
                            }
                        >
                            Contact
                        </NavLink>

                    </nav>

                    {!token ? (

                        <div className="mt-4 grid grid-cols-2 gap-3">

                            <Link
                                to="/login"
                                onClick={closeMenus}
                                className="cursor-pointer rounded-xl border border-gray-200 py-3 text-center text-sm font-bold text-gray-700 transition hover:bg-gray-50"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                onClick={closeMenus}
                                className="cursor-pointer rounded-xl bg-blue-600 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-700"
                            >
                                Register
                            </Link>

                        </div>

                    ) : (

                        <div className="mt-4 border-t border-gray-100 pt-4">

                            {/* Mobile User Info */}
                            <div className="mb-4 flex items-center gap-3">

                                <ProfileAvatar size="h-11 w-11" />

                                <div className="min-w-0">
                                    <p className="truncate text-sm font-bold text-gray-900">
                                        {userName}
                                    </p>

                                    <p className="truncate text-xs text-gray-500">
                                        {profileLoading
                                            ? "Loading profile..."
                                            : user?.email || ""}
                                    </p>
                                </div>

                            </div>

                            {/* Mobile Account Links */}
                            <div className="grid grid-cols-2 gap-2">

                                <Link
                                    to="/profile"
                                    onClick={closeMenus}
                                    className="flex cursor-pointer items-center gap-2 rounded-xl bg-gray-50 px-3 py-3 text-xs font-semibold text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
                                >
                                    <UserRound size={17} />
                                    Profile
                                </Link>

                                <Link
                                    to="/wishlist"
                                    onClick={closeMenus}
                                    className="flex cursor-pointer items-center gap-2 rounded-xl bg-gray-50 px-3 py-3 text-xs font-semibold text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
                                >
                                    <Heart size={17} />
                                    Wishlist
                                </Link>

                                <Link
                                    to="/my-bookings"
                                    onClick={closeMenus}
                                    className="flex cursor-pointer items-center gap-2 rounded-xl bg-gray-50 px-3 py-3 text-xs font-semibold text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
                                >
                                    <CalendarDays size={17} />
                                    Bookings
                                </Link>

                                <Link
                                    to="/my-reviews"
                                    onClick={closeMenus}
                                    className="flex cursor-pointer items-center gap-2 rounded-xl bg-gray-50 px-3 py-3 text-xs font-semibold text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
                                >
                                    <Settings size={17} />
                                    My Reviews
                                </Link>

                                <Link
                                    to="/my-payments"
                                    onClick={closeMenus}
                                    className="col-span-2 flex cursor-pointer items-center gap-2 rounded-xl bg-gray-50 px-3 py-3 text-xs font-semibold text-gray-700 transition hover:bg-blue-50 hover:text-blue-600"
                                >
                                    <LayoutDashboard size={17} />
                                    My Payments
                                </Link>

                            </div>

                            {/* Logout */}
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-100 py-3 text-sm font-bold text-red-500 transition hover:bg-red-50"
                            >
                                <LogOut size={18} />
                                Logout
                            </button>

                        </div>

                    )}

                </div>

            )}

        </header>
    );
};

export default Navbar;
