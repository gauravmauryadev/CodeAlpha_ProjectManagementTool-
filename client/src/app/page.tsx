"use client";

import Link from "next/link";
import { m as motion, LazyMotion, domAnimation } from "framer-motion";
import { Play, LayoutDashboard, TrendingUp, Bot, ArrowRight, CheckCircle2, Sparkles, Layers, Shield } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";

export default function LandingPage() {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    if (token) {
      router.push("/dashboard");
    }
  }, [token, router]);

  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-[#0a0e17] text-slate-100 relative overflow-hidden font-sans selection:bg-teal-500/30 selection:text-teal-200">
        
        {/* Soft Ambient Top Lighting - Gives air, brightness and depth */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[480px] bg-gradient-to-b from-teal-500/15 via-indigo-500/10 to-transparent blur-[120px] pointer-events-none" />
        <div className="absolute top-[20%] right-[-5%] w-[450px] h-[450px] bg-cyan-500/10 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-600/10 blur-[140px] pointer-events-none" />

        {/* Minimal Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#94a3b8 1px, transparent 1px)",
            backgroundSize: "32px 32px"
          }}
        />

        {/* Navbar */}
        <motion.nav 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="fixed top-3 sm:top-6 left-1/2 -translate-x-1/2 w-[94%] sm:w-[92%] max-w-5xl z-50 rounded-full border border-slate-700/60 bg-[#111827]/85 backdrop-blur-xl shadow-xl shadow-black/30"
        >
          <div className="px-4 sm:px-6 h-14 sm:h-[58px] flex items-center justify-between gap-2">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
              <img src="/logo.svg" alt="Omnidesk" className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-contain drop-shadow" />
              <span className="text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-teal-300 transition-colors">Omnidesk</span>
            </Link>

            {/* Links */}
            <div className="hidden md:flex items-center gap-8 text-[13px] font-medium text-slate-300">
              <Link href="#features" className="hover:text-white transition-colors">Features</Link>
              <Link href="#solutions" className="hover:text-white transition-colors">Solutions</Link>
              <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
              <Link href="/dashboard" className="hover:text-teal-300 transition-colors">Workspace</Link>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
              <Link href="/login" className="text-xs sm:text-[13px] font-medium text-slate-300 hover:text-white transition-colors px-2 py-1">
                Log in
              </Link>
              <Link href="/register" className="px-3.5 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-[13px] font-bold bg-teal-400 hover:bg-teal-300 text-slate-950 rounded-full transition-all shadow-md shadow-teal-500/20 active:scale-95 whitespace-nowrap">
                Get Started
              </Link>
            </div>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <section className="pt-24 sm:pt-32 lg:pt-36 pb-14 sm:pb-20 px-4 sm:px-6 relative z-10 min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="max-w-2xl"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-3.5 py-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 text-[11px] font-bold text-teal-300 mb-6 sm:mb-8 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
                <span>Omnidesk 2.0 • Collaborative Workspace</span>
              </div>

              <h1 className="text-[36px] sm:text-[54px] lg:text-[70px] font-extrabold tracking-tight leading-[1.08] mb-5 sm:mb-6 text-white">
                Plan Smarter.<br />
                <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">Build Faster.</span><br />
                Ship Together.
              </h1>

              <p className="text-[15px] sm:text-[18px] text-slate-300 max-w-lg mb-8 sm:mb-10 leading-relaxed font-normal">
                A modern collaborative project workspace for high-velocity teams. Combine dynamic Kanban boards, real-time team chat, and HD video calls in one single, beautifully illuminated desk.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10 sm:mb-12">
                <Link 
                  href="/register" 
                  className="h-11 sm:h-12 px-5 sm:px-7 rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 text-[13px] sm:text-[14px] font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-teal-500/25 active:scale-95 cursor-pointer"
                >
                  Start Free Trial <ArrowRight className="w-4 h-4" />
                </Link>
                <Link 
                  href="/login" 
                  className="h-11 sm:h-12 px-5 sm:px-6 rounded-xl bg-[#1e293b]/90 border border-slate-700/80 hover:bg-slate-800 hover:border-slate-600 text-white text-[13px] sm:text-[14px] font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-teal-400" /> Sign In
                </Link>
                <button 
                  onClick={() => router.push('/dashboard')} 
                  title="Open Dashboard"
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#1e293b]/90 border border-slate-700/80 hover:bg-slate-800 hover:border-slate-600 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
                >
                  <LayoutDashboard className="w-4 h-4 text-teal-400" />
                </button>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-800/80">
                <div className="flex -space-x-2.5">
                  <div className="w-8 h-8 rounded-full border-2 border-[#0a0e17] bg-slate-800 overflow-hidden">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=334155" alt="avatar" />
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-[#0a0e17] bg-slate-800 overflow-hidden">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&backgroundColor=334155" alt="avatar" />
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-[#0a0e17] bg-slate-800 overflow-hidden">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Liam&backgroundColor=334155" alt="avatar" />
                  </div>
                </div>
                <div className="text-[13px] text-slate-400">
                  Trusted by <span className="text-white font-semibold">2,500+</span> engineering teams worldwide
                </div>
              </div>
            </motion.div>

            {/* Right Graphics: Elevated Visual Frame with Depth */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="relative w-full min-h-[280px] sm:aspect-[4/3] lg:aspect-square max-w-[580px] mx-auto lg:ml-auto"
            >
              {/* Outer Border Glow */}
              <div className="absolute inset-0 rounded-[24px] sm:rounded-[30px] bg-gradient-to-b from-teal-500/20 via-indigo-500/10 to-transparent p-px pointer-events-none" />

              {/* Main App Frame */}
              <div className="relative w-full h-full sm:h-[86%] sm:top-[7%] rounded-[20px] sm:rounded-[26px] border border-slate-700/80 bg-[#111827] shadow-2xl shadow-black/60 overflow-hidden p-4 sm:p-6 flex flex-col gap-4 sm:gap-5">
                {/* Window Header */}
                <div className="flex items-center justify-between pb-2.5 sm:pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80" />
                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-500/80" />
                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-medium text-slate-400 truncate px-2">omnidesk.app/board/sprint-42</div>
                  <div className="w-4 h-4" />
                </div>

                {/* Simulated Kanban Columns */}
                <div className="w-full flex-1 flex gap-2.5 sm:gap-4 min-w-0">
                  {/* Col 1 */}
                  <div className="flex-1 min-w-0 rounded-xl bg-[#0f172a] border border-slate-800 p-2.5 sm:p-3 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] sm:text-[11px] font-bold text-slate-300">TODO</span>
                      <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-400">3</span>
                    </div>
                    <div className="p-2.5 sm:p-3 bg-[#1e293b] rounded-lg border border-slate-700/60 shadow-sm">
                      <div className="h-3 w-full max-w-[112px] bg-slate-400/30 rounded mb-2" />
                      <div className="h-2 w-14 sm:w-16 bg-slate-500/30 rounded" />
                    </div>
                    <div className="p-2.5 sm:p-3 bg-[#1e293b] rounded-lg border border-slate-700/60 shadow-sm">
                      <div className="h-3 w-4/5 bg-slate-400/30 rounded mb-2" />
                      <div className="h-2 w-16 sm:w-20 bg-teal-400/30 rounded" />
                    </div>
                  </div>

                  {/* Col 2 */}
                  <div className="flex-1 min-w-0 rounded-xl bg-[#0f172a] border border-slate-800 p-2.5 sm:p-3 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] sm:text-[11px] font-bold text-teal-300 truncate">IN PROGRESS</span>
                      <span className="text-[10px] bg-teal-950/80 border border-teal-800/60 px-1.5 py-0.5 rounded text-teal-300">2</span>
                    </div>
                    <div className="p-2.5 sm:p-3 bg-[#1e293b] rounded-lg border border-teal-500/30 shadow-sm">
                      <div className="h-3 w-full max-w-[128px] bg-slate-200/50 rounded mb-2" />
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-teal-400 shrink-0" />
                        <span className="text-[10px] text-teal-300 font-semibold truncate">Real-time sync</span>
                      </div>
                    </div>
                  </div>

                  {/* Col 3 */}
                  <div className="hidden sm:flex flex-1 min-w-0 rounded-xl bg-[#0f172a] border border-slate-800 p-3 flex-col gap-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-emerald-300">DONE</span>
                      <span className="text-[10px] bg-emerald-950/80 border border-emerald-800/60 px-1.5 py-0.5 rounded text-emerald-300">5</span>
                    </div>
                    <div className="p-3 bg-[#1e293b] rounded-lg border border-slate-700/60 shadow-sm">
                      <div className="h-3 w-24 bg-slate-400/30 rounded mb-2" />
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-bold">RELEASED</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Assistant Floating Card */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:block absolute top-[8%] right-[-3%] w-[230px] lg:w-[250px] rounded-2xl border border-slate-700/90 bg-[#162032] p-4 shadow-xl shadow-black/50"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-teal-400" />
                  </div>
                  <div>
                    <div className="text-[12px] font-bold text-white">Sprint AI Copilot</div>
                    <div className="text-[10px] text-teal-300/80">Automating sprint backlog...</div>
                  </div>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-teal-400 rounded-full"></div>
                </div>
              </motion.div>

              {/* Velocity Floating Card */}
              <motion.div 
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:block absolute bottom-[2%] left-[-3%] w-[195px] lg:w-[210px] rounded-2xl border border-slate-700/90 bg-[#162032] p-4 shadow-xl shadow-black/50"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-medium text-slate-300">Team Velocity</span>
                  <TrendingUp className="w-3.5 h-3.5 text-teal-400" />
                </div>
                <div className="text-[26px] font-extrabold text-white tracking-tight mb-2.5">+24.8%</div>
                <div className="flex items-end gap-2 h-[46px]">
                  <div className="flex-1 bg-slate-700/70 rounded-t h-[40%]"></div>
                  <div className="flex-1 bg-slate-700/70 rounded-t h-[60%]"></div>
                  <div className="flex-1 bg-slate-700/70 rounded-t h-[75%]"></div>
                  <div className="flex-1 bg-teal-400 rounded-t h-[100%] shadow-[0_0_12px_rgba(45,212,191,0.4)]"></div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

      </div>
    </LazyMotion>
  );
}
