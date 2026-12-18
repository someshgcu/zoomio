"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";

export interface AuthCardProps {
  mode: "login" | "signup";
}

function GoogleIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default function AuthCard({ mode }: AuthCardProps) {
  const isSignup = mode === "signup";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loadingProvider, setLoadingProvider] = useState<
    "google" | "email" | null
  >(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "info";
    text: string;
  } | null>(null);

  const handleGoogleAuth = () => {
    setStatusMessage(null);
    setLoadingProvider("google");
    window.setTimeout(() => {
      setLoadingProvider(null);
      setStatusMessage({
        type: "info",
        text: "Google OAuth UI is ready. Connect your auth provider (e.g. Supabase or NextAuth) to complete sign-in.",
      });
    }, 500);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);

    if (isSignup && name.trim().length < 2) {
      setStatusMessage({
        type: "error",
        text: "Please enter your full name.",
      });
      return;
    }

    if (!email.includes("@")) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    if (password.length < 8) {
      setStatusMessage({
        type: "error",
        text: "Password must be at least 8 characters.",
      });
      return;
    }

    setLoadingProvider("email");
    window.setTimeout(() => {
      setLoadingProvider(null);
      setStatusMessage({
        type: "info",
        text: isSignup
          ? `Account form validated for ${email}. Connect an auth backend to create the user.`
          : `Credentials validated for ${email}. Connect an auth backend to sign in.`,
      });
    }, 500);
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09101D] px-4 pt-28 pb-16 sm:px-6">
      {/* Subtle cool steel ambient glow (no purple/orange) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(46,67,101,0.55) 0%, rgba(9,16,29,0) 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8] transition-colors duration-150 hover:text-[#F8FAFC]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Zoomio
        </Link>

        <div className="rounded-3xl border border-[#2E4365]/45 bg-[#131E32]/85 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-8">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="Zoomio logo"
              className="h-6 w-6 object-contain"
            />
            <span className="text-base font-semibold tracking-tight text-[#F8FAFC]">
              Zoomio
            </span>
          </div>

          <h1 className="mt-5 text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
            {isSignup ? "Create your studio account" : "Welcome back"}
          </h1>
          <p className="mt-1.5 text-sm text-[#94A3B8]">
            {isSignup
              ? "Start building and sharing 360° virtual tours in minutes."
              : "Sign in to manage your tours, hotspots, and analytics."}
          </p>

          {/* Google Auth */}
          <button
            type="button"
            disabled={loadingProvider !== null}
            onClick={handleGoogleAuth}
            className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-full border border-[#2E4365]/55 bg-[#09101D]/85 px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-all duration-150 ease-out hover:border-[#2E4365] hover:bg-[#09101D] active:scale-[0.98] disabled:opacity-60"
          >
            {loadingProvider === "google" ? (
              <Loader2 className="h-4 w-4 animate-spin text-[#94A3B8]" />
            ) : (
              <GoogleIcon />
            )}
            <span>
              {isSignup ? "Sign up with Google" : "Continue with Google"}
            </span>
          </button>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-[#2E4365]/35" />
            <span className="font-mono text-[10px] tracking-wider text-[#94A3B8]">
              {isSignup ? "OR SIGN UP WITH EMAIL" : "OR CONTINUE WITH EMAIL"}
            </span>
            <span className="h-px flex-1 bg-[#2E4365]/35" />
          </div>

          {/* Email & Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {isSignup && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="block font-mono text-[11px] tracking-wider text-[#94A3B8]"
                >
                  FULL NAME
                </label>
                <input
                  id="auth-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-1.5 w-full rounded-xl border border-[#2E4365]/45 bg-[#09101D]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/50 focus:border-[#FF4D4D] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block font-mono text-[11px] tracking-wider text-[#94A3B8]"
              >
                EMAIL ADDRESS
              </label>
              <input
                id="auth-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-xl border border-[#2E4365]/45 bg-[#09101D]/90 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/50 focus:border-[#FF4D4D] focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="auth-password"
                  className="block font-mono text-[11px] tracking-wider text-[#94A3B8]"
                >
                  PASSWORD
                </label>
                {!isSignup && (
                  <span className="font-mono text-[11px] text-[#94A3B8]">
                    Min 8 characters
                  </span>
                )}
              </div>
              <div className="relative mt-1.5">
                <input
                  id="auth-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[#2E4365]/45 bg-[#09101D]/90 py-2.5 pr-10 pl-3.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/50 focus:border-[#FF4D4D] focus:outline-none"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-2.5 flex items-center text-[#94A3B8] hover:text-[#F8FAFC]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {statusMessage && (
              <div
                role="status"
                className={`rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                  statusMessage.type === "error"
                    ? "border-[#FF4D4D]/50 bg-[#FF4D4D]/10 text-[#F8FAFC]"
                    : "border-[#2E4365]/55 bg-[#09101D]/80 text-[#94A3B8]"
                }`}
              >
                {statusMessage.text}
              </div>
            )}

            <button
              type="submit"
              disabled={loadingProvider !== null}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF4D4D] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] shadow-[0_0_24px_rgba(255,77,77,0.3)] transition-all duration-150 ease-out hover:bg-[#ff5e5e] active:scale-[0.98] disabled:opacity-60"
            >
              {loadingProvider === "email" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <span>{isSignup ? "Create account" : "Sign in"}</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-[#94A3B8]">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <Link
              href={isSignup ? "/login" : "/signup"}
              className="font-semibold text-[#F8FAFC] underline decoration-[#2E4365] underline-offset-4 transition-colors hover:text-[#FF4D4D]"
            >
              {isSignup ? "Sign in" : "Start free"}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
