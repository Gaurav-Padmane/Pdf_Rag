import {
  LayoutDashboard,
  Library,
  MessageSquare,
  Settings,
  CircleHelp,
  GraduationCap,
  Sparkles,
  FileText,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "My Library", icon: Library },
  { name: "Document Workspace", icon: FileText },
  { name: "AI Chat", icon: MessageSquare },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-border bg-sidebar">

      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-border px-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary">
          <GraduationCap size={25} strokeWidth={2.5} />
        </div>

        <div>
          <h1 className="text-lg font-black tracking-tight">
            StudyMate AI<span className="text-green-600">.</span>
          </h1>

          <p className="text-xs text-muted">
            Your learning companion
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-3 overflow-y-auto px-4 py-8">
        <p className="mb-5 px-3 text-xs font-bold uppercase tracking-widest text-muted">
          Workspace
        </p>

        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.name;

          return (
            <button
              key={item.name}
              onClick={() => setActivePage(item.name)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-bold transition-all ${
                isActive
                  ? "bg-primary text-dark"
                  : "text-muted hover:bg-background hover:text-dark"
              }`}
            >
              <Icon size={20} strokeWidth={2.2} />
              {item.name}
            </button>
          );
        })}
      </nav>

      {/* Upgrade Card */}
      <div className="mx-4 mb-5 rounded-2xl bg-[#F9D96B] p-4">
        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/60">
          <Sparkles size={19} />
        </div>

        <h3 className="font-extrabold">
          Study smarter!
        </h3>

        <p className="mt-1 text-xs leading-5 text-dark/70">
          Your personal AI study partner is ready.
        </p>

        <button
          onClick={() => setActivePage("AI Chat")}
          className="mt-4 w-full rounded-xl bg-dark py-2.5 text-xs font-bold text-white transition hover:bg-black"
        >
          Start Learning
        </button>
      </div>

      {/* Bottom Navigation */}
      <div className="space-y-2 border-t border-border px-4 py-5">

        {/* Settings */}
        <button
          onClick={() => setActivePage("Settings")}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
            activePage === "Settings"
              ? "bg-primary text-dark"
              : "text-muted hover:bg-background hover:text-dark"
          }`}
        >
          <Settings size={19} />
          Settings
        </button>

        {/* Help & Support */}
        <button
          onClick={() => setActivePage("Help & Support")}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
            activePage === "Help & Support"
              ? "bg-primary text-dark"
              : "text-muted hover:bg-background hover:text-dark"
          }`}
        >
          <CircleHelp size={19} />
          Help & Support
        </button>

        {/* User Profile */}
        <button
          onClick={() => setActivePage("Profile")}
          className={`mt-4 flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
            activePage === "Profile"
              ? "bg-primary/30"
              : "bg-background hover:bg-primary/20"
          }`}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-extrabold text-dark">
            G
          </div>

          <div className="min-w-0">
            <p className="text-sm font-bold text-dark">
              Student
            </p>

            <p className="text-xs text-muted">
              Free Plan
            </p>
          </div>
        </button>

      </div>
    </aside>
  );
}