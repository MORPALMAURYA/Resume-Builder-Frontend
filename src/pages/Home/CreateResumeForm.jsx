
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";

import {
    FileText,
    Sparkles,
    ArrowRight,
    LoaderCircle,
    AlertCircle,
    X,
    WandSparkles,
    CheckCircle2,
} from "lucide-react";

const CreateResumeForm = ({ onResumeCreated, onClose }) => {
    const [title, setTitle] = useState("");
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const handleCreateResume = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError("Please enter a resume title.");
            return;
        }

        setError("");
        setIsLoading(true);

        try {
            const response = await axiosInstance.post(
                API_PATHS.RESUME.CREATE,
                {
                    title: title.trim(),
                }
            );

            if (response.data?._id) {
                onClose && onClose();
                onResumeCreated && onResumeCreated();

                navigate(`/resume/${response.data._id}`);
            }
        } catch (error) {
            if (error.response?.data?.message) {
                setError(error.response.data.message);
            } else {
                setError("Something went wrong. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative w-[90vw] max-w-[520px] overflow-hidden rounded-[28px] bg-white p-6 shadow-2xl shadow-slate-900/10 sm:p-9">

            {/* Decorative Background */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet-100/80 blur-[70px]" />
            <div className="pointer-events-none absolute -bottom-28 -left-24 h-64 w-64 rounded-full bg-blue-100/70 blur-[70px]" />

            <div className="relative z-10">

                {/* Top Header */}
                <div className="mb-7 flex items-center justify-between">

                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#172033] text-white shadow-lg shadow-slate-900/15">
                            <FileText className="h-6 w-6" />
                        </div>

                        <div>
                            <h2 className="text-lg font-black tracking-tight text-[#172033]">
                                Resume<span className="text-violet-600">Builder</span>
                            </h2>
                            <p className="text-[9px] font-bold tracking-[.2em] text-slate-400">
                                CREATE YOUR NEXT CHAPTER
                            </p>
                        </div>
                    </div>

                    {onClose && (
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isLoading}
                            aria-label="Close"
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 transition hover:rotate-90 hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:opacity-50"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    )}
                </div>

                {/* Heading */}
                <div className="mb-7">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-violet-600" />
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-violet-700">
              New Resume
            </span>
                    </div>

                    <h3 className="text-[30px] font-black leading-tight tracking-[-1.3px] text-[#172033] sm:text-[34px]">
                        Let's create your
                        <br />
                        next <span className="text-violet-600">success story.</span>
                    </h3>

                    <p className="mt-3 max-w-[380px] text-sm leading-6 text-slate-500">
                        Give your resume a professional title. You can add your
                        experience, education and skills in the next step.
                    </p>
                </div>

                {/* Resume Preview Card */}
                <div className="mb-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/80 p-4 transition duration-300 hover:border-violet-200 hover:bg-violet-50/40">
                    <div className="flex items-center gap-4">

                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm">
                            <FileText className="h-7 w-7" />
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                Resume Preview
                            </p>

                            <p className="mt-1 truncate text-sm font-extrabold text-[#172033]">
                                {title.trim() || "Your Professional Resume"}
                            </p>

                            <div className="mt-2 flex items-center gap-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                <span className="text-[10px] font-medium text-slate-500">
                  Ready to customize
                </span>
                            </div>
                        </div>

                        <WandSparkles className="h-5 w-5 shrink-0 text-violet-400" />
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleCreateResume} className="space-y-5">

                    <div>
                        <label
                            htmlFor="resume-title"
                            className="mb-2 block text-xs font-bold text-slate-700"
                        >
                            Resume Title
                        </label>

                        <div className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 transition duration-300 focus-within:border-violet-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-500/10">
                            <FileText className="h-[19px] w-[19px] shrink-0 text-slate-400 transition group-focus-within:text-violet-600" />

                            <input
                                id="resume-title"
                                type="text"
                                value={title}
                                onChange={(e) => {
                                    setTitle(e.target.value);
                                    if (error) setError("");
                                }}
                                placeholder="e.g. Software Developer Resume"
                                disabled={isLoading}
                                maxLength={100}
                                autoFocus
                                className="h-[52px] w-full bg-transparent text-sm font-semibold text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400 disabled:cursor-not-allowed"
                            />
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                            <p className="text-[10px] text-slate-400">
                                Choose a name that's easy to recognize.
                            </p>

                            <span className="text-[10px] font-medium tabular-nums text-slate-400">
                {title.length}/100
              </span>
                        </div>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="flex items-start gap-2.5 rounded-xl border border-red-100 bg-red-50 p-3">
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                            <p className="text-xs font-medium leading-5 text-red-600">
                                {error}
                            </p>
                        </div>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="group relative flex h-[54px] w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-violet-600 text-sm font-extrabold text-white shadow-lg shadow-violet-600/20 transition duration-300 hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-xl hover:shadow-violet-600/25 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                        <span className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-[100%]" />

                        {isLoading ? (
                            <>
                                <LoaderCircle className="h-5 w-5 animate-spin" />
                                Creating your resume...
                            </>
                        ) : (
                            <>
                                <Sparkles className="h-4 w-4" />
                                Create My Resume
                                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                            </>
                        )}
                    </button>
                </form>

                {/* Footer */}
                <div className="mt-6 flex items-center justify-center gap-2 border-t border-slate-100 pt-5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    <p className="text-[10px] font-semibold tracking-wide text-slate-400">
                        YOU CAN EDIT YOUR RESUME ANYTIME
                    </p>
                </div>

            </div>
        </div>
    );
};

export default CreateResumeForm;
