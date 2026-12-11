
import React from "react";
import { Outlet, Link } from "react-router-dom";
import { CarFront, ShieldCheck, ArrowLeft, Headphones } from "lucide-react";

const AuthLayout = () => {
    return (
        <div className="flex min-h-screen flex-col bg-gray-50">

            {/* Top Header */}
            <header className="border-b border-gray-100 bg-white">
                <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                    <Link to="/" className="flex items-center gap-2.5">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200">
                            <CarFront size={26} strokeWidth={2.2} />
                        </div>

                        <div>
                            <h1 className="text-xl font-extrabold tracking-tight text-gray-900">
                                Drive<span className="text-blue-600">Now</span>
                            </h1>

                            <p className="text-[9px] font-semibold uppercase tracking-[2px] text-gray-400">
                                Premium Car Rental
                            </p>
                        </div>

                    </Link>

                    <Link
                        to="/"
                        className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 hover:text-blue-600"
                    >
                        <ArrowLeft size={17} />
                        <span className="hidden sm:inline">Back to Home</span>
                        <span className="sm:hidden">Home</span>
                    </Link>

                </div>
            </header>


            {/* Main Authentication Content */}
            <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 lg:px-8">

                <div className="w-full max-w-6xl">

                    <div className="grid overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl shadow-gray-200/50 lg:grid-cols-2">

                        {/* Left Side - Branding */}
                        <div className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-[#101828] p-10 text-white lg:flex xl:p-14">

                            {/* Background Decoration */}
                            <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

                            <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

                            <div className="relative z-10">

                                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-blue-300">
                                    <ShieldCheck size={15} />
                                    Your Journey Starts Here
                                </span>

                                <h2 className="mt-10 max-w-md text-4xl font-extrabold leading-tight xl:text-5xl">
                                    Find your perfect ride.
                                    <span className="mt-2 block text-blue-400">
                                        Explore more.
                                    </span>
                                </h2>

                                <p className="mt-6 max-w-md text-sm leading-7 text-gray-400">
                                    Create your account and discover a simple
                                    and convenient way to rent your favourite car.
                                </p>

                            </div>


                            {/* Car Illustration */}
                            <div className="relative z-10 my-10 flex items-center justify-center">

                                <div className="absolute h-52 w-52 rounded-full border border-white/10" />

                                <div className="absolute h-72 w-72 rounded-full border border-white/5" />

                                <div className="flex h-64 w-64 items-center justify-center rounded-full bg-blue-600/10">
                                    <CarFront
                                        size={150}
                                        strokeWidth={1}
                                        className="text-blue-400"
                                    />
                                </div>

                            </div>


                            {/* Bottom Features */}
                            <div className="relative z-10 grid grid-cols-2 gap-4">

                                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                    <ShieldCheck className="text-blue-400" size={22} />

                                    <p className="mt-3 text-sm font-bold">
                                        Secure Experience
                                    </p>

                                    <p className="mt-1 text-xs text-gray-400">
                                        Account protection
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                    <Headphones className="text-blue-400" size={22} />

                                    <p className="mt-3 text-sm font-bold">
                                        Easy Support
                                    </p>

                                    <p className="mt-1 text-xs text-gray-400">
                                        Customer assistance
                                    </p>
                                </div>

                            </div>

                        </div>


                        {/* Right Side - Page Content */}
                        <div className="flex min-w-0 items-center justify-center p-6 sm:p-10 lg:p-12 xl:p-14">

                            <div className="w-full max-w-md">

                                <Outlet />

                            </div>

                        </div>

                    </div>

                </div>

            </main>


            {/* Bottom Footer */}
            <footer className="border-t border-gray-100 bg-white px-4 py-5">

                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">

                    <p className="text-xs text-gray-400">
                        © {new Date().getFullYear()} DriveNow. All rights reserved.
                    </p>

                    <p className="text-xs text-gray-400">
                        Drive Safe. Travel Better.
                    </p>

                </div>

            </footer>

        </div>
    );
};

export default AuthLayout;
