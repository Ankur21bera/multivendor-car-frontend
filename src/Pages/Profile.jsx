
import React, { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
    User,
    Mail,
    Phone,
    MapPin,
    Camera,
    Edit3,
    X,
    Save,
    Loader2,
    Map,
    Home,
    CheckCircle,
    AlertCircle,
    RefreshCw,
} from "lucide-react";
import { getUserProfile, updateUserProfile } from "../Redux/Api/userApi";



const initialForm = {
    name: "",
    gender: "",
    mobile: "",
    street: "",
    city: "",
    district: "",
    state: "",
    pincode: "",
};

const Profile = () => {
    const dispatch = useDispatch();

    const [profile, setProfile] = useState(null);
    const [form, setForm] = useState(initialForm);

    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch Profile
    const fetchProfile = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await dispatch(
                getUserProfile()
            ).unwrap();

            const user = response.user;

            setProfile(user);

            setForm({
                name: user.name || "",
                gender: user.gender || "",
                mobile: user.mobile || "",
                street: user.address?.street || "",
                city: user.address?.city || "",
                district: user.address?.district || "",
                state: user.address?.state || "",
                pincode: user.address?.pincode || "",
            });

            setImagePreview(user.image || "");
        } catch (err) {
            setError(
                err?.message || "Profile fetch nahi ho paya."
            );
        } finally {
            setLoading(false);
        }
    }, [dispatch]);

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile]);

    // Input Change
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Open Edit Modal
    const handleOpenModal = () => {
        setError("");
        setSuccess("");

        setForm({
            name: profile?.name || "",
            gender: profile?.gender || "",
            mobile: profile?.mobile || "",
            street: profile?.address?.street || "",
            city: profile?.address?.city || "",
            district: profile?.address?.district || "",
            state: profile?.address?.state || "",
            pincode: profile?.address?.pincode || "",
        });

        setImage(null);
        setImagePreview(profile?.image || "");

        setIsModalOpen(true);
    };

    // Close Modal
    const handleCloseModal = () => {
        if (saving) return;

        setIsModalOpen(false);
        setImage(null);
        setError("");
        setImagePreview(profile?.image || "");
    };

    // Image Change
    const handleImageChange = (e) => {
        const selectedFile = e.target.files?.[0];

        if (!selectedFile) return;

        if (!selectedFile.type.startsWith("image/")) {
            setError("Please select a valid image.");
            return;
        }

        if (selectedFile.size > 5 * 1024 * 1024) {
            setError("Image size 5MB se kam honi chahiye.");
            return;
        }

        setError("");
        setImage(selectedFile);
        setImagePreview(URL.createObjectURL(selectedFile));
    };

    // Update Profile
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!form.name.trim()) {
            setError("Name cannot be empty.");
            return;
        }

        if (form.mobile && !/^[6-9]\d{9}$/.test(form.mobile)) {
            setError("Please enter a valid 10 digit mobile number.");
            return;
        }

        if (
            form.pincode &&
            !/^\d{6}$/.test(form.pincode)
        ) {
            setError("Please enter a valid 6 digit pincode.");
            return;
        }

        try {
            setSaving(true);

            const formData = new FormData();

            formData.append("name", form.name.trim());
            formData.append("gender", form.gender);
            formData.append("mobile", form.mobile);

            formData.append(
                "address",
                JSON.stringify({
                    street: form.street,
                    city: form.city,
                    district: form.district,
                    state: form.state,
                    pincode: form.pincode,
                })
            );

            if (image) {
                formData.append("image", image);
            }

            const response = await dispatch(
                updateUserProfile(formData)
            ).unwrap();

            setProfile(response.user);
            setImagePreview(response.user.image || "");
            setImage(null);

            setIsModalOpen(false);
            setSuccess("Profile updated successfully.");

        } catch (err) {
            setError(
                err?.message || "Profile update nahi ho paya."
            );
        } finally {
            setSaving(false);
        }
    };

     useEffect(()=>{
            window.scrollTo(0,0);
        },[])

    // Loading Screen
    if (loading) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center">
                <div className="text-center">
                    <Loader2
                        size={38}
                        className="mx-auto animate-spin text-blue-600"
                    />
                    <p className="mt-3 text-sm text-gray-500">
                        Loading your profile...
                    </p>
                </div>
            </div>
        );
    }

    // Error Screen
    if (!profile) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
                <AlertCircle size={40} className="text-red-500" />

                <h2 className="mt-3 text-xl font-bold text-gray-800">
                    Profile Not Available
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    {error || "Unable to load your profile."}
                </p>

                <button
                    onClick={fetchProfile}
                    className="mt-5 flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700"
                >
                    <RefreshCw size={17} />
                    Try Again
                </button>
            </div>
        );
    }

    const fullAddress = [
        profile.address?.street,
        profile.address?.city,
        profile.address?.district,
        profile.address?.state,
        profile.address?.pincode,
    ].filter(Boolean).join(", ");

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-5xl">

                {/* Header */}
                <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            My Profile
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Manage your personal information and address.
                        </p>
                    </div>

                    <button
                        onClick={handleOpenModal}
                        className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
                    >
                        <Edit3 size={18} />
                        Edit Profile
                    </button>

                </div>

                {/* Success Message */}
                {success && (
                    <div className="mb-5 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                        <CheckCircle size={19} />
                        {success}
                    </div>
                )}

                {/* Profile Card */}
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

                    {/* Cover */}
                    <div className="h-36 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-500 sm:h-44" />

                    {/* Profile Image */}
                    <div className="px-6 pb-7 sm:px-9">

                        <div className="-mt-16 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

                            <div className="flex items-end gap-4">

                                <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-gray-100 shadow-md">
                                    {profile.image ? (
                                        <img
                                            src={profile.image}
                                            alt="Profile"
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <User size={55} className="text-gray-400" />
                                    )}
                                </div>

                                <div className="pb-2">
                                    <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                                        {profile.name || "User"}
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {profile.email || "Email not available"}
                                    </p>
                                </div>

                            </div>

                        </div>

                        {/* Personal Information */}
                        <div className="mt-9">

                            <div className="mb-5 flex items-center gap-2 border-b border-gray-100 pb-3">
                                <User size={20} className="text-blue-600" />
                                <h3 className="text-lg font-bold text-gray-800">
                                    Personal Information
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                                <InfoItem
                                    icon={<User size={18} />}
                                    label="Full Name"
                                    value={profile.name}
                                />

                                <InfoItem
                                    icon={<Mail size={18} />}
                                    label="Email Address"
                                    value={profile.email}
                                />

                                <InfoItem
                                    icon={<Phone size={18} />}
                                    label="Mobile Number"
                                    value={profile.mobile}
                                />

                                <InfoItem
                                    icon={<User size={18} />}
                                    label="Gender"
                                    value={profile.gender}
                                />

                            </div>
                        </div>

                        {/* Address Information */}
                        <div className="mt-10">

                            <div className="mb-5 flex items-center gap-2 border-b border-gray-100 pb-3">
                                <MapPin size={20} className="text-blue-600" />

                                <h3 className="text-lg font-bold text-gray-800">
                                    Address Information
                                </h3>
                            </div>

                            {fullAddress ? (
                                <div className="flex gap-3 rounded-xl bg-gray-50 p-5">
                                    <MapPin
                                        size={21}
                                        className="mt-1 shrink-0 text-blue-600"
                                    />

                                    <p className="text-sm leading-7 text-gray-700">
                                        {fullAddress}
                                    </p>
                                </div>
                            ) : (
                                <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center">
                                    <Map size={30} className="mx-auto text-gray-400" />

                                    <p className="mt-2 text-sm text-gray-500">
                                        No address added yet.
                                    </p>

                                    <button
                                        onClick={handleOpenModal}
                                        className="mt-3 cursor-pointer text-sm font-semibold text-blue-600 hover:underline"
                                    >
                                        Add Address
                                    </button>
                                </div>
                            )}

                        </div>

                    </div>
                </div>

            </div>

            {/* Edit Profile Modal */}
            {isModalOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) {
                            handleCloseModal();
                        }
                    }}
                >

                    <div className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">

                        {/* Modal Header */}
                        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">

                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    Edit Profile
                                </h2>

                                <p className="mt-1 text-xs text-gray-500">
                                    Update your personal details.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={handleCloseModal}
                                disabled={saving}
                                className="cursor-pointer rounded-full bg-gray-100 p-2 text-gray-600 transition hover:bg-red-100 hover:text-red-600 disabled:opacity-50"
                            >
                                <X size={20} />
                            </button>

                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit}>

                            <div className="max-h-[70vh] space-y-6 overflow-y-auto p-6">

                                {/* Image Upload */}
                                <div className="flex flex-col items-center">

                                    <div className="relative">

                                        <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-gray-100 bg-gray-100">
                                            {imagePreview ? (
                                                <img
                                                    src={imagePreview}
                                                    alt="Preview"
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <User size={45} className="text-gray-400" />
                                            )}
                                        </div>

                                        <label
                                            htmlFor="profileImage"
                                            className="absolute bottom-0 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:bg-blue-700"
                                        >
                                            <Camera size={17} />
                                        </label>

                                        <input
                                            type="file"
                                            id="profileImage"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="hidden"
                                        />

                                    </div>

                                    <p className="mt-3 text-xs text-gray-500">
                                        Click camera to change profile photo (Max 5MB)
                                    </p>

                                </div>

                                {/* Error */}
                                {error && (
                                    <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                        <AlertCircle size={17} />
                                        {error}
                                    </div>
                                )}

                                {/* Basic Details */}
                                <div>
                                    <h3 className="mb-4 font-bold text-gray-800">
                                        Basic Details
                                    </h3>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                        <FormInput
                                            label="Full Name"
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            placeholder="Enter your name"
                                            required
                                        />

                                        <FormInput
                                            label="Mobile Number"
                                            name="mobile"
                                            value={form.mobile}
                                            onChange={handleChange}
                                            placeholder="10 digit mobile number"
                                            maxLength={10}
                                        />

                                        <div className="sm:col-span-2">
                                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                                Gender
                                            </label>

                                            <select
                                                name="gender"
                                                value={form.gender}
                                                onChange={handleChange}
                                                className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                            >
                                                <option value="">
                                                    Select Gender
                                                </option>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>

                                    </div>
                                </div>

                                {/* Address */}
                                <div>
                                    <h3 className="mb-4 flex items-center gap-2 font-bold text-gray-800">
                                        <MapPin size={18} className="text-blue-600" />
                                        Address Details
                                    </h3>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                        <div className="sm:col-span-2">
                                            <FormInput
                                                label="Street"
                                                name="street"
                                                value={form.street}
                                                onChange={handleChange}
                                                placeholder="Enter street / house number"
                                            />
                                        </div>

                                        <FormInput
                                            label="City"
                                            name="city"
                                            value={form.city}
                                            onChange={handleChange}
                                            placeholder="Enter city"
                                        />

                                        <FormInput
                                            label="District"
                                            name="district"
                                            value={form.district}
                                            onChange={handleChange}
                                            placeholder="Enter district"
                                        />

                                        <FormInput
                                            label="State"
                                            name="state"
                                            value={form.state}
                                            onChange={handleChange}
                                            placeholder="Enter state"
                                        />

                                        <FormInput
                                            label="Pincode"
                                            name="pincode"
                                            value={form.pincode}
                                            onChange={handleChange}
                                            placeholder="6 digit pincode"
                                            maxLength={6}
                                        />

                                    </div>
                                </div>

                            </div>

                            {/* Modal Footer */}
                            <div className="flex flex-col-reverse gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4 sm:flex-row sm:justify-end">

                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    disabled={saving}
                                    className="cursor-pointer rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {saving ? (
                                        <>
                                            <Loader2 size={17} className="animate-spin" />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Save size={17} />
                                            Save Changes
                                        </>
                                    )}
                                </button>

                            </div>

                        </form>

                    </div>
                </div>
            )}

        </div>
    );
};

// Reusable Information Component
const InfoItem = ({ icon, label, value }) => (
    <div className="flex items-start gap-3">
        <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
            {icon}
        </div>

        <div>
            <p className="text-xs font-medium text-gray-500">
                {label}
            </p>

            <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                {value || "Not added"}
            </p>
        </div>
    </div>
);

// Reusable Form Input
const FormInput = ({
    label,
    name,
    value,
    onChange,
    placeholder,
    required = false,
    maxLength,
}) => (
    <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
            {label}
        </label>

        <input
            type="text"
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            maxLength={maxLength}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
    </div>
);

export default Profile;
