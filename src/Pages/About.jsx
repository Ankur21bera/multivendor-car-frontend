
import React, { useEffect } from "react";
import {
    CarFront,
    ShieldCheck,
    Clock3,
    Wallet,
    Users,
    Target,
    Award,
    ArrowRight,
    CheckCircle2
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {

      useEffect(()=>{
            window.scrollTo(0,0);
        },[])

    const features = [
        {
            icon: ShieldCheck,
            title: "Safe & Secure",
            description:
                "Your safety is our priority. Enjoy secure bookings and reliable vehicles for every journey."
        },
        {
            icon: Wallet,
            title: "Affordable Pricing",
            description:
                "Choose from a wide range of cars at transparent and budget-friendly prices."
        },
        {
            icon: Clock3,
            title: "Easy Booking",
            description:
                "Book your favourite car in just a few simple steps without any hassle."
        },
        {
            icon: Users,
            title: "Customer First",
            description:
                "We focus on delivering a smooth and comfortable rental experience."
        }
    ];

    const values = [
        "Quality vehicles for every journey",
        "Simple and convenient booking process",
        "Transparent pricing with no surprises",
        "Customer satisfaction at every step"
    ];

    return (
        <div className="min-h-screen bg-white">

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-slate-950">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950" />

                <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
                <div className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">

                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
                            <CarFront size={17} />
                            About DriveNow
                        </div>

                        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                            Your Journey,
                            <span className="block text-blue-400">
                                Our Responsibility.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                            DriveNow makes car rentals simple, convenient
                            and accessible. Whether you are planning a
                            weekend getaway or a business trip, we help
                            you find the right car for your journey.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">
                            <Link
                                to="/cars"
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-blue-900/30 transition hover:-translate-y-1 hover:bg-blue-700"
                            >
                                Explore Cars
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="/contact"
                                className="cursor-pointer rounded-xl border border-white/20 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -inset-4 rounded-3xl bg-blue-500/20 blur-2xl" />

                        <img
                            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=85"
                            alt="Premium car"
                            className="relative h-[300px] w-full rounded-3xl border border-white/10 object-cover shadow-2xl sm:h-[420px]"
                        />

                        <div className="absolute -bottom-6 left-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:left-8 sm:p-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                                    <CarFront size={26} />
                                </div>

                                <div>
                                    <p className="text-sm font-bold text-gray-900">
                                        Drive Your Way
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        Comfort. Freedom. Convenience.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Our Story */}
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">

                <div className="grid items-center gap-14 lg:grid-cols-2">

                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=85"
                            alt="Luxury car on road"
                            className="h-[320px] w-full rounded-3xl object-cover shadow-xl sm:h-[430px]"
                        />

                        <div className="absolute -bottom-5 -right-3 rounded-2xl bg-blue-600 p-5 text-white shadow-xl sm:-right-5 sm:p-7">
                            <CarFront size={32} />
                            <p className="mt-2 text-lg font-extrabold">
                                DriveNow
                            </p>
                            <p className="text-xs text-blue-100">
                                Your travel partner
                            </p>
                        </div>
                    </div>

                    <div>
                        <p className="font-bold uppercase tracking-[3px] text-blue-600">
                            Our Story
                        </p>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                            Making Every Journey
                            <span className="text-blue-600"> Better.</span>
                        </h2>

                        <p className="mt-6 leading-8 text-gray-600">
                            At DriveNow, we believe that travelling should
                            be comfortable, convenient and stress-free.
                            Finding the right car should never be difficult.
                        </p>

                        <p className="mt-4 leading-8 text-gray-600">
                            Our platform brings car owners and customers
                            together, making it easier to discover and book
                            vehicles that match different travel needs
                            and budgets.
                        </p>

                        <div className="mt-7 space-y-4">
                            {values.map((value, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle2
                                        size={21}
                                        className="mt-0.5 shrink-0 text-blue-600"
                                    />
                                    <p className="text-sm font-medium text-gray-700">
                                        {value}
                                    </p>
                                </div>
                            ))}
                        </div>

                    </div>

                </div>
            </section>

            {/* Mission and Vision */}
            <section className="bg-slate-50 py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mx-auto mb-14 max-w-2xl text-center">
                        <p className="font-bold uppercase tracking-[3px] text-blue-600">
                            What Drives Us
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Our Mission & Vision
                        </h2>

                        <p className="mt-4 leading-7 text-gray-500">
                            Building a better car rental experience through
                            convenience, trust and customer satisfaction.
                        </p>
                    </div>

                    <div className="grid gap-7 md:grid-cols-2">

                        <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                                <Target size={29} />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold text-gray-900">
                                Our Mission
                            </h3>

                            <p className="mt-4 leading-8 text-gray-600">
                                To make car rentals accessible and
                                hassle-free by connecting customers with
                                suitable vehicles through a simple and
                                reliable platform.
                            </p>
                        </div>

                        <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                                <Award size={29} />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold text-gray-900">
                                Our Vision
                            </h3>

                            <p className="mt-4 leading-8 text-gray-600">
                                To become a trusted destination for car
                                rentals, where every customer can find
                                convenience, comfort and confidence
                                in every journey.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">

                <div className="mx-auto mb-14 max-w-2xl text-center">
                    <p className="font-bold uppercase tracking-[3px] text-blue-600">
                        Why DriveNow
                    </p>

                    <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Why Choose Us?
                    </h2>

                    <p className="mt-4 leading-7 text-gray-500">
                        We focus on making your car rental experience
                        easy from start to finish.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={index}
                                className="group rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-100 hover:shadow-xl"
                            >
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                                    <Icon size={27} />
                                </div>

                                <h3 className="mt-6 text-lg font-bold text-gray-900">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-gray-500">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}

                </div>
            </section>

            {/* CTA */}
            <section className="px-4 pb-20 sm:px-6 lg:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-blue-600 px-6 py-14 text-center sm:px-12 sm:py-16">

                    <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10" />
                    <div className="absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-blue-400/30" />

                    <div className="relative">
                        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                            Ready for Your Next Journey?
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
                            Discover the right car and make your next
                            trip more comfortable with DriveNow.
                        </p>

                        <Link
                            to="/cars"
                            className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-bold text-blue-600 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
                        >
                            Browse Cars
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                </div>
            </section>

        </div>
    );
};

export default About;
