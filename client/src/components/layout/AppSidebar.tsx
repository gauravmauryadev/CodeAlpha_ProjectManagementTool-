"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  ListChecks,
  Calendar,
  BarChart,
  Users,
  MessageSquare,
  Settings,
  Bell,
  Shield,
  LogOut,
  X,
  Plus,
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useProjectStore } from "@/store/useProjectStore";
import { cn } from "@/lib/utils";

const DiscordIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 127.14 96.36"
    fill="currentColor"
    {...props}
  >
    <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.5-5c1-.73,2-1.5,2.92-2.3a75.6,75.6,0,0,0,72.16,0c.93.8,1.91,1.57,2.92,2.3a68.43,68.43,0,0,1-10.5,5,77.7,77.7,0,0,0,6.63,10.85,105.73,105.73,0,0,0,31-18.83C129,50.7,122.64,27.78,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z" />
  </svg>
);

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/projects", icon: FolderKanban, label: "Projects" },
  { href: "/tasks", icon: ListChecks, label: "Tasks" },
  { href: "/calendar", icon: Calendar, label: "Calendar" },
  { href: "/analytics", icon: BarChart, label: "Analytics" },
  { href: "/teams", icon: Users, label: "Team" },
  { href: "/discord", icon: MessageSquare, label: "Messages" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

interface AppSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AppSidebar({ isOpen, onClose }: AppSidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  return (
    <>
      {/* Dark overlay when sidebar is open on mobile */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-[55] transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          // Base styles
          "fixed left-0 top-0 h-screen bg-[#0d131f] border-r border-slate-800/90 flex flex-col py-5 shadow-sm z-[60] transition-all duration-300",
          // Desktop - always visible expanded
          "md:w-[260px] md:translate-x-0",
          // Mobile - slide in/out
          isOpen ? "w-[260px] translate-x-0" : "w-[260px] -translate-x-full md:translate-x-0"
        )}
      >
        {/* Close button - mobile only */}
        <button
          onClick={onClose}
          className="md:hidden w-10 h-10 rounded-md flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all mb-2 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Logo */}
        <Link
          href="/dashboard"
          onClick={onClose}
          className="flex items-center gap-3 px-6 mb-8 mt-2 transition-transform hover:scale-[1.02]"
          title="Omnidesk"
        >
          <img src="/logo.svg" alt="Omnidesk" className="w-10 h-10 rounded-xl shrink-0 shadow-lg" />
          <div className="hidden md:flex flex-col">
            <span className="text-white font-bold text-xl tracking-tight leading-none">Omnidesk</span>
            <span className="text-[9px] font-bold tracking-widest text-slate-500 uppercase mt-1">Enterprise Plan</span>
          </div>
        </Link>

        {/* Nav Items */}
        <nav className="flex-1 flex flex-col gap-2 w-full px-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "w-full h-11 rounded-xl flex items-center gap-3 px-4 transition-all group",
                  isActive
                    ? "bg-[#1e293b] border border-slate-700/80 text-white font-semibold shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-[#161f31] font-medium"
                )}
              >
                <item.icon className={cn("w-5 h-5 shrink-0", isActive ? "text-teal-400" : "text-slate-400 group-hover:text-slate-200")} />
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}

          {/* Admin Link (conditional) */}
          {user?.role === "admin" && (
            <Link
              href="/admin"
              onClick={onClose}
              className={cn(
                "w-full h-11 rounded-xl flex items-center gap-3 px-4 transition-all group mt-2",
                pathname === "/admin"
                  ? "bg-[#1e293b] border border-slate-700/80 text-white font-semibold shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-[#161f31] font-medium"
              )}
            >
              <Shield className="w-5 h-5 shrink-0" />
              <span className="text-sm">Admin Panel</span>
            </Link>
          )}
        </nav>

        {/* Bottom Section */}
        <div className="px-6 w-full mt-auto flex flex-col gap-3">
          <button
            onClick={() => { useProjectStore.getState().setCreateModalOpen(true); onClose(); }}
            className="w-full h-11 rounded-xl flex items-center justify-center gap-2 bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold shadow-md shadow-teal-500/20 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm">New Project</span>
          </button>

          <button
            onClick={() => { logout(); onClose(); }}
            className="w-full h-11 rounded-xl flex items-center gap-3 px-4 text-slate-400 hover:bg-slate-800 hover:text-white transition-all cursor-pointer font-medium"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
