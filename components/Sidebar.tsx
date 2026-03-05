"use client";

import {
  LayoutDashboard,
  ShieldAlert,
  FileText,
  Settings,
  Zap,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: false },
  { icon: ShieldAlert, label: "Engagements", active: true },
  { icon: FileText, label: "Reports", active: false },
  { icon: Settings, label: "Settings", active: false },
];

export default function Sidebar() {
  return (
    <aside
      className="flex flex-col h-screen w-64 shrink-0 sticky top-0"
      style={{ background: "#1a1f36" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-6 py-5 border-b border-white/10">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: "#0d9488" }}
        >
          <Zap size={16} color="white" fill="white" />
        </div>
        <span className="text-white font-bold text-lg tracking-tight">
          Vexer
        </span>
        <span
          className="ml-auto text-xs font-semibold px-1.5 py-0.5 rounded"
          style={{ background: "#0d9488", color: "white" }}
        >
          AI
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group ${
                item.active
                  ? "text-white"
                  : "text-white/50 hover:text-white/80 hover:bg-white/5"
              }`}
              style={
                item.active
                  ? { background: "rgba(13,148,136,0.2)", color: "white" }
                  : {}
              }
            >
              <Icon
                size={18}
                style={item.active ? { color: "#0d9488" } : {}}
              />
              {item.label}
              {item.active && (
                <ChevronRight size={14} className="ml-auto" style={{ color: "#0d9488" }} />
              )}
            </button>
          );
        })}
      </nav>

      {/* Workspace badge */}
      <div className="px-4 pb-3">
        <div
          className="rounded-lg px-3 py-2.5"
          style={{ background: "rgba(13,148,136,0.1)", border: "1px solid rgba(13,148,136,0.2)" }}
        >
          <p className="text-xs font-semibold" style={{ color: "#0d9488" }}>Enterprise Plan</p>
          <p className="text-xs text-white/40 mt-0.5">3 of 10 engagements used</p>
          <div className="mt-2 h-1 rounded-full bg-white/10">
            <div className="h-1 rounded-full w-[30%]" style={{ background: "#0d9488" }} />
          </div>
        </div>
      </div>

      {/* User */}
      <div className="px-4 pb-5 pt-2 border-t border-white/10">
        <div className="flex items-center gap-3 mt-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
            style={{ background: "linear-gradient(135deg, #0d9488, #0a7a72)" }}
          >
            JD
          </div>
          <div className="min-w-0">
            <p className="text-white text-sm font-medium truncate">Jane Doe</p>
            <p className="text-white/40 text-xs truncate">jane@acme-health.com</p>
          </div>
          <Settings size={14} className="ml-auto shrink-0 text-white/30 hover:text-white/60 cursor-pointer" />
        </div>
      </div>
    </aside>
  );
}
