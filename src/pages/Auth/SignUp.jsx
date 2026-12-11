
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import { validateEmail } from "../../utils/helper";
import ProfilePhotoSelector from "../../components/Inputs/ProfilePhotoSelector";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import uploadImage from "../../utils/uploadImage";

import {
    FileText,
    Sparkles,
    Mail,
    Lock,
    User,
    Eye,
    EyeOff,
    ArrowRight,
    ShieldCheck,
    LoaderCircle,
    AlertCircle,
    CheckCircle2,
    RefreshCw,
    Send,
    MoveUpRight,
    X
} from "lucide-react";

const SignUp = ({ setCurrentPage }) => {
    const [profilePic, setProfilePic] = useState(null);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [info, setInfo] = useState("");
    const [verificationSent, setVerificationSent] = useState(false);
    const [registeredEmail, setRegisteredEmail] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    // Close Signup
    const closeSignup = () => {
        if (setCurrentPage) {
            setCurrentPage(null);
        }

        navigate("/");
    };

    // Registration
    const handleSignUp = async (e) => {
        e.preventDefault();

        if (!fullName.trim()) {
            setError("Please enter your full name.");
            return;
        }

        if (!validateEmail(email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }

        if (!password) {
            setError("Please enter your password.");
            return;
        }

        setError("");
        setInfo("");
        setIsSubmitting(true);

        try {
            let profileImageUrl = "";

            if (profilePic) {
                const response = await uploadImage(profilePic);
                profileImageUrl = response.imageUrl || "";
            }

            await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
                name: fullName.trim(),
                email: email.trim(),
                password,
                profileImageUrl
            });

            setRegisteredEmail(email.trim());
            setVerificationSent(true);
            setInfo("Verification email sent successfully.");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    // Resend Verification
    const handleResendVerification = async () => {
        setError("");
        setInfo("");
        setIsResending(true);

        try {
            await axiosInstance.post(
                API_PATHS.AUTH.RESEND_VERIFICATION,
                { email: registeredEmail }
            );

            setInfo("Verification email resent successfully.");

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
        "h-[44px] w-full bg-transparent text-sm font-medium text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400";

    return (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) {
                    closeSignup();
                }
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                onMouseDown={(e) => e.stopPropagation()}
                className="relative mx-auto max-h-[95vh] w-[90vw] max-w-[420px] overflow-y-auto overflow-x-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-7"
            >
                {/* Background Effects */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-violet-100/70 blur-3xl" />

                <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-blue-100/60 blur-3xl" />

                <div className="relative z-10">

                    {/* Close Button */}
                    <button
                        type="button"
                        onClick={closeSignup}
                        aria-label="Close signup"
                        className="absolute -right-1 -top-1 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-all duration-200 hover:rotate-90 hover:bg-red-50 hover:text-red-600"
                    >
                        <X size={19} />
                    </button>

                    {/* Brand */}
                    <div className="mb-5 flex items-center justify-between pr-9">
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

                    <AnimatePresence mode="wait">
                        {!verificationSent ? (
                            <motion.div
                                key="signup"
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                            >
                                {/* Heading */}
                                <div className="mb-4">
                                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                                        <Sparkles size={18} />
                                    </div>

                                    <h3 className="text-[27px] font-black tracking-tight text-[#172033]">
                                        Create account<span className="text-violet-600">.</span>
                                    </h3>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Start building your professional resume.
                                    </p>
                                </div>

                                {/* Signup Form */}
                                <form onSubmit={handleSignUp} className="space-y-3">

                                    {/* Profile Photo */}
                                    <div className="flex items-center gap-3 rounded-xl border border-dashed border-violet-200 bg-violet-50/50 px-3 py-2">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-violet-600 shadow-sm">
                                            <User size={17} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs font-bold text-slate-700">
                                                Profile photo
                                            </p>

                                            <p className="text-[10px] text-slate-400">
                                                Upload a professional picture
                                            </p>
                                        </div>

                                        <div className="shrink-0">
                                            <ProfilePhotoSelector
                                                image={profilePic}
                                                setImage={setProfilePic}
                                            />
                                        </div>
                                    </div>

                                    {/* Full Name */}
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold text-slate-700">
                                            Full Name
                                        </label>

                                        <div className={inputWrapper}>
                                            <User size={17} className="shrink-0 text-slate-400 group-focus-within:text-violet-600" />

                                            <input
                                                type="text"
                                                value={fullName}
                                                onChange={(e) => setFullName(e.target.value)}
                                                placeholder="Enter your full name"
                                                autoComplete="name"
                                                required
                                                className={inputClass}
                                            />
                                        </div>
                                    </div>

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
                                                placeholder="Create a password"
                                                autoComplete="new-password"
                                                required
                                                className={inputClass}
                                            />

                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="text-slate-400 hover:text-violet-600"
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

                                    {/* Submit */}
                                    <motion.button
                                        whileHover={{ y: -1 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-sm font-bold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-700 disabled:opacity-60"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <LoaderCircle size={18} className="animate-spin" />
                                                Creating account...
                                            </>
                                        ) : (
                                            <>
                                                Create your account
                                                <ArrowRight size={18} />
                                            </>
                                        )}
                                    </motion.button>
                                </form>

                                {/* Login Navigation */}
                                <div className="mt-4 border-t border-slate-100 pt-4 text-center">
                                    <p className="text-xs text-slate-500">
                                        Already have an account?{" "}

                                        <button
                                            type="button"
                                            onClick={() => setCurrentPage("login")}
                                            className="font-extrabold text-violet-600 hover:text-violet-800"
                                        >
                                            Login
                                            <MoveUpRight size={12} className="ml-0.5 inline" />
                                        </button>
                                    </p>
                                </div>

                                {/* Footer */}
                                <p className="mt-4 flex items-center justify-center gap-1.5 text-[9px] font-semibold tracking-wider text-slate-400">
                                    <ShieldCheck size={12} />
                                    YOUR INFORMATION IS PROTECTED
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="verification"
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="py-4 text-center"
                            >
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                                    <Send size={27} />
                                </div>

                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700">
                                    <CheckCircle2 size={13} />
                                    ACCOUNT REGISTERED
                                </span>

                                <h3 className="mt-3 text-2xl font-black text-[#172033]">
                                    Verify your email<span className="text-violet-600">.</span>
                                </h3>

                                <p className="mx-auto mt-2 max-w-[290px] text-xs leading-5 text-slate-500">
                                    We've sent a verification link to your email. Please verify before logging in.
                                </p>

                                <div className="my-5 flex items-center gap-3 rounded-xl border border-violet-100 bg-violet-50 p-3 text-left">
                                    <Mail size={20} className="shrink-0 text-violet-600" />

                                    <div className="min-w-0">
                                        <p className="text-[9px] font-bold uppercase text-violet-500">
                                            Verification email sent to
                                        </p>

                                        <p className="mt-1 truncate text-xs font-bold text-slate-800">
                                            {registeredEmail}
                                        </p>
                                    </div>
                                </div>

                                {error && (
                                    <p className="mb-3 rounded-lg bg-red-50 p-3 text-left text-xs text-red-600">
                                        {error}
                                    </p>
                                )}

                                {info && (
                                    <p className="mb-3 rounded-lg bg-emerald-50 p-3 text-left text-xs text-emerald-700">
                                        {info}
                                    </p>
                                )}

                                <button
                                    type="button"
                                    onClick={handleResendVerification}
                                    disabled={isResending}
                                    className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-violet-200 text-xs font-bold text-violet-700 hover:bg-violet-50 disabled:opacity-60"
                                >
                                    {isResending ? (
                                        <LoaderCircle size={15} className="animate-spin" />
                                    ) : (
                                        <RefreshCw size={15} />
                                    )}
                                    Resend verification email
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setCurrentPage("login")}
                                    className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-xs font-bold text-white hover:bg-violet-700"
                                >
                                    Continue to Login
                                    <ArrowRight size={16} />
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
};

export default SignUp;
