import { useState } from "react";

import {
  Search,
  Bell,
  X,
  FileText,
  Sparkles,
  CheckCheck,
} from "lucide-react";

export default function Topbar({ setActivePage, onSearch }) {
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Demo notifications
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Welcome to StudyMate AI!",
      message: "Your AI learning companion is ready.",
      time: "Just now",
      icon: Sparkles,
      unread: true,
    },
    {
      id: 2,
      title: "Your library is ready",
      message: "Upload your first PDF to get started.",
      time: "Recently",
      icon: FileText,
      unread: true,
    },
  ]);

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  const handleMarkAllRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  };

  // Search documents
  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    onSearch?.(query);

    setShowSearch(false);
  };

  // Navigation
  const handleNavigation = (page) => {
    setActivePage(page);
    setShowSearch(false);
    setShowNotifications(false);
  };

  return (
    <header className="sticky top-0 z-40 flex h-20 items-center justify-end border-b border-border bg-sidebar px-6 md:px-10">

      <div className="flex items-center gap-5">

        {/* SEARCH */}
        <div className="relative flex items-center">

          {showSearch && (
            <form
              onSubmit={handleSearch}
              className="absolute right-12 top-1/2 w-64 -translate-y-1/2"
            >
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search documents..."
                className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-dark outline-none transition focus:border-primary"
              />
            </form>
          )}

          <button
            type="button"
            onClick={() => {
              setShowSearch((previous) => !previous);
              setShowNotifications(false);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full text-muted transition hover:bg-background hover:text-dark"
            title="Search"
            aria-label="Search"
          >
            {showSearch ? <X size={23} /> : <Search size={23} />}
          </button>

        </div>

        {/* NOTIFICATIONS */}
        <div className="relative">

          <button
            type="button"
            onClick={() => {
              setShowNotifications((previous) => !previous);
              setShowSearch(false);
            }}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-muted transition hover:bg-background hover:text-dark"
            title="Notifications"
            aria-label="Notifications"
          >
            <Bell size={23} strokeWidth={1.9} />

            {unreadCount > 0 && (
              <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full border-2 border-sidebar bg-green-500" />
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-14 z-50 w-[340px] overflow-hidden rounded-2xl border border-border bg-white shadow-xl">

              {/* Header */}
              <div className="flex items-center justify-between border-b border-border p-4">

                <div>
                  <h3 className="font-extrabold text-dark">
                    Notifications
                  </h3>

                  <p className="mt-1 text-xs text-muted">
                    {unreadCount} unread notifications
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleMarkAllRead}
                  className="flex items-center gap-1 text-xs font-bold text-green-700 hover:text-green-900"
                >
                  <CheckCheck size={15} />
                  Mark all read
                </button>

              </div>

              {/* Notification List */}
              <div className="max-h-80 overflow-y-auto">

                {notifications.length > 0 ? (
                  notifications.map((notification) => {
                    const Icon = notification.icon;

                    return (
                      <div
                        key={notification.id}
                        className={`flex gap-3 border-b border-border p-4 transition hover:bg-background ${
                          notification.unread ? "bg-primary/10" : ""
                        }`}
                      >

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/40 text-dark">
                          <Icon size={19} />
                        </div>

                        <div className="min-w-0 flex-1">

                          <div className="flex items-center justify-between gap-2">

                            <p className="text-sm font-bold text-dark">
                              {notification.title}
                            </p>

                            {notification.unread && (
                              <span className="h-2 w-2 shrink-0 rounded-full bg-green-500" />
                            )}

                          </div>

                          <p className="mt-1 text-xs leading-5 text-muted">
                            {notification.message}
                          </p>

                          <p className="mt-2 text-[11px] text-muted">
                            {notification.time}
                          </p>

                        </div>

                      </div>
                    );
                  })
                ) : (
                  <div className="p-8 text-center">

                    <Bell
                      size={30}
                      className="mx-auto mb-3 text-muted"
                    />

                    <p className="text-sm font-bold text-dark">
                      No notifications
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      You're all caught up!
                    </p>

                  </div>
                )}

              </div>

              {/* Footer */}
              <div className="border-t border-border p-3">

                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  className="w-full rounded-xl py-2 text-xs font-bold text-muted transition hover:bg-background hover:text-dark"
                >
                  Close
                </button>

              </div>

            </div>
          )}

        </div>

        {/* PROFILE AVATAR */}
        <button
          type="button"
          onClick={() => handleNavigation("Profile")}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-extrabold text-dark transition hover:scale-105 hover:shadow-md"
          title="My Profile"
          aria-label="Open profile"
        >
          G
        </button>

      </div>

    </header>
  );
}