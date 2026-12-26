"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import AppSidebar from "./AppSidebar";
import FloatingIcons from "./FloatingIcons";
import CreateProjectModal from "../project/CreateProjectModal";
import { User, LogOut, Sun, Moon, Menu, ArrowLeft, Search, Bell } from "lucide-react";
import Link from "next/link";
import { cn, getInitials, getAvatarColor } from "@/lib/utils";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, token, syncProfile } = useAuthStore();
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains("dark")) {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  useEffect(() => {
    if (mounted) {
      // Direct check of localStorage to prevent premature redirect during Zustand hydration
      const localToken = localStorage.getItem("token");
      const authStorage = localStorage.getItem("auth-storage");
      
      const hasStoredAuth = localToken || (authStorage && JSON.parse(authStorage).state?.token);

      if (!hasStoredAuth && (!token || !user)) {
        router.push("/login");
      }
    }
  }, [mounted, token, user, router]);

  useEffect(() => {
    if (mounted && token && user) {
      syncProfile();
    }
  }, [mounted, token, user, syncProfile]);

  // Render spinner during server-side render & before hydration on client
  if (!mounted || !token || !user) {
    return (
      <div className="min-h-screen bg-[#eef2f6] dark:bg-gradient-to-br dark:from-[#07050F] dark:via-[#0E0A22] dark:to-[#05030A] text-slate-800 dark:text-slate-100 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0e17] text-slate-100 flex relative overflow-hidden font-sans">
      <div className="relative z-10 flex flex-row w-full h-[100dvh]">
        <AppSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 min-w-0 lg:ml-[260px] flex flex-col h-[100dvh] relative overflow-x-hidden animate-fade-in-up">
          {/* Mobile & Tablet Top Bar */}
          <div className="flex lg:hidden flex-col sticky top-0 z-[50] bg-[#0d131f]/95 backdrop-blur-xl border-b border-slate-800/90">
            <div className="flex items-center justify-between px-3 sm:px-5 py-2.5 sm:py-3 gap-2">
              {/* Left: Hamburger + Back + Logo */}
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <button
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Open navigation menu"
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer shrink-0"
                >
                  <Menu className="w-5 h-5 text-slate-200" />
                </button>
                
                {pathname !== "/dashboard" && pathname !== "/" && (
                  <button
                    onClick={() => router.back()}
                    aria-label="Go back"
                    className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer shrink-0 text-slate-300 hover:text-white"
                  >
                    <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                )}

                <Link href="/dashboard" className="flex items-center gap-2 min-w-0">
                  <img src="/logo.svg" alt="Omnidesk" className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg shrink-0" />
                  <span className="text-base sm:text-lg font-extrabold text-slate-100 tracking-tight truncate">
                    Omnidesk
                  </span>
                </Link>
              </div>

              {/* Tablet inline search */}
              <div className="hidden sm:block flex-1 max-w-xs mx-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search projects..."
                    className="w-full pl-9 pr-3 py-1.5 bg-[#161f31] border border-slate-700/80 rounded-full text-xs text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 transition-colors"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.currentTarget.value) {
                        router.push('/projects?search=' + encodeURIComponent(e.currentTarget.value));
                      }
                    }}
                  />
                </div>
              </div>

              {/* Right: Search (xs) + Theme + Logout + Avatar */}
              <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
                <button
                  onClick={() => setMobileSearchOpen((v) => !v)}
                  aria-label="Toggle search"
                  className="sm:hidden w-8 h-8 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-slate-300 cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                </button>
                <button
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:scale-105 transition-all text-slate-300 cursor-pointer"
                >
                  {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
                {user && (
                  <>
                    <button
                      onClick={() => useAuthStore.getState().logout()}
                      aria-label="Logout"
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20 transition-all cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                    <Link href="/profile" className={cn("w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold text-white ring-2 ring-white/10 shadow-sm overflow-hidden", !user.avatar && getAvatarColor(user.name || "U"))}>
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                      ) : (
                        getInitials(user.name || "U")
                      )}
                    </Link>
                  </>
                )}
              </div>
            </div>

            {mobileSearchOpen && (
              <div className="sm:hidden px-3 pb-2.5">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
                  <input
                    type="text"
                    autoFocus
                    placeholder="Search resources, projects..."
                    className="w-full pl-9 pr-3 py-2 bg-[#161f31] border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-teal-400"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.currentTarget.value) {
                        router.push('/projects?search=' + encodeURIComponent(e.currentTarget.value));
                        setMobileSearchOpen(false);
                      }
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Desktop Top Navbar */}
          <div className="hidden lg:flex items-center justify-between px-8 py-5 border-b border-slate-800/90 bg-[#0d131f]/90 backdrop-blur-md sticky top-0 z-[100]">
            {/* Search Bar */}
            <div className="relative w-96">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-500" />
              </div>
              <input
                type="text"
                placeholder="Search resources, projects..."
                className="w-full pl-10 pr-4 py-2 bg-[#161f31] border border-slate-700/80 rounded-full text-sm text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 transition-colors"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.currentTarget.value) {
                    router.push('/projects?search=' + encodeURIComponent(e.currentTarget.value));
                  }
                }}
              />
            </div>
            
            {/* Right Controls */}
            <div className="flex items-center gap-6">
              <div onClick={() => router.push('/projects')} className="flex items-center gap-1 cursor-pointer group">
                <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">Workspace</span>
                <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </div>
              <button onClick={() => alert("No new notifications")} className="text-slate-400 hover:text-white transition-colors cursor-pointer">
                <Bell className="w-5 h-5" />
              </button>
              <button onClick={toggleTheme} className="text-slate-400 hover:text-white transition-colors cursor-pointer">
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              {user && (
                <Link href="/profile" className="flex items-center gap-3 ml-2 group cursor-pointer">
                  <div className="text-right hidden lg:block">
                    <p className="text-sm font-bold text-white leading-tight">{user.name}</p>
                    <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">{user.role || "Member"}</p>
                  </div>
                  <div className={cn("w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-sm overflow-hidden", !user.avatar && getAvatarColor(user.name || "U"))}>
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                      getInitials(user.name || "U")
                    )}
                  </div>
                </Link>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {children}
          </div>
        </main>
      </div>
      <CreateProjectModal />
    </div>
  );
}
