"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2, Mail, Lock, ArrowRight, Check } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { GoogleLogin } from "@react-oauth/google";

export default function LoginPage() {
  const router = useRouter();
  const { login, googleLogin, isLoading } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      const pendingInvite = sessionStorage.getItem("pendingInvite");
      if (pendingInvite) {
        sessionStorage.removeItem("pendingInvite");
        router.push("/invite/" + pendingInvite);
      } else {
        router.push("/dashboard");
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || "Login failed. Check your credentials.";
      setError(msg);
    }
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    setError("");
    if (credentialResponse.credential) {
      try {
        await googleLogin(credentialResponse.credential);
        const pendingInvite = sessionStorage.getItem("pendingInvite");
        if (pendingInvite) {
          sessionStorage.removeItem("pendingInvite");
          router.push("/invite/" + pendingInvite);
        } else {
          router.push("/dashboard");
        }
      } catch (err: any) {
        const msg = err.response?.data?.message || "Google Login failed.";
        setError(msg);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e17] text-slate-100 font-sans flex flex-col relative overflow-hidden selection:bg-teal-500/30 selection:text-teal-200">
      {/* Soft Ambient Illumination */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-teal-500/10 via-indigo-500/5 to-transparent blur-[120px] pointer-events-none" />

      {/* Top Navbar */}
      <div className="w-full flex items-center justify-between p-6 lg:px-10 z-50">
        <Link href="/" className="flex items-center gap-2.5 group">
          <img src="/logo.svg" alt="Omnidesk" className="w-8 h-8 object-contain drop-shadow" />
          <span className="text-xl font-bold text-white tracking-tight group-hover:text-teal-300 transition-colors">Omnidesk</span>
        </Link>
        <div className="flex items-center gap-5">
          <button onClick={() => alert('Contact support at support@omnidesk.com')} className="text-xs font-medium text-slate-400 hover:text-white transition-colors hidden sm:block cursor-pointer">Support</button>
          <Link href="/register" className="text-xs bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-700 px-4 py-2 rounded-full font-bold transition-all">
            Create Account
          </Link>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center lg:px-10 pb-10 gap-8 lg:gap-14 z-10 w-full max-w-6xl mx-auto">
        
        {/* Left Side: Illuminated Branding Card */}
        <div className="hidden lg:flex flex-col flex-1 w-full relative h-[580px] bg-[#111827] rounded-[28px] overflow-hidden border border-slate-800 shadow-2xl p-12 justify-between">
          {/* Subtle Accent Glow */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-teal-500/10 blur-[100px] pointer-events-none"></div>

          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-[11px] font-bold text-teal-300 uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
              Enterprise Ready
            </div>
            
            <h1 className="text-4xl lg:text-[44px] font-extrabold tracking-tight text-white leading-[1.1] mb-5">
              All your work.<br />
              <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">One modern desk.</span>
            </h1>
            
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              Consolidate Kanban boards, team chat channels, and video meetings into a single, high-speed workspace.
            </p>
          </div>

          {/* Quick Pillars */}
          <div className="space-y-3 pt-6 border-t border-slate-800">
            {[
              "End-to-end encrypted collaboration",
              "Sub-50ms real-time board sync",
              "Automated sprint & due date alerts",
            ].map((text) => (
              <div key={text} className="flex items-center gap-2.5 text-xs text-slate-300 font-medium">
                <div className="w-4 h-4 rounded-full bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-300">
                  <Check className="w-2.5 h-2.5" />
                </div>
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div className="text-[12px] text-slate-400 font-medium">
            Omnidesk Cloud Infrastructure • Tier 4 Security
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full max-w-[420px] flex-shrink-0 px-3 sm:px-0">
          <div className="bg-[#111827] rounded-[20px] sm:rounded-[24px] p-5 sm:p-8 border border-slate-800 shadow-2xl relative">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-1.5 tracking-tight">Welcome back</h2>
            <p className="text-slate-400 text-xs mb-6 sm:mb-7 font-normal">Enter your credentials to enter your desk.</p>

            {error && (
              <div className="mb-5 p-3 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 text-xs font-medium">
                {error}
              </div>
            )}

            {/* Google Login */}
            <div className="w-full mb-5 flex justify-center bg-[#1e293b] border border-slate-700/80 rounded-xl overflow-hidden hover:bg-slate-800 transition-colors">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError("Google login failed")}
                theme="filled_black"
                shape="rectangular"
                text="continue_with"
                size="large"
                width="290"
              />
            </div>

            <div className="relative flex items-center mb-5">
              <div className="flex-grow border-t border-slate-800"></div>
              <span className="flex-shrink-0 mx-3 text-slate-400 text-[10px] font-semibold uppercase tracking-wider">Or continue with email</span>
              <div className="flex-grow border-t border-slate-800"></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-slate-500" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#1e293b] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 text-sm transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-medium text-slate-300">Password</label>
                  <Link href="#" className="text-xs text-teal-400 hover:text-teal-300 transition-colors">Forgot?</Link>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-slate-500" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#1e293b] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 text-sm transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 text-sm font-bold shadow-md shadow-teal-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all cursor-pointer mt-2"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-400">
              Don't have an account?{" "}
              <Link href="/register" className="text-teal-400 hover:text-teal-300 hover:underline transition-colors font-bold">
                Sign up for free
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-between p-6 lg:px-10 text-[11px] text-slate-400 z-50 border-t border-slate-800/80">
        <p>© {new Date().getFullYear()} Omnidesk Systems Inc. All rights reserved.</p>
        <div className="flex items-center gap-6 mt-3 sm:mt-0">
          <Link href="#" className="hover:text-slate-300 transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-slate-300 transition-colors">Terms</Link>
          <Link href="#" className="hover:text-slate-300 transition-colors">Security</Link>
        </div>
      </div>
    </div>
  );
}
