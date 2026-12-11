
import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

const API_BASE_URL = "https://multivendor-car-backend.vercel.app/api/user";

const userApi = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
});

userApi.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem("userToken");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

userApi.interceptors.response.use(
    (response) => response,
    (error) => {
        return Promise.reject(
            error.response?.data || {
                success: false,
                message: error.message || "Something Went Wrong",
            }
        );
    }
);

// Common thunk creator
const createUserThunk = (type, method, url, options = {}) =>
    createAsyncThunk(type, async (arg, { rejectWithValue }) => {
        try {
            const endpoint =
                typeof url === "function" ? url(arg) : url;

            const config = options.config
                ? options.config(arg)
                : {};

            const data = options.data
                ? options.data(arg)
                : arg;

            const response = await userApi.request({
                method,
                url: endpoint,
                ...(method === "GET" || method === "DELETE"
                    ? {}
                    : { data }),
                ...config,
            });

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data ||
                error || {
                    success: false,
                    message: "Something Went Wrong",
                }
            );
        }
    });

// ------------------------------------
// AUTHENTICATION
// ------------------------------------

export const registerUser = createUserThunk(
    "user/register",
    "POST",
    "/register"
);

export const loginUser = createUserThunk(
    "user/login",
    "POST",
    "/login"
);

export const forgotPassword = createUserThunk(
    "user/forgotPassword",
    "POST",
    "/forgot-password"
);

export const verifyOtp = createUserThunk(
    "user/verifyOtp",
    "POST",
    "/verify-otp"
);

export const resendOtp = createUserThunk(
    "user/resendOtp",
    "POST",
    "/resend-otp"
);

export const resetPassword = createUserThunk(
    "user/resetPassword",
    "POST",
    "/reset-password"
);

// ------------------------------------
// PROFILE
// ------------------------------------

export const getUserProfile = createUserThunk(
    "user/getProfile",
    "GET",
    "/profile"
);

export const updateUserProfile = createUserThunk(
    "user/updateProfile",
    "PUT",
    "/update-profile"
);

// ------------------------------------
// CARS
// ------------------------------------

export const viewAllCars = createUserThunk(
    "user/viewAllCars",
    "GET",
    "/view-cars",
    {
        config: (params) => ({ params: params || {} }),
    }
);

export const searchCars = createUserThunk(
    "user/searchCars",
    "GET",
    "/search",
    {
        config: (params) => ({ params: params || {} }),
    }
);

export const filterCars = createUserThunk(
    "user/filterCars",
    "GET",
    "/filter",
    {
        config: (params) => ({ params: params || {} }),
    }
);

export const sortCars = createUserThunk(
    "user/sortCars",
    "GET",
    "/sort",
    {
        config: (params) => ({ params: params || {} }),
    }
);

export const viewCarVendorDetails = createUserThunk(
    "user/viewCarVendorDetails",
    "GET",
    (carId) => `/vendor-details/${carId}`
);

export const viewCarDetails = createUserThunk(
    "user/viewCarDetails",
    "GET",
    (carId) => `/view-cars/${carId}`
);

export const checkCarAvailability = createUserThunk(
    "user/checkCarAvailability",
    "GET",
    (arg) => `/check/${arg.carId}`,
    {
        config: (arg) => ({
            params: arg.params || {},
        }),
    }
);

// ------------------------------------
// BOOKINGS
// ------------------------------------

export const createBooking = createUserThunk(
    "user/createBooking",
    "POST",
    "/create-booking"
);

export const viewMyBookings = createUserThunk(
    "user/viewMyBookings",
    "GET",
    "/my-bookings",
    {
        config: (params) => ({ params: params || {} }),
    }
);

export const viewBookingDetails = createUserThunk(
    "user/viewBookingDetails",
    "GET",
    (bookingId) => `/details/${bookingId}`
);

export const cancelBooking = createUserThunk(
    "user/cancelBooking",
    "PATCH",
    (arg) => `/cancel/${arg.bookingId}`,
    {
        data: (arg) => ({
            cancellationReason: arg.cancellationReason || "",
        }),
    }
);

