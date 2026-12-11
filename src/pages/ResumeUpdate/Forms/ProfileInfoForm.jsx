
import React from "react";
import { UserRound, BriefcaseBusiness, FileText, Sparkles } from "lucide-react";

import ProfilePhotoSelector from "../../../components/Inputs/ProfilePhotoSelector";
import Input from "../../../components/Inputs/Input";

const ProfileInfoForm = ({ profileData, updateSection }) => {
    return (
        <div className="space-y-7">

            {/* SECTION HEADER */}
            <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                    <UserRound size={21} />
                </div>

                <div>
                    <h2 className="text-lg font-bold tracking-tight text-slate-900">
                        Personal Information
                    </h2>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                        Let's start with your basic details. This information
                        helps employers know who you are.
                    </p>
                </div>
            </div>

            {/* PROFILE PHOTO */}
            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-violet-50/70 to-white p-5">
                <div className="mb-4 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-violet-600 shadow-sm">
                        <UserRound size={16} />
                    </div>

                    <div>
                        <h3 className="text-sm font-bold text-slate-800">
                            Profile Photo
                        </h3>

                        <p className="text-[11px] text-slate-500">
                            Upload a professional profile picture.
                        </p>
                    </div>
                </div>

                <ProfilePhotoSelector
                    image={
                        profileData?.profileImg ||
                        profileData?.profilePreviewUrl
                    }
                    setImage={(value) =>
                        updateSection("profileImg", value)
                    }
                    preview={profileData?.profilePreviewUrl}
                    setPreview={(value) =>
                        updateSection("profilePreviewUrl", value)
                    }
                />
            </div>

            {/* BASIC DETAILS */}
            <div className="space-y-5">

                <div className="flex items-center gap-2">
                    <BriefcaseBusiness size={17} className="text-violet-600" />

                    <h3 className="text-sm font-bold text-slate-800">
                        Basic Details
                    </h3>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                    {/* FULL NAME */}
                    <div className="space-y-2">
                        <Input
                            value={profileData.fullName || ""}
                            onChange={({ target }) =>
                                updateSection("fullName", target.value)
                            }
                            label="Full Name"
                            placeholder="e.g. John Doe"
                            type="text"
                        />

                        <p className="text-[10px] text-slate-400">
                            Enter your full legal name.
                        </p>
                    </div>

                    {/* DESIGNATION */}
                    <div className="space-y-2">
                        <Input
                            value={profileData.designation || ""}
                            onChange={({ target }) =>
                                updateSection("designation", target.value)
                            }
                            label="Professional Title"
                            placeholder="e.g. Full Stack Developer"
                            type="text"
                        />

                        <p className="text-[10px] text-slate-400">
                            Your current role or desired job position.
                        </p>
                    </div>
                </div>
            </div>

            {/* PROFESSIONAL SUMMARY */}
            <div className="space-y-3">

                <div className="flex items-center gap-2">
                    <FileText size={17} className="text-violet-600" />

                    <h3 className="text-sm font-bold text-slate-800">
                        Professional Summary
                    </h3>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-all focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-100">

                    <textarea
                        placeholder="Write a short professional introduction highlighting your skills, experience, achievements and career goals..."
                        className="min-h-[140px] w-full resize-y border-0 bg-transparent px-4 py-4 text-sm leading-6 text-slate-700 outline-none placeholder:text-slate-400 focus:ring-0"
                        rows={5}
                        maxLength={1000}
                        value={profileData.summary || ""}
                        onChange={({ target }) =>
                            updateSection("summary", target.value)
                        }
                    />

                    <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-3">
                        <div className="flex items-center gap-2">
                            <Sparkles size={13} className="text-violet-500" />

                            <span className="text-[10px] font-medium text-slate-500">
                                Keep it short, clear and professional.
                            </span>
                        </div>

                        <span className="text-[10px] font-semibold text-slate-400">
                            {(profileData.summary || "").length}/1000
                        </span>
                    </div>
                </div>
            </div>

            {/* HELPFUL TIP */}
            <div className="flex gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4">
                <Sparkles
                    size={17}
                    className="mt-0.5 shrink-0 text-indigo-600"
                />

                <div>
                    <p className="text-xs font-bold text-indigo-900">
                        Professional Tip
                    </p>

                    <p className="mt-1 text-[11px] leading-5 text-indigo-700">
                        Use a clear profile photo, a specific job title and
                        a strong summary. Highlight your most relevant skills
                        and achievements.
                    </p>
                </div>
            </div>

        </div>
    );
};

export default ProfileInfoForm;
