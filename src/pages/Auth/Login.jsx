
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import { validateEmail } from "../../utils/helper";
import { UserContext } from "../../context/userContext";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";

import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Sparkles,
    ShieldCheck,
    LoaderCircle,
    AlertCircle,
    CheckCircle2,
    RefreshCw,
    FileText,
    MoveUpRight,
    X
} from "lucide-react";

const Login = ({ setCurrentPage }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [needsVerification, setNeedsVerification] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    const { updateUser } = useContext(UserContext);
    const navigate = useNavigate();

    // Close Login
    const closeLogin = () => {
        if (setCurrentPage) {
            setCurrentPage(null);
        }

        navigate("/");
    };

    // Login API
    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setSuccessMessage("");
        setNeedsVerification(false);

        if (!validateEmail(email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }

        if (!password) {
            setError("Please enter your password.");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await axiosInstance.post(
                API_PATHS.AUTH.LOGIN,
                {
                    email: email.trim(),
                    password
                }
            );

            const { token } = response.data;

            if (token) {
                localStorage.setItem("token", token);
                updateUser(response.data);
                navigate("/dashboard");
            } else {
                setError("Login failed. Authentication token not received.");
            }

        } catch (error) {
            const msg =
                error.response?.data?.message ||
                "Something went wrong. Please try again.";

            setError(msg);

            if (msg.toLowerCase().includes("verify your email")) {
                setNeedsVerification(true);
            }

        } finally {
            setIsSubmitting(false);
        }
    };

    // Resend Verification
    const handleResendVerification = async () => {
        if (!validateEmail(email.trim())) {
            setError("Please enter a valid email address first.");
            return;
        }

        setError("");
        setSuccessMessage("");
        setIsResending(true);

        try {
            await axiosInstance.post(
                API_PATHS.AUTH.RESEND_VERIFICATION,
                { email: email.trim() }
            );

            setSuccessMessage(
                "Verification email sent successfully. Please check your inbox."
            );

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to resend verification email."
            );

        } finally {
            setIsResending(false);
        }
    };

    const inputWrapper =
        "group flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 transition-all duration-200 focus-within:border-violet-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-500/10";

    const inputClass =
        "h-[46px] w-full bg-transparent text-sm font-medium text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400";

    return (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) {
                    closeLogin();
                }
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                onMouseDown={(e) => e.stopPropagation()}
                className="relative mx-auto max-h-[95vh] w-[90vw] max-w-[420px] overflow-y-auto overflow-x-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/10 sm:p-7"
            >
                {/* Background Effects */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-violet-100/70 blur-3xl" />

                <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-blue-100/60 blur-3xl" />

                <div className="relative z-10">

                    {/* Close Button */}
                    <button
                        type="button"
                        onClick={closeLogin}
                        aria-label="Close login"
                        className="absolute -right-1 -top-1 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-all duration-200 hover:rotate-90 hover:bg-red-50 hover:text-red-600"
                    >
                        <X size={19} />
                    </button>

                    {/* Brand */}
                    <div className="mb-6 flex items-center justify-between pr-9">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#172033] text-white">
                                <FileText size={19} />
                            </div>

                            <div>
                                <h2 className="text-base font-black text-[#172033]">
                                    Resume<span className="text-violet-600">Craft</span>
                                </h2>

                                <p className="text-[9px] font-semibold tracking-[2px] text-slate-400">
                                    BUILD YOUR FUTURE
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1.5">
                            <ShieldCheck size={13} className="text-emerald-600" />

                            <span className="text-[10px] font-bold text-emerald-700">
                                Secure
                            </span>
                        </div>
                    </div>

                    {/* Heading */}
                    <div className="mb-5">
                        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                            <Sparkles size={18} />
                        </div>

                        <h3 className="text-[28px] font-black tracking-tight text-[#172033]">
                            Welcome back<span className="text-violet-600">.</span>
                        </h3>

                        <p className="mt-1.5 text-xs leading-5 text-slate-500">
                            Sign in to continue building your professional story.
                        </p>
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleLogin} className="space-y-4">

                        {/* Email */}
                        <div>
                            <label className="mb-1.5 block text-xs font-bold text-slate-700">
                                Email Address
                            </label>

                            <div className={inputWrapper}>
                                <Mail size={17} className="shrink-0 text-slate-400 group-focus-within:text-violet-600" />

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    required
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-1.5 block text-xs font-bold text-slate-700">
                                Password
                            </label>

                            <div className={inputWrapper}>
                                <Lock size={17} className="shrink-0 text-slate-400 group-focus-within:text-violet-600" />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                    className={inputClass}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="shrink-0 text-slate-400 hover:text-violet-600"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                </button>
                            </div>
                        </div>

                        {/* Error */}
                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="flex items-start gap-2 overflow-hidden rounded-xl border border-red-100 bg-red-50 p-3 text-xs text-red-600"
                                >
                                    <AlertCircle size={15} className="mt-0.5 shrink-0" />
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Success */}
                        <AnimatePresence>
                            {successMessage && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="flex items-start gap-2 overflow-hidden rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-xs text-emerald-700"
                                >
                                    <CheckCircle2 size={15} className="mt-0.5 shrink-0" />
                                    {successMessage}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Email Verification */}
                        <AnimatePresence>
                            {needsVerification && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="rounded-xl border border-amber-200 bg-amber-50 p-3.5"
                                >
                                    <div className="flex items-start gap-2.5">
                                        <Mail size={18} className="mt-0.5 shrink-0 text-amber-600" />

                                        <div>
                                            <p className="text-xs font-bold text-amber-900">
                                                Verify your email
                                            </p>

                                            <p className="mt-1 text-[11px] leading-5 text-amber-700">
                                                Your email is not verified yet. Request a new verification link.
                                            </p>

                                            <button
                                                type="button"
                                                onClick={handleResendVerification}
                                                disabled={isResending}
                                                className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:text-amber-950 disabled:opacity-50"
                                            >
                                                {isResending ? (
                                                    <>
                                                        <LoaderCircle size={13} className="animate-spin" />
                                                        Sending...
                                                    </>
                                                ) : (
                                                    <>
                                                        <RefreshCw size={13} />
                                                        Resend verification email
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Login Button */}
                        <motion.button
                            whileHover={{ y: -1 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={isSubmitting}
                            className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-700 disabled:opacity-60"
                        >
                            {isSubmitting ? (
                                <>
                                    <LoaderCircle size={18} className="animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    Sign in to your account
                                    <ArrowRight size={18} className="transition group-hover:translate-x-1" />
                                </>
                            )}
                        </motion.button>
                    </form>

                    {/* Signup Navigation */}
                    <div className="mt-5 border-t border-slate-100 pt-4 text-center">
                        <p className="text-xs text-slate-500">
                            Don't have an account?{" "}

                            <button
                                type="button"
                                onClick={() => setCurrentPage("signup")}
                                className="font-extrabold text-violet-600 hover:text-violet-800"
                            >
                                Create account
                                <MoveUpRight size={12} className="ml-0.5 inline" />
                            </button>
                        </p>
                    </div>

                    {/* Footer */}
                    <p className="mt-4 flex items-center justify-center gap-1.5 text-[9px] font-semibold tracking-wider text-slate-400">
                        <ShieldCheck size={12} />
                        YOUR INFORMATION IS PROTECTED
                    </p>

                </div>
            </motion.div>
        </div>
    );
};

export default Login;
