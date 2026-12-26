"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Layers, ArrowRight, Loader2, Check } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { GoogleLogin } from "@react-oauth/google";

export default function RegisterPage() {
  const router = useRouter();
  const { register, googleLogin, isLoading } = useAuthStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    try {
      await register(name, email, password);
      const pendingInvite = sessionStorage.getItem("pendingInvite");
      if (pendingInvite) {
        sessionStorage.removeItem("pendingInvite");
        router.push("/invite/" + pendingInvite);
      } else {
        router.push("/dashboard");
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || "Registration failed.";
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
        const msg = err.response?.data?.message || "Google registration failed.";
        setError(msg);
      }
    }
  };

  return (
    <div className="min-h-screen flex bg-[#0a0e17] text-slate-100 relative overflow-hidden selection:bg-teal-500/30 selection:text-teal-200">
      {/* Soft Ambient Illumination */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[350px] bg-teal-500/10 blur-[130px] pointer-events-none" />

      {/* Left: Branding Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#111827] border-r border-slate-800 items-center justify-center p-12 overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-teal-500/15 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-md flex flex-col items-center text-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 mb-8 group">
            <img src="/logo.svg" alt="Omnidesk" className="w-10 h-10 object-contain drop-shadow" />
            <span className="text-2xl font-bold tracking-tight text-white group-hover:text-teal-300 transition-colors">
              Omnidesk
            </span>
          </Link>

          {/* Headline */}
          <h2 className="text-3xl font-extrabold leading-tight mb-3 text-white">
            Built for engineering teams
            <br />
            <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">that ship without friction.</span>
          </h2>

          <p className="text-slate-300 leading-relaxed text-sm mb-8">
            Create your workspace in seconds. Free tier includes full Kanban boards, encrypted messaging, and HD team video calls.
          </p>

          {/* Feature List */}
          <div className="space-y-3 w-full">
            {[
              "Unlimited personal projects on Free plan",
              "Real-time team chat & HD video calls",
              "Sub-50ms drag-and-drop Kanban boards",
              "Role-based permission & admin governance",
            ].map((item) => (
              <div 
                key={item} 
                className="flex items-center gap-3 text-xs text-slate-200 font-medium bg-[#1e293b]/80 rounded-xl px-4 py-3 border border-slate-700/80 shadow-sm"
              >
                <div className="w-5 h-5 rounded-full bg-teal-500/10 border border-teal-500/30 flex items-center justify-center flex-shrink-0 text-teal-300">
                  <Check className="w-3 h-3" />
                </div>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Register Form */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 bg-[#0a0e17]">
        <div className="w-full max-w-md bg-[#111827] p-5 sm:p-8 rounded-2xl shadow-2xl border border-slate-800">
          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <img src="/logo.svg" alt="Omnidesk" className="w-8 h-8 object-contain" />
            <span className="text-lg font-bold text-white tracking-tight">
              Omnidesk
            </span>
          </div>

          <h1 className="text-2xl font-bold text-white mb-1.5 tracking-tight">
            Create your account
          </h1>
          <p className="text-slate-400 text-xs mb-7">
            Start collaborating on your projects in seconds.
          </p>

          {error && (
            <div className="mb-5 p-3 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 text-xs font-medium">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-300 text-xs font-medium">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Gaurav Maurya"
                required
                className="w-full px-4 py-2.5 rounded-xl bg-[#1e293b] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 text-sm transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Work Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="gaurav@company.com"
                required
                className="w-full px-4 py-2.5 rounded-xl bg-[#1e293b] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 text-sm transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  required
                  className="w-full px-4 pr-11 py-2.5 rounded-xl bg-[#1e293b] border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 text-sm transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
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
                <>
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-800"></div>
              <span className="flex-shrink-0 mx-3 text-slate-400 text-[10px] font-semibold uppercase tracking-wider">Or continue with</span>
              <div className="flex-grow border-t border-slate-800"></div>
            </div>

            <div className="flex justify-center bg-[#1e293b] border border-slate-700/80 rounded-xl overflow-hidden hover:bg-slate-800 transition-colors">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError("Google login failed")}
                theme="filled_black"
                shape="rectangular"
                text="continue_with"
                size="large"
                width="350"
              />
            </div>
          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-teal-400 hover:text-teal-300 hover:underline font-bold"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
