
import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
    ArrowLeft,
    ArrowRight,
    ShieldCheck,
    Mail,
    RefreshCw,
    LoaderCircle,
    CarFront,
} from "lucide-react";

import {
    verifyOtp,
    resendOtp,
} from "../redux/api/userApi";

const Verifyotp = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email || "";

    const { loading = {} } = useSelector((state) => state.user);

    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [timer, setTimer] = useState(60);

    const inputRefs = useRef([]);

    const isVerifying =
        loading.verifyOtp ||
        loading.verifyOTP ||
        false;

    const isResending =
        loading.resendOtp ||
        loading.resendOTP ||
        false;

    useEffect(() => {
        if (!email) {
            toast.error("Please enter your email first");
            navigate("/forgot-password", { replace: true });
        }
    }, [email, navigate]);

    useEffect(() => {
        if (timer <= 0) return;

        const interval = setInterval(() => {
            setTimer((prev) => Math.max(prev - 1, 0));
        }, 1000);

        return () => clearInterval(interval);
    }, [timer]);

    useEffect(() => {
        inputRefs.current[0]?.focus();
    }, []);

    const handleOtpChange = (value, index) => {
        if (!/^\d*$/.test(value)) return;

        const digit = value.slice(-1);

        const updatedOtp = [...otp];
        updatedOtp[index] = digit;

        setOtp(updatedOtp);

        if (digit && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }

        if (e.key === "ArrowLeft" && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }

        if (e.key === "ArrowRight" && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();

        const pastedValue = e.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 6);

        if (!pastedValue) return;

        const updatedOtp = [...otp];

        pastedValue.split("").forEach((digit, index) => {
            updatedOtp[index] = digit;
        });

        setOtp(updatedOtp);

        const nextIndex = Math.min(pastedValue.length, 5);
        inputRefs.current[nextIndex]?.focus();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const otpValue = otp.join("");

        if (otpValue.length !== 6) {
            toast.error("Please enter complete 6-digit OTP");
            return;
        }

        try {
            const response = await dispatch(
                verifyOtp({
                    email,
                    otp: otpValue,
                })
            ).unwrap();

            if (response?.success === false) {
                toast.error(response.message || "Invalid OTP");
                return;
            }

            toast.success(response?.message || "OTP verified successfully");

            navigate("/reset-password", {
                state: { email },
            });

        } catch (error) {
            toast.error(
                error?.message || "OTP verification failed"
            );
        }
    };

    const handleResendOtp = async () => {
        if (timer > 0 || isResending) return;

        try {
            const response = await dispatch(
                resendOtp({ email })
            ).unwrap();

            if (response?.success === false) {
                toast.error(response.message || "Unable to resend OTP");
                return;
            }

            setOtp(["", "", "", "", "", ""]);
            setTimer(60);

            inputRefs.current[0]?.focus();

            toast.success(response?.message || "New OTP sent successfully");

        } catch (error) {
            toast.error(
                error?.message || "Unable to resend OTP"
            );
        }
    };

    const formatTime = (seconds) => {
        return `00:${String(seconds).padStart(2, "0")}`;
    };

    return (
        <div className="mx-auto w-full max-w-md">

            {/* Back Button */}
            <Link
                to="/forgot-password"
                state={{ email }}
                className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-blue-600"
            >
                <ArrowLeft size={17} />
                Back
            </Link>

            {/* Icon */}
            <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <ShieldCheck size={31} />
            </div>

            {/* Heading */}
            <div className="mb-8">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                    Email Verification
                </p>

                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                    Verify Your Email
                </h1>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                    We've sent a 6-digit verification code to your registered email.
                </p>
            </div>

            {/* Email Box */}
            <div className="mb-8 flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600">
                    <Mail size={19} />
                </div>

                <div className="min-w-0">
                    <p className="text-xs text-gray-500">
                        Verification code sent to
                    </p>

                    <p className="truncate text-sm font-bold text-gray-800">
                        {email || "Your registered email"}
                    </p>
                </div>
            </div>

            {/* OTP Form */}
            <form onSubmit={handleSubmit}>

                <label className="mb-4 block text-sm font-semibold text-gray-700">
                    Enter 6-digit OTP
                </label>

                <div className="mb-7 flex justify-between gap-2 sm:gap-3">
                    {otp.map((digit, index) => (
                        <input
                            key={index}
                            ref={(el) => (inputRefs.current[index] = el)}
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            maxLength={1}
                            value={digit}
                            onChange={(e) =>
                                handleOtpChange(e.target.value, index)
                            }
                            onKeyDown={(e) =>
                                handleKeyDown(e, index)
                            }
                            onPaste={handlePaste}
                            className="h-12 w-full min-w-0 rounded-xl border border-gray-200 bg-gray-50 text-center text-xl font-extrabold text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 sm:h-14"
                        />
                    ))}
                </div>
                <button
                    type="submit"
                    disabled={isVerifying}
                    className="flex h-14 w-full items-center justify-center gap-2 cursor-pointer rounded-xl bg-blue-600 px-5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isVerifying ? (
                        <>
                            <LoaderCircle size={19} className="animate-spin" />
                            Verifying...
                        </>
                    ) : (
                        <>
                            Verify OTP
                            <ArrowRight size={19} />
                        </>
                    )}
                </button>
            </form>
            <div className="mt-8 text-center">
                <p className="text-sm text-gray-500">
                    Didn't receive the verification code?
                </p>

                <div className="mt-3 flex items-center justify-center gap-2">
                    {timer > 0 ? (
                        <span className="text-sm font-bold text-blue-600">
                            Resend OTP in {formatTime(timer)}
                        </span>
                    ) : (
                        <button
                            type="button"
                            onClick={handleResendOtp}
                            disabled={isResending}
                            className="inline-flex items-center gap-2 text-sm cursor-pointer font-bold text-blue-600 transition hover:text-blue-700 disabled:opacity-50"
                        >
                            {isResending ? (
                                <LoaderCircle size={16} className="animate-spin" />
                            ) : (
                                <RefreshCw size={16} />
                            )}

                            Resend OTP
                        </button>
                    )}
                </div>
            </div>
            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-400">
                <ShieldCheck size={15} />
                Secure OTP verification
            </div>

        </div>
    );
};
export default Verifyotp;
