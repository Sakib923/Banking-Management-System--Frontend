import { useState } from "react";
import Icon from "./Icon";
import { Link } from "react-router";
import { initialNotifications } from "../data/notification";
export default function Header() {

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
        const [notificationsOpen, setNotificationsOpen] = useState(false);
        const [notifications, setNotifications] = useState(initialNotifications);
        const unreadNotificationCount = notifications.filter(
            (notification) => !notification.isRead,
        ).length;
    
        function markNotificationRead(notificationId) {
            setNotifications((currentNotifications) =>
                currentNotifications.map((notification) =>
                    notification.id === notificationId
                        ? { ...notification, isRead: true }
                        : notification,
                ),
            );
        }
    
        function markAllNotificationsRead() {
            setNotifications((currentNotifications) =>
                currentNotifications.map((notification) => ({ ...notification, isRead: true })),
            );
        }


    return (
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
            <div className="flex h-18 items-center justify-between gap-4 px-4 sm:px-7 lg:px-10">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
                        aria-expanded={mobileMenuOpen}
                        aria-label={
                            mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
                        }
                        className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-700 lg:hidden"
                    >
                        <span className="flex flex-col gap-1">
                            <span className="h-0.5 w-4 rounded bg-current" />
                            <span className="h-0.5 w-4 rounded bg-current" />
                            <span className="h-0.5 w-4 rounded bg-current" />
                        </span>
                    </button>
                    <a
                        href="#overview"
                        className="flex items-center gap-2 text-base font-semibold tracking-tight text-slate-900 lg:hidden"
                    >
                        <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-600 text-white">
                            <Icon name="bank" className="h-4.5 w-4.5" />
                        </span>
                        Banking
                    </a>
                    <label className="hidden h-10 w-[min(34vw,320px)] items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-slate-400 sm:flex">
                        <Icon name="search" className="h-4.5 w-4.5" />
                        <span className="sr-only">Search transactions or services</span>
                        <input
                            type="search"
                            placeholder="Search anything..."
                            className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                        />
                        <kbd className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400 md:inline">
                            ⌘ K
                        </kbd>
                    </label>
                </div>
                <div className="flex items-center gap-3 sm:gap-4">
                    <span className="hidden rounded-full bg-violet-50 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-violet-700 uppercase sm:inline-flex">
                        Demo account
                    </span>
                    <div className="relative">
                        <button
                            type="button"
                            aria-label={`Notifications, ${unreadNotificationCount} unread`}
                            aria-expanded={notificationsOpen}
                            aria-controls="notifications-panel"
                            onClick={() => setNotificationsOpen((isOpen) => !isOpen)}
                            className="relative grid h-10 w-10 place-items-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                        >
                            <Icon name="bell" className="h-5 w-5" />
                            {unreadNotificationCount > 0 && (
                                <span className="absolute -top-1 -right-1 grid h-4.5 min-w-4.5 place-items-center rounded-full border-2 border-white bg-violet-600 px-1 text-[9px] font-bold text-white">
                                    {unreadNotificationCount}
                                </span>
                            )}
                        </button>
                        {notificationsOpen && (
                            <section
                                id="notifications-panel"
                                aria-labelledby="notifications-title"
                                className="absolute top-12 right-0 z-30 w-[min(90vw,360px)] overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-[0_16px_50px_rgba(15,23,42,0.18)]"
                            >
                                <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3.5">
                                    <div>
                                        <h2
                                            id="notifications-title"
                                            className="text-sm font-semibold text-slate-900"
                                        >
                                            Notifications
                                        </h2>
                                        <p className="mt-0.5 text-xs text-slate-500">
                                            {unreadNotificationCount} unread
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={markAllNotificationsRead}
                                        disabled={unreadNotificationCount === 0}
                                        className="text-xs font-semibold text-violet-700 hover:text-violet-900 disabled:cursor-default disabled:text-slate-400"
                                    >
                                        Mark all read
                                    </button>
                                </div>
                                {notifications.length > 0 ? (
                                    <ul className="max-h-[min(60vh,420px)] divide-y divide-slate-100 overflow-y-auto">
                                        {notifications.map((notification) => (
                                            <li
                                                key={notification.id}
                                                className={`px-4 py-3 ${
                                                    notification.isRead
                                                        ? 'bg-white'
                                                        : 'bg-violet-50/50'
                                                }`}
                                            >
                                                <div className="flex items-start gap-3">
                                                    <span
                                                        aria-hidden="true"
                                                        className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                                                            notification.isRead
                                                                ? 'bg-slate-300'
                                                                : 'bg-violet-600'
                                                        }`}
                                                    />
                                                    <div className="min-w-0 flex-1">
                                                        <Link
                                                            to={notification.to}
                                                            onClick={() => {
                                                                markNotificationRead(
                                                                    notification.id,
                                                                );
                                                                setNotificationsOpen(false);
                                                            }}
                                                            className="block rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                                                        >
                                                            <span className="block text-xs font-semibold text-slate-800">
                                                                {notification.title}
                                                            </span>
                                                            <span className="mt-1 block text-xs leading-5 text-slate-600">
                                                                {notification.message}
                                                            </span>
                                                            <span className="mt-1 block text-[10px] text-slate-400">
                                                                {notification.time}
                                                            </span>
                                                        </Link>
                                                        {!notification.isRead && (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    markNotificationRead(
                                                                        notification.id,
                                                                    )
                                                                }
                                                                className="mt-2 text-[10px] font-semibold text-violet-700 hover:text-violet-900"
                                                            >
                                                                Mark as read
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="px-4 py-8 text-center text-sm text-slate-500">
                                        You&apos;re all caught up.
                                    </p>
                                )}
                            </section>
                        )}
                    </div>
                    <Link
                        to="/profile"
                        className="grid h-9 w-9 place-items-center rounded-full bg-[#e8dff8] text-xs font-bold text-violet-800"
                    >
                        AM
                        <span className="sr-only">Alex Morgan profile</span>
                    </Link>
                </div>
            </div>
            {mobileMenuOpen && (
                <div className="border-t border-slate-200 bg-[#17151f] px-4 py-5 sm:px-7 lg:hidden">
                    <Brand />
                    <div className="mt-5">
                        <NavigationLinks onNavigate={() => setMobileMenuOpen(false)} />
                    </div>
                </div>
            )}
        </header>
    );
}
