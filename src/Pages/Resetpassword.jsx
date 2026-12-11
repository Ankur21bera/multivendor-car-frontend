
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
    LockKeyhole,
    Eye,
    EyeOff,
    ShieldCheck,
    ArrowRight,
    LoaderCircle,
    CheckCircle2,
    ArrowLeft,
    KeyRound,
} from "lucide-react";

import { resetPassword } from "../Redux/Api/userApi";

const Resetpassword = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email || "";

    const { loading = {} } = useSelector((state) => state.user);

    const [formData, setFormData] = useState({
        newPassword: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const isLoading =
        loading.resetPassword ||
        loading.resetPasswordUser ||
        false;

    const passwordChecks = [
        {
            label: "At least 8 characters",
            valid: formData.newPassword.length >= 8,
        },
        {
            label: "One uppercase letter",
            valid: /[A-Z]/.test(formData.newPassword),
        },
        {
            label: "One lowercase letter",
            valid: /[a-z]/.test(formData.newPassword),
        },
        {
            label: "One number",
            valid: /[0-9]/.test(formData.newPassword),
        },
        {
            label: "One special character",
            valid: /[^A-Za-z0-9]/.test(formData.newPassword),
        },
    ];

    const isPasswordStrong = passwordChecks.every((item) => item.valid);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email) {
            toast.error("Email not found. Please verify your OTP again.");
            navigate("/forgot-password", { replace: true });
            return;
        }

        if (!formData.newPassword || !formData.confirmPassword) {
            toast.error("Please fill in both password fields");
            return;
        }

        if (!isPasswordStrong) {
            toast.error("Please create a strong password");
            return;
        }

        if (formData.newPassword !== formData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        try {
            const response = await dispatch(
                resetPassword({
                    email,
                    newPassword: formData.newPassword,
                    confirmPassword: formData.confirmPassword,
                })
            ).unwrap();

            if (response?.success === false) {
                toast.error(response.message || "Password reset failed");
                return;
            }

            toast.success(response?.message || "Password reset successfully");

            navigate("/login", { replace: true });

        } catch (error) {
            toast.error(
                error?.message || "Unable to reset password"
            );
        }
    };

    return (
        <div className="mx-auto w-full max-w-md">

            {/* Back */}
            <Link
                to="/verify-otp"
                state={{ email }}
                className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-blue-600"
            >
                <ArrowLeft size={17} />
                Back
            </Link>

            {/* Icon */}
            <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <KeyRound size={30} />
            </div>

            {/* Heading */}
            <div className="mb-8">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                    Secure Your Account
                </p>

                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                    Create New Password
                </h1>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                    Your email has been verified. Create a new strong password
                    to secure your account.
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

                {/* New Password */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                        New Password
                    </label>

                    <div className="relative">
                        <LockKeyhole
                            size={19}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type={showPassword ? "text" : "password"}
                            name="newPassword"
                            value={formData.newPassword}
                            onChange={handleChange}
                            placeholder="Enter new password"
                            autoComplete="new-password"
                            className="h-14 w-full rounded-xl border border-gray-200 bg-gray-50 pl-12 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-blue-600 cursor-pointer"
                        >
                            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                    </div>
                </div>

                {/* Password Rules */}
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-600">
                        Password Requirements
                    </p>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {passwordChecks.map((item) => (
                            <div
                                key={item.label}
                                className="flex items-center gap-2 text-xs"
                            >
                                <CheckCircle2
                                    size={15}
                                    className={
                                        item.valid
                                            ? "text-green-600"
                                            : "text-gray-300"
                                    }
                                />

                                <span
                                    className={
                                        item.valid
                                            ? "font-medium text-green-700"
                                            : "text-gray-500"
                                    }
                                >
                                    {item.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Confirm New Password
                    </label>

                    <div className="relative">
                        <LockKeyhole
                            size={19}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm your new password"
                            autoComplete="new-password"
                            className="h-14 w-full rounded-xl border border-gray-200 bg-gray-50 pl-12 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowConfirmPassword(!showConfirmPassword)
                            }
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer transition hover:text-blue-600"
                        >
                            {showConfirmPassword ? (
                                <EyeOff size={19} />
                            ) : (
                                <Eye size={19} />
                            )}
                        </button>
                    </div>

                    {formData.confirmPassword && (
                        <p
                            className={`mt-2 text-xs font-medium ${
                                formData.newPassword === formData.confirmPassword
                                    ? "text-green-600"
                                    : "text-red-500"
                            }`}
                        >
                            {formData.newPassword === formData.confirmPassword
                                ? "Passwords match"
                                : "Passwords do not match"}
                        </p>
                    )}
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="flex h-14 w-full items-center justify-center cursor-pointer gap-2 rounded-xl bg-blue-600 px-5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isLoading ? (
                        <>
                            <LoaderCircle size={19} className="animate-spin" />
                            Updating Password...
                        </>
                    ) : (
                        <>
                            Reset Password
                            <ArrowRight size={19} />
                        </>
                    )}
                </button>
            </form>

            {/* Security Note */}
            <div className="mt-8 flex gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                <ShieldCheck
                    size={21}
                    className="mt-0.5 shrink-0 text-blue-600"
                />

                <div>
                    <p className="text-sm font-bold text-gray-800">
                        Password protection
                    </p>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                        Choose a unique password that you don't use on other websites.
                    </p>
                </div>
            </div>
        </div>
    );
};
export default Resetpassword;
