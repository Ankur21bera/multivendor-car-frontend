
import React, { useEffect, useState } from "react";
import {
    MapPin,
    Mail,
    Phone,
    Clock3,
    Send,
    MessageCircle,
    Headphones,
    CarFront,
    ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Contact = () => {

      useEffect(()=>{
            window.scrollTo(0,0);
        },[])

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const { name, email, subject, message } = formData;

        const mailSubject = encodeURIComponent(
            subject || "DriveNow Customer Enquiry"
        );

        const mailBody = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );

        window.location.href =
            `mailto:support@drivenow.com?subject=${mailSubject}&body=${mailBody}`;

        toast.success("Opening your email application...");

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: ""
        });
    };

    const contactDetails = [
        {
            icon: Phone,
            title: "Call Us",
            value: "Contact our support team",
            link: "tel:+911234567890",
            action: "Call Now"
        },
        {
            icon: Mail,
            title: "Email Us",
            value: "support@drivenow.com",
            link: "mailto:support@drivenow.com",
            action: "Send Email"
        },
        {
            icon: MapPin,
            title: "Our Location",
            value: "India",
            link: null,
            action: "Drive with us"
        },
        {
            icon: Clock3,
            title: "Working Hours",
            value: "Monday - Saturday",
            link: null,
            action: "Customer Support"
        }
    ];

    return (
        <div className="min-h-screen bg-white">

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-slate-950">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950" />

                <div className="absolute -right-20 -top-28 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-24">

                    <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
                        <MessageCircle size={17} />
                        Get In Touch
                    </div>

                    <h1 className="mt-6 text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
                        Let's Talk About
                        <span className="block text-blue-400">
                            Your Journey.
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                        Have a question about bookings, cars or our services?
                        Our team is here to help you.
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <Link
                            to="/cars"
                            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white transition hover:-translate-y-1 hover:bg-blue-700"
                        >
                            Explore Cars
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            to="/about"
                            className="cursor-pointer rounded-xl border border-white/20 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
                        >
                            About Us
                        </Link>
                    </div>

                </div>
            </section>

            {/* Contact Cards */}
            <section className="relative mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                    {contactDetails.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={index}
                                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg shadow-gray-100/70 transition hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                    <Icon size={24} />
                                </div>

                                <h3 className="mt-5 text-lg font-bold text-gray-900">
                                    {item.title}
                                </h3>

                                <p className="mt-2 min-h-6 text-sm text-gray-500">
                                    {item.value}
                                </p>

                                {item.link ? (
                                    <a
                                        href={item.link}
                                        className="mt-4 inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700"
                                    >
                                        {item.action}
                                        <ArrowRight size={16} />
                                    </a>
                                ) : (
                                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-600">
                                        {item.action}
                                    </span>
                                )}
                            </div>
                        );
                    })}

                </div>
            </section>

            {/* Contact Form */}
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">

                <div className="grid gap-12 lg:grid-cols-2">

                    {/* Left Content */}
                    <div>

                        <p className="font-bold uppercase tracking-[3px] text-blue-600">
                            Contact Our Team
                        </p>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                            We Would Love
                            <span className="text-blue-600"> To Hear From You.</span>
                        </h2>

                        <p className="mt-6 max-w-lg leading-8 text-gray-500">
                            Whether you need help with a reservation,
                            want to know more about our platform, or
                            have feedback to share, feel free to reach out.
                        </p>

                        <div className="mt-9 rounded-3xl bg-slate-950 p-7 text-white sm:p-9">

                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                                <Headphones size={28} />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold">
                                Need Assistance?
                            </h3>

                            <p className="mt-3 leading-7 text-slate-300">
                                Our support team is ready to help you
                                with your DriveNow experience.
                            </p>

                            <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-6">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                                    <CarFront size={23} />
                                </div>

                                <div>
                                    <p className="font-bold">
                                        DriveNow Support
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        Your journey matters to us.
                                    </p>
                                </div>
                            </div>

                        </div>

                    </div>

                    {/* Form */}
                    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-100/70 sm:p-9">

                        <div className="mb-8">
                            <h3 className="text-2xl font-extrabold text-gray-900">
                                Send Us a Message
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                Fill in the details below and tell us
                                how we can help.
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5"
                        >

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email address"
                                    required
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="What is this regarding?"
                                    required
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Your Message
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    rows="5"
                                    required
                                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>

                            <button
                                type="submit"
                                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
                            >
                                Send Message
                                <Send size={18} />
                            </button>

                            <p className="text-center text-xs leading-6 text-gray-400">
                                Your email application will open with
                                your message ready to send.
                            </p>

                        </form>

                    </div>

                </div>
            </section>

            {/* Bottom CTA */}
            <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">

                <div className="mx-auto max-w-4xl text-center">

                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                        <CarFront size={29} />
                    </div>

                    <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                        Let's Make Your Next Trip Special
                    </h2>

                    <p className="mt-4 leading-7 text-gray-500">
                        Find your perfect ride and start exploring
                        with DriveNow.
                    </p>

                    <Link
                        to="/cars"
                        className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-bold text-white transition hover:-translate-y-1 hover:bg-blue-700"
                    >
                        Find Your Car
                        <ArrowRight size={18} />
                    </Link>

                </div>

            </section>

        </div>
    );
};

export default Contact;
