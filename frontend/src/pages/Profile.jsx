import { useState } from "react";
import {
  User,
  Mail,
  ShieldCheck,
  Crown,
  FileText,
  HardDrive,
  CalendarDays,
  Edit3,
  Camera,
  Save,
  X,
  Check,
  Sparkles,
  LogOut,
  Trash2,
  ChevronRight,
} from "lucide-react";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  // Temporary profile data
  const [profile, setProfile] = useState({
    name: "Student",
    email: "student@example.com",
    bio: "Learning something new every day.",
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    setIsEditing(false);
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-background px-5 py-8 md:px-10">

      {/* Header */}
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold text-muted">
          Account / Profile
        </p>

        <h1 className="text-3xl font-black tracking-tight text-dark md:text-4xl">
          My Profile<span className="text-green-600">.</span>
        </h1>

        <p className="mt-2 text-sm text-muted">
          Manage your personal information and account settings.
        </p>
      </div>

      {/* Profile Overview */}
      <div className="soft-shadow mb-8 rounded-3xl border border-border bg-white p-6 md:p-8">

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

          <div className="flex items-center gap-5">

            {/* Avatar */}
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-primary text-3xl font-black text-dark">
              {profile.name.charAt(0).toUpperCase()}

              <button
                className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-dark text-white"
                title="Change profile picture"
              >
                <Camera size={14} />
              </button>
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-dark">
                {profile.name}
              </h2>

              <p className="mt-1 text-sm text-muted">
                {profile.email}
              </p>

              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#F9D96B]/30 px-3 py-1 text-xs font-bold text-dark">
                <Crown size={14} />
                Free Plan
              </div>
            </div>

          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-bold text-dark transition hover:bg-background"
          >
            {isEditing ? <X size={17} /> : <Edit3 size={17} />}

            {isEditing ? "Cancel Editing" : "Edit Profile"}
          </button>

        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* Personal Information */}
        <div className="soft-shadow rounded-3xl border border-border bg-white p-6 lg:col-span-2">

          <div className="mb-7 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-dark">
                Personal Information
              </h2>

              <p className="mt-1 text-sm text-muted">
                Your basic account information.
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/30">
              <User size={20} />
            </div>
          </div>

          {isEditing ? (
            <div className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-bold text-dark">
                  Full Name
                </label>

                <input
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-dark">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-dark">
                  Bio
                </label>

                <textarea
                  name="bio"
                  value={profile.bio}
                  onChange={handleChange}
                  rows="3"
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>

              <button
                onClick={handleSave}
                className="flex items-center gap-2 rounded-xl bg-dark px-5 py-3 text-sm font-bold text-white transition hover:bg-black"
              >
                <Save size={17} />
                Save Changes
              </button>

            </div>
          ) : (
            <div className="space-y-6">

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-background p-3">
                  <User size={19} />
                </div>

                <div>
                  <p className="text-xs font-semibold text-muted">
                    Full Name
                  </p>

                  <p className="mt-1 font-bold text-dark">
                    {profile.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-background p-3">
                  <Mail size={19} />
                </div>

                <div>
                  <p className="text-xs font-semibold text-muted">
                    Email Address
                  </p>

                  <p className="mt-1 font-bold text-dark">
                    {profile.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-background p-3">
                  <Sparkles size={19} />
                </div>

                <div>
                  <p className="text-xs font-semibold text-muted">
                    About Me
                  </p>

                  <p className="mt-1 font-bold text-dark">
                    {profile.bio}
                  </p>
                </div>
              </div>

            </div>
          )}

          {saved && (
            <div className="mt-5 flex items-center gap-2 rounded-xl bg-primary/20 p-3 text-sm font-semibold text-dark">
              <Check size={17} />
              Profile changes saved locally.
            </div>
          )}

        </div>

        {/* Subscription */}
        <div className="soft-shadow rounded-3xl border border-border bg-white p-6">

          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-dark">
              Subscription
            </h2>

            <Crown size={21} />
          </div>

          <div className="rounded-2xl bg-[#F9D96B]/40 p-5">

            <p className="text-sm font-semibold text-dark/70">
              Current Plan
            </p>

            <h3 className="mt-2 text-3xl font-black text-dark">
              Free
            </h3>

            <p className="mt-2 text-xs leading-5 text-dark/70">
              Enjoy the essential features of StudyMate AI.
            </p>

          </div>

          <div className="mt-6 space-y-4">

            {[
              "PDF document management",
              "AI-powered learning",
              "Document summarization",
            ].map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-2 text-sm text-dark"
              >
                <Check size={17} className="text-green-600" />
                {feature}
              </div>
            ))}

          </div>

          <button
            onClick={() => alert("Subscription plans coming soon!")}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-dark py-3 text-sm font-bold text-white transition hover:bg-black"
          >
            Explore Plans
            <ChevronRight size={17} />
          </button>

        </div>

      </div>

      {/* Account Information */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">

        <div className="soft-shadow rounded-3xl border border-border bg-white p-6">

          <h2 className="mb-5 text-lg font-extrabold text-dark">
            Account Overview
          </h2>

          <div className="space-y-5">

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText size={19} className="text-muted" />

                <span className="text-sm text-muted">
                  Documents Uploaded
                </span>
              </div>

              <span className="font-bold text-dark">
                --
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <HardDrive size={19} className="text-muted" />

                <span className="text-sm text-muted">
                  Storage Used
                </span>
              </div>

              <span className="font-bold text-dark">
                --
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CalendarDays size={19} className="text-muted" />

                <span className="text-sm text-muted">
                  Member Since
                </span>
              </div>

              <span className="font-bold text-dark">
                Not available
              </span>
            </div>

          </div>

        </div>

        {/* Security */}
        <div className="soft-shadow rounded-3xl border border-border bg-white p-6">

          <h2 className="mb-5 text-lg font-extrabold text-dark">
            Account & Security
          </h2>

          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-primary/30 p-3">
              <ShieldCheck size={21} />
            </div>

            <div>
              <h3 className="font-bold text-dark">
                Account Security
              </h3>

              <p className="mt-1 text-sm leading-6 text-muted">
                Authentication and password management will be available
                once backend authentication is implemented.
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-border pt-5">

            <button
              onClick={() => alert("Sign out will be available after authentication is implemented.")}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-muted transition hover:bg-background hover:text-dark"
            >
              <LogOut size={18} />
              Sign Out
            </button>

            <button
              onClick={() => alert("Account deletion will be available after backend integration.")}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
            >
              <Trash2 size={18} />
              Delete Account
            </button>

          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="mt-10 pb-5 text-center text-xs text-muted">
        StudyMate AI · Your learning companion
      </div>

    </div>
  );
}