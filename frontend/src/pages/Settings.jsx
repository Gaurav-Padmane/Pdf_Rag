import { useState } from "react";

import {
  User,
  Bell,
  Palette,
  Sparkles,
  Shield,
  ChevronRight,
  Camera,
  Save,
} from "lucide-react";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("Profile");

  const [profile, setProfile] = useState({
    name: "Student",
    email: "student@example.com",
    bio: "Learning something new every day.",
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    studyReminders: false,
    responseLength: "Detailed",
    theme: "Light",
  });

  const menu = [
    { name: "Profile", icon: User },
    { name: "Preferences", icon: Palette },
    { name: "AI Settings", icon: Sparkles },
    { name: "Notifications", icon: Bell },
    { name: "Privacy", icon: Shield },
  ];

  const updateProfile = (key, value) => {
    setProfile((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const updatePreference = (key, value) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = () => {
    console.log("Profile:", profile);
    console.log("Preferences:", preferences);
    alert("Settings saved locally for this session.");
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Heading */}
      <section>
        <h1 className="text-3xl font-black tracking-tight">
          Settings<span className="text-green-600">.</span>
        </h1>

        <p className="mt-2 text-sm text-muted">
          Manage your account and customize your learning experience.
        </p>
      </section>

      {/* Settings Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">

        {/* Navigation */}
        <aside className="h-fit rounded-2xl border border-border bg-white p-3">

          {menu.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.name;

            return (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-[#E7F5D8] text-dark"
                    : "text-muted hover:bg-background hover:text-dark"
                }`}
              >

                <span className="flex items-center gap-3">
                  <Icon size={18} />
                  {item.name}
                </span>

                <ChevronRight size={16} />

              </button>
            );
          })}

        </aside>

        {/* Content */}
        <section className="rounded-2xl border border-border bg-white p-6 md:p-8">

          {/* Profile */}
          {activeTab === "Profile" && (
            <div className="space-y-7">

              <div>
                <h2 className="text-xl font-extrabold">
                  Profile Information
                </h2>

                <p className="mt-1 text-sm text-muted">
                  Update your personal information.
                </p>
              </div>

              <div className="flex items-center gap-5">

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E7F5D8] text-2xl font-black">
                  {profile.name.charAt(0).toUpperCase()}
                </div>

                <button className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold">
                  <Camera size={16} />
                  Change Photo
                </button>

              </div>

              <div className="space-y-5">

                <InputField
                  label="Full Name"
                  value={profile.name}
                  onChange={(value) => updateProfile("name", value)}
                />

                <InputField
                  label="Email Address"
                  value={profile.email}
                  onChange={(value) => updateProfile("email", value)}
                />

                <div>
                  <label className="mb-2 block text-sm font-bold">
                    About Me
                  </label>

                  <textarea
                    value={profile.bio}
                    onChange={(e) => updateProfile("bio", e.target.value)}
                    rows={3}
                    className="w-full resize-none rounded-xl border border-border bg-background p-4 text-sm outline-none focus:border-dark"
                  />
                </div>

              </div>

            </div>
          )}

          {/* Preferences */}
          {activeTab === "Preferences" && (
            <div className="space-y-7">

              <div>
                <h2 className="text-xl font-extrabold">
                  Appearance
                </h2>

                <p className="mt-1 text-sm text-muted">
                  Customize how StudyMate AI looks.
                </p>
              </div>

              <div>
                <label className="mb-3 block text-sm font-bold">
                  Theme
                </label>

                <div className="flex flex-wrap gap-3">

                  {["Light", "Dark", "System"].map((theme) => (
                    <button
                      key={theme}
                      onClick={() => updatePreference("theme", theme)}
                      className={`rounded-xl border px-5 py-3 text-sm font-semibold ${
                        preferences.theme === theme
                          ? "border-dark bg-[#E7F5D8]"
                          : "border-border"
                      }`}
                    >
                      {theme}
                    </button>
                  ))}

                </div>

                <p className="mt-2 text-xs text-muted">
                  Theme selection is currently a preference only.
                </p>

              </div>

            </div>
          )}

          {/* AI Settings */}
          {activeTab === "AI Settings" && (
            <div className="space-y-7">

              <div>
                <h2 className="text-xl font-extrabold">
                  AI Preferences
                </h2>

                <p className="mt-1 text-sm text-muted">
                  Customize how your AI assistant responds.
                </p>
              </div>

              <div>
                <label className="mb-3 block text-sm font-bold">
                  Response Length
                </label>

                <select
                  value={preferences.responseLength}
                  onChange={(e) =>
                    updatePreference("responseLength", e.target.value)
                  }
                  className="w-full rounded-xl border border-border bg-background p-4 text-sm outline-none"
                >
                  <option>Concise</option>
                  <option>Balanced</option>
                  <option>Detailed</option>
                </select>
              </div>

            </div>
          )}

          {/* Notifications */}
          {activeTab === "Notifications" && (
            <div className="space-y-7">

              <div>
                <h2 className="text-xl font-extrabold">
                  Notifications
                </h2>

                <p className="mt-1 text-sm text-muted">
                  Manage your notification preferences.
                </p>
              </div>

              <Toggle
                title="Email Notifications"
                description="Receive important updates through email."
                enabled={preferences.emailNotifications}
                onChange={(value) =>
                  updatePreference("emailNotifications", value)
                }
              />

              <Toggle
                title="Study Reminders"
                description="Receive reminders to continue learning."
                enabled={preferences.studyReminders}
                onChange={(value) =>
                  updatePreference("studyReminders", value)
                }
              />

            </div>
          )}

          {/* Privacy */}
          {activeTab === "Privacy" && (
            <div className="space-y-5">

              <div>
                <h2 className="text-xl font-extrabold">
                  Privacy & Security
                </h2>

                <p className="mt-1 text-sm text-muted">
                  Manage your account security.
                </p>
              </div>

              <div className="rounded-xl bg-background p-5">
                <h3 className="font-bold">
                  Account Security
                </h3>

                <p className="mt-2 text-sm text-muted">
                  Password management and account deletion will be implemented with backend authentication.
                </p>
              </div>

            </div>
          )}

          {/* Save */}
          <div className="mt-10 flex justify-end border-t border-border pt-6">

            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-full bg-dark px-6 py-3 text-sm font-bold text-white transition hover:bg-black"
            >
              <Save size={17} />
              Save Changes
            </button>

          </div>

        </section>

      </div>

    </div>
  );
}

function InputField({ label, value, onChange }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold">
        {label}
      </label>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-border bg-background p-4 text-sm outline-none focus:border-dark"
      />
    </div>
  );
}

function Toggle({ title, description, enabled, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border pb-5">

      <div>
        <h3 className="text-sm font-bold">
          {title}
        </h3>

        <p className="mt-1 text-xs text-muted">
          {description}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onChange(!enabled)}
        aria-pressed={enabled}
        className={`h-7 w-12 shrink-0 rounded-full p-1 transition ${
          enabled ? "bg-dark" : "bg-gray-300"
        }`}
      >
        <span
          className={`block h-5 w-5 rounded-full bg-white transition ${
            enabled ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>

    </div>
  );
}

