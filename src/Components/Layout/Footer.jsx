
import React, { useEffect } from "react";
import { Link } from "react-router-dom";

import {
    CarFront,
    MapPin,
    Phone,
    Mail,
    ArrowRight,
    Globe,
    MessageCircle,
    Users,
    ChevronRight,
    ShieldCheck,
    Clock
} from "lucide-react";

const Footer = () => {

    const currentYear = new Date().getFullYear();

      useEffect(()=>{
            window.scrollTo(0,0);
        },[])

    return (
        <footer className="relative overflow-hidden bg-[#101828] text-white">

            {/* Background Decoration */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />


            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Top Section */}
                <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 py-12 lg:flex-row lg:items-center">

                    <div className="max-w-xl">

                        <span className="text-xs font-bold uppercase tracking-[3px] text-blue-400">
                            Stay Connected
                        </span>

                        <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                            Ready for your next
                            <span className="text-blue-400"> journey?</span>
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-400">
                            Discover your perfect ride and enjoy a smooth
                            and comfortable journey with DriveNow.
                        </p>

                    </div>

                    <Link
                        to="/cars"
                        className="group inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-1 hover:bg-blue-500"
                    >
                        Explore Cars

                        <ArrowRight
                            size={18}
                            className="transition-transform group-hover:translate-x-1"
                        />
                    </Link>

                </div>


                {/* Main Footer */}
                <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

                    {/* Brand */}
                    <div>

                        <Link to="/" className="inline-flex items-center gap-3">

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-950/40">
                                <CarFront size={28} strokeWidth={2.2} />
                            </div>

                            <div>
                                <h2 className="text-2xl font-extrabold tracking-tight">
                                    Drive<span className="text-blue-400">Now</span>
                                </h2>

                                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[2px] text-gray-400">
                                    Premium Car Rental
                                </p>
                            </div>

                        </Link>

                        <p className="mt-6 max-w-xs text-sm leading-7 text-gray-400">
                            Making every journey comfortable, convenient
                            and memorable. Find your perfect car and
                            travel with confidence.
                        </p>

                        {/* Social / Community Links */}
                        <div className="mt-6 flex items-center gap-3">

                            <a
                                href="https://www.google.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Website"
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                            >
                                <Globe size={18} />
                            </a>

                            <a
                                href="https://www.linkedin.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Community"
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                            >
                                <Users size={18} />
                            </a>

                            <a
                                href="mailto:support@example.com"
                                aria-label="Email"
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                            >
                                <Mail size={18} />
                            </a>

                            <a
                                href="https://www.google.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Support"
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                            >
                                <MessageCircle size={18} />
                            </a>

                        </div>

                    </div>


                    {/* Quick Links */}
                    <div>

                        <h3 className="text-base font-bold">
                            Quick Links
                        </h3>

                        <div className="mt-6 flex flex-col gap-4">

                            <Link
                                to="/"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
                            >
                                <ChevronRight size={15} className="text-blue-500 transition group-hover:translate-x-1" />
                                Home
                            </Link>

                            <Link
                                to="/cars"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
                            >
                                <ChevronRight size={15} className="text-blue-500 transition group-hover:translate-x-1" />
                                Explore Cars
                            </Link>

                            <a
                                href="/#about"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
                            >
                                <ChevronRight size={15} className="text-blue-500 transition group-hover:translate-x-1" />
                                About Us
                            </a>

                            <a
                                href="/#contact"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
                            >
                                <ChevronRight size={15} className="text-blue-500 transition group-hover:translate-x-1" />
                                Contact Us
                            </a>

                        </div>

                    </div>


                    {/* Customer Support */}
                    <div>

                        <h3 className="text-base font-bold">
                            Customer Support
                        </h3>

                        <div className="mt-6 flex flex-col gap-4">

                            <Link
                                to="/my-bookings"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
                            >
                                <ChevronRight size={15} className="text-blue-500 transition group-hover:translate-x-1" />
                                My Bookings
                            </Link>

                            <Link
                                to="/profile"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
                            >
                                <ChevronRight size={15} className="text-blue-500 transition group-hover:translate-x-1" />
                                My Account
                            </Link>

                            <Link
                                to="/notifications"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
                            >
                                <ChevronRight size={15} className="text-blue-500 transition group-hover:translate-x-1" />
                                Notifications
                            </Link>

                            <Link
                                to="/login"
                                className="group flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
                            >
                                <ChevronRight size={15} className="text-blue-500 transition group-hover:translate-x-1" />
                                Login / Register
                            </Link>

                        </div>

                    </div>


                    {/* Contact Information */}
                    <div>

                        <h3 className="text-base font-bold">
                            Get In Touch
                        </h3>

                        <div className="mt-6 flex flex-col gap-5">

                            <div className="flex items-start gap-3">

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-blue-400">
                                    <MapPin size={19} />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-gray-300">
                                        Our Location
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-gray-400">
                                        Contact us for location details.
                                    </p>
                                </div>

                            </div>


                            <div className="flex items-start gap-3">

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-blue-400">
                                    <Phone size={19} />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-gray-300">
                                        Phone
                                    </p>

                                    <p className="mt-1 text-sm text-gray-400">
                                        Contact details coming soon.
                                    </p>
                                </div>

                            </div>


                            <div className="flex items-start gap-3">

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-blue-400">
                                    <Mail size={19} />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-gray-300">
                                        Email
                                    </p>

                                    <p className="mt-1 break-all text-sm text-gray-400">
                                        Support details coming soon.
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Trust Section */}
                <div className="grid grid-cols-1 gap-4 border-t border-white/10 py-7 sm:grid-cols-3">

                    <div className="flex items-center gap-3">
                        <ShieldCheck className="shrink-0 text-blue-400" size={21} />

                        <div>
                            <p className="text-xs font-bold text-gray-200">
                                Secure Booking
                            </p>
                            <p className="mt-1 text-[11px] text-gray-500">
                                Protected booking experience
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Clock className="shrink-0 text-blue-400" size={21} />

                        <div>
                            <p className="text-xs font-bold text-gray-200">
                                Easy Reservations
                            </p>
                            <p className="mt-1 text-[11px] text-gray-500">
                                Simple booking process
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <CarFront className="shrink-0 text-blue-400" size={21} />

                        <div>
                            <p className="text-xs font-bold text-gray-200">
                                Your Journey
                            </p>
                            <p className="mt-1 text-[11px] text-gray-500">
                                Choose a car that suits you
                            </p>
                        </div>
                    </div>

                </div>


                {/* Bottom Footer */}
                <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-6 text-center sm:flex-row sm:text-left">

                    <p className="text-xs text-gray-500">
                        © {currentYear} DriveNow. All rights reserved.
                    </p>

                    <p className="text-xs font-semibold text-blue-400">
                        Drive Safe. Travel Better.
                    </p>

                </div>

            </div>

        </footer>
    );
};

export default Footer;
