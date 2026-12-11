
import React, { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
    Bell,
    BellRing,
    Check,
    CheckCheck,
    Trash2,
    RefreshCw,
    ChevronLeft,
    ChevronRight,
    Inbox,
    Clock,
    AlertCircle,
} from "lucide-react";
import { deleteAllNotifications, deleteNotification, getUnreadNotificationCount, markAllNotificationsAsRead, markNotificationAsRead, viewMyNotifications } from "../Redux/Api/userApi";


const Notifications = () => {
    const dispatch = useDispatch();

    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [filter, setFilter] = useState("all");

    const [loading, setLoading] = useState(false);
    const [actionLoading, setActionLoading] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch notifications
    const fetchNotifications = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const params = {
                page: currentPage,
                limit: 10,
            };

            if (filter === "read") {
                params.isRead = true;
            }

            if (filter === "unread") {
                params.isRead = false;
            }

            const response = await dispatch(
                viewMyNotifications(params)
            ).unwrap();

            setNotifications(response.notifications || []);
            setTotalPages(response.totalPages || 1);
        } catch (err) {
            setError(
                err?.message || "Notifications fetch nahi ho sake."
            );
        } finally {
            setLoading(false);
        }
    }, [dispatch, currentPage, filter]);

    // Fetch unread count
    const fetchUnreadCount = useCallback(async () => {
        try {
            const response = await dispatch(
                getUnreadNotificationCount()
            ).unwrap();

            setUnreadCount(response.unreadCount || 0);
        } catch (err) {
            console.log("Unread Count Error:", err);
        }
    }, [dispatch]);

    useEffect(() => {
        fetchNotifications();
        fetchUnreadCount();
    }, [fetchNotifications, fetchUnreadCount]);

    // Refresh
    const handleRefresh = async () => {
        await fetchNotifications();
        await fetchUnreadCount();
    };

    // Mark single notification as read
    const handleMarkAsRead = async (notificationId) => {
        try {
            setActionLoading(notificationId);
            setError("");
            setSuccess("");

            await dispatch(
                markNotificationAsRead(notificationId)
            ).unwrap();

            setSuccess("Notification marked as read.");

            await fetchNotifications();
            await fetchUnreadCount();
        } catch (err) {
            setError(
                err?.message || "Notification update nahi hua."
            );
        } finally {
            setActionLoading("");
        }
    };

    // Mark all notifications as read
    const handleMarkAllRead = async () => {
        try {
            setActionLoading("read-all");
            setError("");
            setSuccess("");

            await dispatch(
                markAllNotificationsAsRead()
            ).unwrap();

            setSuccess("All notifications marked as read.");

            await fetchNotifications();
            await fetchUnreadCount();
        } catch (err) {
            setError(
                err?.message || "Notifications update nahi hue."
            );
        } finally {
            setActionLoading("");
        }
    };

    // Delete single notification
    const handleDelete = async (notificationId) => {
        if (!window.confirm("Delete this notification?")) {
            return;
        }

        try {
            setActionLoading(notificationId);
            setError("");
            setSuccess("");

            await dispatch(
                deleteNotification(notificationId)
            ).unwrap();

            setSuccess("Notification deleted successfully.");

            await fetchNotifications();
            await fetchUnreadCount();
        } catch (err) {
            setError(
                err?.message || "Notification delete nahi hua."
            );
        } finally {
            setActionLoading("");
        }
    };

    // Delete all notifications
    const handleDeleteAll = async () => {
        if (!notifications.length) return;

        if (!window.confirm("Delete all your notifications?")) {
            return;
        }

        try {
            setActionLoading("delete-all");
            setError("");
            setSuccess("");

            await dispatch(
                deleteAllNotifications()
            ).unwrap();

            setNotifications([]);
            setCurrentPage(1);
            setTotalPages(1);
            setUnreadCount(0);

            setSuccess("All notifications deleted successfully.");
        } catch (err) {
            setError(
                err?.message || "Notifications delete nahi hue."
            );
        } finally {
            setActionLoading("");
        }
    };

    // Filter change
    const handleFilterChange = (value) => {
        setFilter(value);
        setCurrentPage(1);
        setSuccess("");
        setError("");
    };

    // Date format
    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-5xl">

                {/* Header */}
                <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                    <div>
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                                <BellRing size={25} />
                            </div>

                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                                    Notifications
                                </h1>

                                <p className="mt-1 text-sm text-gray-500">
                                    Stay updated with your latest activities.
                                </p>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleRefresh}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={16}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>

                {/* Summary */}
                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Unread Notifications
                                </p>

                                <h2 className="mt-2 text-3xl font-bold text-blue-600">
                                    {unreadCount}
                                </h2>
                            </div>

                            <div className="rounded-full bg-blue-50 p-3 text-blue-600">
                                <Bell size={25} />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Current Page
                                </p>

                                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                                    {currentPage} / {totalPages}
                                </h2>
                            </div>

                            <div className="rounded-full bg-green-50 p-3 text-green-600">
                                <Inbox size={25} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filters and Actions */}
                <div className="mb-5 flex flex-col justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center">

                    <div className="flex flex-wrap gap-2">

                        {["all", "unread", "read"].map((item) => (
                            <button
                                key={item}
                                onClick={() => handleFilterChange(item)}
                                className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition ${
                                    filter === item
                                        ? "bg-blue-600 text-white"
                                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                            >
                                {item === "all"
                                    ? "All"
                                    : item === "unread"
                                    ? "Unread"
                                    : "Read"}
                            </button>
                        ))}

                    </div>

                    <div className="flex flex-wrap gap-2">

                        <button
                            onClick={handleMarkAllRead}
                            disabled={unreadCount === 0 || !!actionLoading}
                            className="flex items-center justify-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <CheckCheck size={16} />
                            Mark all read
                        </button>

                        <button
                            onClick={handleDeleteAll}
                            disabled={!notifications.length || !!actionLoading}
                            className="flex items-center justify-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Trash2 size={16} />
                            Delete all
                        </button>

                    </div>
                </div>

                {/* Messages */}
                {error && (
                    <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                        <AlertCircle size={18} />
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                        {success}
                    </div>
                )}

                {/* Notification List */}
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-16">
                            <RefreshCw
                                size={30}
                                className="animate-spin text-blue-600"
                            />
                            <p className="mt-3 text-sm text-gray-500">
                                Loading notifications...
                            </p>
                        </div>
                    ) : notifications.length === 0 ? (
                        <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
                            <div className="rounded-full bg-gray-100 p-5 text-gray-400">
                                <Inbox size={35} />
                            </div>

                            <h3 className="mt-4 text-lg font-semibold text-gray-800">
                                No notifications found
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                You don't have any {filter === "all" ? "" : filter} notifications.
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-gray-100">

                            {notifications.map((notification) => {
                                const isRead = notification.isRead;
                                const busy =
                                    actionLoading === notification._id;

                                return (
                                    <div
                                        key={notification._id}
                                        className={`flex flex-col gap-4 p-5 transition sm:flex-row sm:items-start sm:justify-between ${
                                            isRead
                                                ? "bg-white"
                                                : "bg-blue-50/50"
                                        }`}
                                    >

                                        <div className="flex min-w-0 flex-1 gap-3">

                                            <div className={`mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                                                isRead
                                                    ? "bg-gray-100 text-gray-500"
                                                    : "bg-blue-100 text-blue-600"
                                            }`}>
                                                {isRead ? (
                                                    <Bell size={20} />
                                                ) : (
                                                    <BellRing size={20} />
                                                )}
                                            </div>

                                            <div className="min-w-0 flex-1">

                                                <div className="flex flex-wrap items-center gap-2">

                                                    <h3 className="font-semibold text-gray-900">
                                                        {notification.title ||
                                                            notification.type ||
                                                            "Notification"}
                                                    </h3>

                                                    {!isRead && (
                                                        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700">
                                                            New
                                                        </span>
                                                    )}

                                                </div>

                                                <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-gray-600">
                                                    {notification.message ||
                                                        notification.description ||
                                                        "You have received a new notification."}
                                                </p>

                                                <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                                                    <Clock size={14} />
                                                    {formatDate(notification.createdAt)}
                                                </div>

                                            </div>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-2 sm:justify-end">

                                            {!isRead && (
                                                <button
                                                    onClick={() =>
                                                        handleMarkAsRead(notification._id)
                                                    }
                                                    disabled={!!actionLoading}
                                                    title="Mark as read"
                                                    className="flex items-center gap-1.5 rounded-lg bg-green-50 px-3 py-2 text-xs font-medium text-green-700 hover:bg-green-100 disabled:opacity-50"
                                                >
                                                    <Check size={15} />
                                                    Read
                                                </button>
                                            )}

                                            <button
                                                onClick={() =>
                                                    handleDelete(notification._id)
                                                }
                                                disabled={!!actionLoading}
                                                title="Delete notification"
                                                className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100 disabled:opacity-50"
                                            >
                                                {busy ? (
                                                    <RefreshCw
                                                        size={17}
                                                        className="animate-spin"
                                                    />
                                                ) : (
                                                    <Trash2 size={17} />
                                                )}
                                            </button>

                                        </div>

                                    </div>
                                );
                            })}

                        </div>
                    )}

                </div>

                {/* Pagination */}
                {!loading && notifications.length > 0 && (
                    <div className="mt-5 flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4">

                        <button
                            onClick={() =>
                                setCurrentPage((prev) => Math.max(1, prev - 1))
                            }
                            disabled={currentPage === 1}
                            className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <ChevronLeft size={17} />
                            Previous
                        </button>

                        <span className="text-sm font-medium text-gray-600">
                            Page {currentPage} of {totalPages}
                        </span>

                        <button
                            onClick={() =>
                                setCurrentPage((prev) =>
                                    Math.min(totalPages, prev + 1)
                                )
                            }
                            disabled={currentPage >= totalPages}
                            className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                            <ChevronRight size={17} />
                        </button>

                    </div>
                )}

            </div>
        </div>
    );
};

export default Notifications;
