"use client";

import * as React from "react";
import { Eye, EyeOff, Mail, Calendar, User } from "lucide-react";
import { cn } from "../lib/utils";
import { signup, verifyOtp } from "../lib/authApi";
import { useNavigate } from "react-router-dom";

export function SignUpCard() {
  const [otpVisible, setOtpVisible] = React.useState(false);
  const [step, setStep] = React.useState<"form" | "otp">("form");
  const [form, setForm] = React.useState({
    name: "",
    dob: "",
    email: "",
    password: "",
    otp: "",
  });
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await signup({ name: form.name, dob: form.dob, email: form.email });
      setStep("otp");
    } catch (err: any) {
      setError(err?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await verifyOtp({
        email: form.email,
        otp: form.otp,
        password: form.password,
      });
      navigate("/dashboard");
    } catch (err: any) {
      setError(err?.message || "OTP verification failed");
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
          aria-label="Sign up container"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {/* Left: form side */}
            <div className="flex flex-col">
              <form
                onSubmit={step === "form" ? handleSignup : handleVerify}
                className="flex flex-col"
              >
                <div className="mb-8 flex items-center gap-2">
                  <img
                    src="/logo.png"
                    alt="Logo"
                    className="h-7 w-15 rounded"
                  />
                </div>
                <h1 className="mb-2 text-3xl font-semibold tracking-tight text-neutral-900 text-balance">
                  Sign up
                </h1>
                <p className="mb-6 text-sm leading-6 text-neutral-500">
                  Sign up to enjoy the feature of HD
                </p>
                {error && (
                  <div className="mb-2 text-red-600 text-sm">{error}</div>
                )}
                {step === "form" && (
                  <>
                    {/* Name */}
                    <div className="mb-4">
                      <label
                        htmlFor="name"
                        className="mb-1 block text-xs font-medium text-blue-600"
                      >
                        Your Name
                      </label>
                      <div className="relative">
                        <User
                          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
                          aria-hidden="true"
                        />
                        <input
                          id="name"
                          name="name"
                          type="text"
                          placeholder="Jonas Kahnwald"
                          value={form.name}
                          onChange={handleChange}
                          className={cn(
                            "w-full rounded-lg border border-neutral-300 bg-white pr-3 pl-10 py-3",
                            "text-sm text-neutral-900 placeholder:text-neutral-400",
                            "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          )}
                          aria-label="Name"
                          required
                        />
                      </div>
                    </div>
                    {/* Date of Birth */}
                    <div className="mb-4">
                      <label
                        htmlFor="dob"
                        className="mb-1 block text-xs font-medium text-blue-600"
                      >
                        Date of Birth
                      </label>
                      <div className="relative">
                        <Calendar
                          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
                          aria-hidden="true"
                        />
                        <input
                          id="dob"
                          name="dob"
                          type="date"
                          value={form.dob}
                          onChange={handleChange}
                          className={cn(
                            "w-full rounded-lg border border-neutral-300 bg-white pr-3 pl-10 py-3",
                            "text-sm text-neutral-900 placeholder:text-neutral-400",
                            "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          )}
                          aria-label="Date of Birth"
                          required
                        />
                      </div>
                    </div>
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
                          value={form.email}
                          onChange={handleChange}
                          className={cn(
                            "w-full rounded-lg border border-neutral-300 bg-white pr-3 pl-10 py-3",
                            "text-sm text-neutral-900 placeholder:text-neutral-400",
                            "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          )}
                          aria-label="Email"
                          required
                        />
                      </div>
                    </div>
                  </>
                )}
                {step === "otp" && (
                  <>
                    {/* OTP */}
                    <div className="mb-2">
                      <label htmlFor="otp" className="sr-only">
                        OTP
                      </label>
                      <div className="relative">
                        <input
                          id="otp"
                          name="otp"
                          type={otpVisible ? "text" : "password"}
                          placeholder="OTP"
                          value={form.otp}
                          onChange={handleChange}
                          className={cn(
                            "w-full rounded-lg border border-neutral-300 bg-white px-3 py-3",
                            "text-sm text-neutral-900 placeholder:text-neutral-400",
                            "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          )}
                          aria-label="One-time password"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setOtpVisible((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-700"
                          aria-label={otpVisible ? "Hide OTP" : "Show OTP"}
                        >
                          {otpVisible ? (
                            <EyeOff className="size-4" />
                          ) : (
                            <Eye className="size-4" />
                          )}
                        </button>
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
                      <input
                        id="password"
                        name="password"
                        type="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Password"
                        className={cn(
                          "w-full rounded-lg border border-neutral-300 bg-white px-3 py-3",
                          "text-sm text-neutral-900 placeholder:text-neutral-400",
                          "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        )}
                        aria-label="Password"
                        required
                      />
                    </div>
                  </>
                )}
                {/* Resend */}
                {step === "otp" && (
                  <div className="mb-4">
                    <button
                      type="button"
                      className="text-xs font-medium text-blue-600 hover:underline"
                      onClick={handleSignup}
                    >
                      Resend OTP
                    </button>
                  </div>
                )}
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
                  {step === "form" ? "Sign up" : "Verify OTP"}
                </button>
                {/* Footer link */}
                <p className="mt-6 text-center text-sm text-neutral-500">
                  Already have an account?{" "}
                  <a
                    href="/sign-in"
                    className="font-medium text-blue-600 hover:underline"
                  >
                    Sign in
                  </a>
                </p>
              </form>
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