export const rescheduleBooking = createUserThunk(
    "user/rescheduleBooking",
    "PATCH",
    (arg) => `/reschedule/${arg.bookingId}`,
    {
        data: (arg) => ({
            pickupDate: arg.pickupDate,
            returnDate: arg.returnDate,
        }),
    }
);

export const downloadBookingInvoice = createUserThunk(
    "user/downloadBookingInvoice",
    "GET",
    (bookingId) => `/invoice/${bookingId}`,
    {
        config: () => ({
            responseType: "blob",
        }),
    }
);

// ------------------------------------
// REVIEWS
// ------------------------------------

export const addReview = createUserThunk(
    "user/addReview",
    "POST",
    (arg) => `/add/${arg.bookingId}`,
    {
        data: (arg) => ({
            rating: arg.rating,
            comment: arg.comment || "",
        }),
    }
);

export const viewCarReviews = createUserThunk(
    "user/viewCarReviews",
    "GET",
    (arg) => `/car/${arg.carId}`,
    {
        config: (arg) => ({
            params: arg.params || {},
        }),
    }
);

export const viewMyReviews = createUserThunk(
    "user/viewMyReviews",
    "GET",
    "/my-reviews",
    {
        config: (params) => ({ params: params || {} }),
    }
);

// ------------------------------------
// WISHLIST
// ------------------------------------

export const addToWishlist = createUserThunk(
    "user/addToWishlist",
    "POST",
    (carId) => `/add-wishlist/${carId}`
);

export const viewMyWishlist = createUserThunk(
    "user/viewMyWishlist",
    "GET",
    "/my-wishlist",
    {
        config: (params) => ({ params: params || {} }),
    }
);

export const removeFromWishlist = createUserThunk(
    "user/removeFromWishlist",
    "DELETE",
    (carId) => `/remove/${carId}`
);

// ------------------------------------
// NOTIFICATIONS
// ------------------------------------

export const viewMyNotifications = createUserThunk(
    "user/viewMyNotifications",
    "GET",
    "/my-notifications",
    {
        config: (params) => ({ params: params || {} }),
    }
);

export const getUnreadNotificationCount = createUserThunk(
    "user/getUnreadNotificationCount",
    "GET",
    "/unread-count"
);

export const markAllNotificationsAsRead = createUserThunk(
    "user/markAllNotificationsAsRead",
    "PATCH",
    "/read-all"
);

export const markNotificationAsRead = createUserThunk(
    "user/markNotificationAsRead",
    "PATCH",
    (notificationId) => `/read/${notificationId}`
);

export const deleteAllNotifications = createUserThunk(
    "user/deleteAllNotifications",
    "DELETE",
    "/delete-all"
);

export const deleteNotification = createUserThunk(
    "user/deleteNotification",
    "DELETE",
    (notificationId) => `/delete/${notificationId}`
);

// ------------------------------------
// PAYMENTS
// ------------------------------------

export const createCODPayment = createUserThunk(
    "user/createCODPayment",
    "POST",
    "/cod"
);

export const createRazorpayOrder = createUserThunk(
    "user/createRazorpayOrder",
    "POST",
    "/razorpay/create-order"
);

export const verifyRazorpayPayment = createUserThunk(
    "user/verifyRazorpayPayment",
    "POST",
    "/razorpay/verify"
);

export const createStripeSession = createUserThunk(
    "user/createStripeSession",
    "POST",
    "/stripe/create-session"
);

export const getMyPayments = createUserThunk(
    "user/getMyPayments",
    "GET",
    "/my-payments",
    {
        config: (params) => ({ params: params || {} }),
    }
);

// IMPORTANT:
// Backend router mein payment details ka route abhi
// GET /details/:paymentId hai.
// Ye booking details ke route se conflict karta hai.
// Is thunk ko tab tak use mat karna jab tak backend route
// alag nahi kiya jata.
export const getPaymentDetails = createUserThunk(
    "user/getPaymentDetails",
    "GET",
    (paymentId) => `/payment-details/${paymentId}`
);

export default userApi;
