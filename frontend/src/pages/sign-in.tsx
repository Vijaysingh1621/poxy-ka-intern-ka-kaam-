"use client";

import * as React from "react";
import { Loader2, Eye, EyeOff, Mail } from "lucide-react";
import { cn } from "../lib/utils";
import { login } from "../lib/authApi";
import { useNavigate } from "react-router-dom";

export function SignInCard() {
  const [otpVisible, setOtpVisible] = React.useState(false);
  const [form, setForm] = React.useState({ email: "", password: "" });
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login({ email: form.email, password: form.password });
      navigate("/dashboard");
    } catch (err: any) {
      setError(err?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-dvh w-full bg-white">
      <div className="mx-auto max-w-6xl p-4 md:p-6 lg:p-8">
        <section
          className={cn(
            "rounded-3xl border border-neutral-200 bg-white shadow-sm",
            "p-4 md:p-6 lg:p-8 font-sans"
          )}
          aria-label="Sign in container"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {/* Left: form side */}
            <div className="flex flex-col">
              {/* Brand row */}
              <div className="mb-8 flex items-center gap-2">
                <img src="/logo.png" alt="Logo" className="h-7 w-15 rounded" />
              </div>

              <h1 className="mb-2 text-3xl font-semibold tracking-tight text-neutral-900 text-balance">
                Sign in
              </h1>
              <p className="mb-6 text-sm leading-6 text-neutral-500">
                Please login to continue to your account.
              </p>

              {/* Error */}
              {error && (
                <div className="mb-2 text-red-600 text-sm">{error}</div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col">
                {/* Email */}
                <div className="mb-4">
                  <label
                    htmlFor="email"
                    className="mb-1 block text-xs font-medium text-blue-600"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <Mail
                      className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
                      aria-hidden="true"
                    />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      placeholder="jonas_kahnwald@gmail.com"
                      className={cn(
                        "w-full rounded-lg border border-neutral-300 bg-white pr-3 pl-10 py-3",
                        "text-sm text-neutral-900 placeholder:text-neutral-400",
                        "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      )}
                      aria-label="Email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                {/* Password */}
                <div className="mb-4">
                  <label
                    htmlFor="password"
                    className="mb-1 block text-xs font-medium text-blue-600"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={otpVisible ? "text" : "password"}
                      placeholder="Password"
                      className={cn(
                        "w-full rounded-lg border border-neutral-300 bg-white px-3 py-3",
                        "text-sm text-neutral-900 placeholder:text-neutral-400",
                        "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      )}
                      aria-label="Password"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setOtpVisible((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-700"
                      aria-label={
                        otpVisible ? "Hide password" : "Show password"
                      }
                    >
                      {otpVisible ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Resend */}
                <div className="mb-4">
                  <button
                    type="button"
                    className="text-xs font-medium text-blue-600 hover:underline"
                  >
                    Resend OTP
                  </button>
                </div>

                {/* Keep me logged in */}
                <div className="mb-4 flex items-center gap-3">
                  <input
                    id="remember"
                    name="remember"
                    type="checkbox"
                    className="size-4 rounded border-neutral-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label
                    htmlFor="remember"
                    className="text-sm text-neutral-700"
                  >
                    Keep me logged in
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className={cn(
                    "mt-1 inline-flex h-11 w-full items-center justify-center rounded-lg",
                    "bg-blue-600 px-4 text-sm font-semibold text-white",
                    "hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500",
                    loading && "opacity-60 cursor-not-allowed"
                  )}
                >
                  {loading ? (
                    <Loader2 className="animate-spin size-5 mr-2" />
                  ) : null}
                  Sign in
                </button>
              </form>

              {/* Footer link */}
              <p className="mt-6 text-center text-sm text-neutral-500">
                Need an account?{" "}
                <a
                  href="/sign-up"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Create one
                </a>
              </p>
            </div>

            {/* Right: image panel */}
            <div className="relative">
              <div className="h-full w-full overflow-hidden rounded-3xl">
                <img
                  src="/container.png"
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
