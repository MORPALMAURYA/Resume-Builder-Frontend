
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    ArrowLeft,
    ChevronLeft,
    ChevronRight,
    Download,
    Eye,
    FileText,
    LoaderCircle,
    Mail,
    Palette,
    Save,
    Trash2,
    Sparkles,
    Check,
    LayoutDashboard,
} from "lucide-react";

import toast from "react-hot-toast";

import DashboardLayout from "../../components/layouts/DashboardLayout";
import TitleInput from "../../components/Inputs/TitleInput";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";

import ProfileInfoForm from "./Forms/ProfileInfoForm";
import ContactInfoForm from "./Forms/ContactInfoForm";
import WorkExperienceForm from "./Forms/WorkExperienceForm";
import EducationDetailsForm from "./Forms/EducationDetailsForm";
import SkillsInfoForm from "./Forms/SkillsInfoForm";
import ProjectsDetailFrom from "./Forms/ProjectsDetailFrom";
import CertificationInfoFrom from "./Forms/CertificationInfoFrom";
import AdditionalInfoFrom from "./Forms/AdditionalInfoFrom";

import RenderResume from "../../components/ResumeTemplates/RenderResume";

import {
    captureElementAsImage,
    dataURLtoFile,
    fixTailwindColors,
} from "../../utils/helper";

import ThemeSelector from "./ThemeSelector";
import Modal from "../../components/Modal";
import EmailPopup from "../../components/EmailPopup";
import { downloadPDF } from "../../utils/pdfGenerator";

const PAGES = [
    "profile-info",
    "contact-info",
    "work-experience",
    "education-info",
    "skills",
    "projects",
    "certifications",
    "additionalInfo",
];

const STEP_LABELS = [
    "Personal Details",
    "Contact Information",
    "Work Experience",
    "Education",
    "Skills",
    "Projects",
    "Certifications",
    "Additional Information",
];

const STEP_SHORT_LABELS = [
    "Profile",
    "Contact",
    "Experience",
    "Education",
    "Skills",
    "Projects",
    "Certificates",
    "Additional",
];

const EditResume = () => {
    const { resumeId } = useParams();
    const navigate = useNavigate();

    const resumeRef = useRef(null);
    const resumeDownloadRef = useRef(null);

    const [baseWidth, setBaseWidth] = useState(800);

    const [openThemeSelector, setOpenThemeSelector] = useState(false);
    const [openPreviewModal, setOpenPreviewModal] = useState(false);
    const [openEmailPopup, setOpenEmailPopup] = useState(false);

    const [currentPage, setCurrentPage] = useState("profile-info");
    const [progress, setProgress] = useState(0);

    const [resumeData, setResumeData] = useState({
        title: "",
        thumbnailLink: "",
        profileInfo: {
            profileImg: null,
            profilePreviewUrl: "",
            fullName: "",
            designation: "",
            summary: "",
        },
        template: {
            theme: "",
            colorPalette: "",
        },
        contactInfo: {
            email: "",
            phone: "",
            location: "",
            linkedin: "",
            github: "",
            website: "",
        },
        workExperience: [
            {
                company: "",
                role: "",
                startDate: "",
                endDate: "",
                description: "",
            },
        ],
        education: [
            {
                degree: "",
                institution: "",
                startDate: "",
                endDate: "",
            },
        ],
        skills: [{ name: "", progress: 0 }],
        projects: [
            {
                title: "",
                description: "",
                github: "",
                liveDemo: "",
            },
        ],
        certifications: [
            {
                title: "",
                issuer: "",
                year: "",
            },
        ],
        languages: [{ name: "", progress: 0 }],
        interests: [""],
    });

    const [errorMsg, setErrorMsg] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const currentStepIndex = PAGES.indexOf(currentPage);

    // VALIDATION
    const validateAndNext = (e) => {
        e?.preventDefault?.();

        const errors = [];

        switch (currentPage) {
            case "profile-info": {
                const { fullName, designation, summary } =
                    resumeData.profileInfo;

                if (!fullName.trim()) errors.push("Full Name is required");
                if (!designation.trim()) errors.push("Designation is required");
                if (!summary.trim()) errors.push("Summary is required");
                break;
            }

            case "contact-info": {
                const { email, phone, location } = resumeData.contactInfo;

                if (!location?.trim()) errors.push("Address is required");

                if (!email?.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
                    errors.push("Valid email is required");
                }

                if (!phone?.trim()) errors.push("Phone number is required");
                break;
            }

            case "work-experience":
                resumeData.workExperience.forEach(
                    ({ company, role, startDate, endDate }, index) => {
                        if (!company.trim())
                            errors.push(`Company is required in experience ${index + 1}`);

                        if (!role.trim())
                            errors.push(`Role is required in experience ${index + 1}`);

                        if (!startDate || !endDate)
                            errors.push(`Start and End dates are required in experience ${index + 1}`);
                    }
                );
                break;

            case "education-info":
                resumeData.education.forEach(
                    ({ degree, institution, startDate, endDate }, index) => {
                        if (!degree.trim())
                            errors.push(`Degree is required in education ${index + 1}`);

                        if (!institution.trim())
                            errors.push(`Institution is required in education ${index + 1}`);

                        if (!startDate || !endDate)
                            errors.push(`Start and End dates are required in education ${index + 1}`);
                    }
                );
                break;

            case "skills":
                resumeData.skills.forEach(({ name, progress }, index) => {
                    if (!name.trim())
                        errors.push(`Skill name is required in skill ${index + 1}`);

                    if (progress < 1 || progress > 100)
                        errors.push(`Skill progress must be between 1 and 100 in skill ${index + 1}`);
                });
                break;

            case "projects":
                resumeData.projects.forEach(({ title, description }, index) => {
                    if (!title.trim())
                        errors.push(`Project title is required in project ${index + 1}`);

                    if (!description.trim())
                        errors.push(`Project description is required in project ${index + 1}`);
                });
                break;

            case "certifications":
                resumeData.certifications.forEach(({ title, issuer }, index) => {
                    if (!title.trim())
                        errors.push(`Certification title is required in certification ${index + 1}`);

                    if (!issuer.trim())
                        errors.push(`Issuer is required in certification ${index + 1}`);
                });
                break;

            case "additionalInfo":
                if (!resumeData.languages.length || !resumeData.languages[0].name?.trim())
                    errors.push("At least one language is required");

                if (!resumeData.interests.length || !resumeData.interests[0]?.trim())
                    errors.push("At least one interest is required");
                break;

            default:
                break;
        }

        if (errors.length > 0) {
            setErrorMsg(errors.join(", "));
            return;
        }

        setErrorMsg("");
        goToNextStep();
    };

    // NAVIGATION
    const goToNextStep = () => {
        if (currentPage === "additionalInfo") {
            setOpenPreviewModal(true);
            return;
        }

        const nextIndex = currentStepIndex + 1;

        if (nextIndex < PAGES.length) {
            setCurrentPage(PAGES[nextIndex]);
            setProgress(Math.round((nextIndex / (PAGES.length - 1)) * 100));
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    const goBack = () => {
        if (currentStepIndex === 0) {
            navigate("/dashboard");
            return;
        }

        const previousIndex = currentStepIndex - 1;

        setCurrentPage(PAGES[previousIndex]);
        setProgress(Math.round((previousIndex / (PAGES.length - 1)) * 100));
        setErrorMsg("");

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const goToStep = (index) => {
        if (index > currentStepIndex) return;

        setCurrentPage(PAGES[index]);
        setProgress(Math.round((index / (PAGES.length - 1)) * 100));
        setErrorMsg("");
    };

    // UPDATE DATA
    const updateSection = (section, key, value) => {
        setResumeData((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [key]: value,
            },
        }));
    };

    const updateArrayItem = (section, index, key, value) => {
        setResumeData((prev) => {
            const updatedArray = [...prev[section]];

            updatedArray[index] =
                key === null
                    ? value
                    : { ...updatedArray[index], [key]: value };

            return { ...prev, [section]: updatedArray };
        });
    };

    const addArrayItem = (section, newItem) => {
        setResumeData((prev) => ({
            ...prev,
            [section]: [...prev[section], newItem],
        }));
    };

    const removeArrayItem = (section, index) => {
        setResumeData((prev) => {
            const updatedArray = [...prev[section]];
            updatedArray.splice(index, 1);

            return { ...prev, [section]: updatedArray };
        });
    };

    // FORM RENDERING
    const renderForm = () => {
        switch (currentPage) {
            case "profile-info":
                return (
                    <ProfileInfoForm
                        profileData={resumeData.profileInfo}
                        updateSection={(key, value) =>
                            updateSection("profileInfo", key, value)
                        }
                        onNext={validateAndNext}
                    />
                );

            case "contact-info":
                return (
                    <ContactInfoForm
                        contactInfo={resumeData.contactInfo}
                        updateSection={(key, value) =>
                            updateSection("contactInfo", key, value)
                        }
                    />
                );

            case "work-experience":
                return (
                    <WorkExperienceForm
                        workExperience={resumeData.workExperience}
                        updateArrayItem={(i, k, v) =>
                            updateArrayItem("workExperience", i, k, v)
                        }
                        addArrayItem={(item) =>
                            addArrayItem("workExperience", item)
                        }
                        removeArrayItem={(i) =>
                            removeArrayItem("workExperience", i)
                        }
                    />
                );

            case "education-info":
                return (
                    <EducationDetailsForm
                        educationInfo={resumeData.education}
                        updateArrayItem={(i, k, v) =>
                            updateArrayItem("education", i, k, v)
                        }
                        addArrayItem={(item) =>
                            addArrayItem("education", item)
                        }
                        removeArrayItem={(i) =>
                            removeArrayItem("education", i)
                        }
                    />
                );

            case "skills":
                return (
                    <SkillsInfoForm
                        skillsInfo={resumeData.skills}
                        updateArrayItem={(i, k, v) =>
                            updateArrayItem("skills", i, k, v)
                        }
                        addArrayItem={(item) =>
                            addArrayItem("skills", item)
                        }
                        removeArrayItem={(i) =>
                            removeArrayItem("skills", i)
                        }
                    />
                );

            case "projects":
                return (
                    <ProjectsDetailFrom
                        projectInfo={resumeData.projects}
                        updateArrayItem={(i, k, v) =>
                            updateArrayItem("projects", i, k, v)
                        }
                        addArrayItem={(item) =>
                            addArrayItem("projects", item)
                        }
                        removeArrayItem={(i) =>
                            removeArrayItem("projects", i)
                        }
                    />
                );

            case "certifications":
                return (
                    <CertificationInfoFrom
                        certifications={resumeData.certifications}
                        updateArrayItem={(i, k, v) =>
                            updateArrayItem("certifications", i, k, v)
                        }
                        addArrayItem={(item) =>
                            addArrayItem("certifications", item)
                        }
                        removeArrayItem={(i) =>
                            removeArrayItem("certifications", i)
                        }
                    />
                );

            case "additionalInfo":
                return (
                    <AdditionalInfoFrom
                        languages={resumeData.languages}
                        interests={resumeData.interests}
                        updateArrayItem={(section, i, k, v) =>
                            updateArrayItem(section, i, k, v)
                        }
                        addArrayItem={(section, item) =>
                            addArrayItem(section, item)
                        }
                        removeArrayItem={(section, i) =>
                            removeArrayItem(section, i)
                        }
                    />
                );

            default:
                return null;
        }
    };

    // FETCH RESUME
    const fetchResumeDetailsById = async () => {
        try {
            const response = await axiosInstance.get(
                API_PATHS.RESUME.GET_BY_ID(resumeId)
            );

            if (response.data?._id) {
                const info = response.data;

                setResumeData((prev) => ({
                    ...prev,
                    title: info.title || "Untitled",
                    thumbnailLink: info.thumbnailLink || "",
                    template: info.template || prev.template,

                    profileInfo: {
                        ...prev.profileInfo,
                        ...info.profileInfo,
                    },

                    contactInfo: {
                        ...prev.contactInfo,
                        ...info.contactInfo,
                    },

                    workExperience: info.workExperience?.length
                        ? info.workExperience : prev.workExperience,

                    education: info.education?.length
                        ? info.education : prev.education,

                    skills: info.skills?.length
                        ? info.skills : prev.skills,

                    projects: info.projects?.length
                        ? info.projects : prev.projects,

                    certifications: info.certifications?.length
                        ? info.certifications : prev.certifications,

                    languages: info.languages?.length
                        ? info.languages : prev.languages,

                    interests: info.interests?.length
                        ? info.interests : prev.interests,
                }));
            }
        } catch (error) {
            console.error("Error fetching resume:", error);
            toast.error("Unable to load resume details.");
        }
    };

    // SAVE RESUME DETAILS
    const updateResumeDetails = async (thumbnailLink, profilePreviewUrl) => {
        const updatePayload = {
            ...resumeData,
            thumbnailLink: thumbnailLink || "",
            profileInfo: {
                ...resumeData.profileInfo,
                profilePreviewUrl: profilePreviewUrl || "",
            },
        };

        if (updatePayload.profileInfo.profileImg) {
            delete updatePayload.profileInfo.profileImg;
        }

        await axiosInstance.put(
            API_PATHS.RESUME.UPDATE(resumeId),
            updatePayload
        );
    };

    // UPLOAD IMAGES
    const uploadResumeImages = async () => {
        if (!resumeRef.current) {
            toast.error("Resume preview is not ready.");
            return;
        }

        try {
            setIsLoading(true);

            fixTailwindColors(resumeRef.current);

            const imageDataUrl = await captureElementAsImage(resumeRef.current);

            const thumbnailFile = dataURLtoFile(
                imageDataUrl,
                `resume-${resumeId}.png`
            );

            const profileImageFile = resumeData.profileInfo.profileImg || null;

            const formData = new FormData();

            if (profileImageFile) {
                formData.append("profileImage", profileImageFile);
            }

            if (thumbnailFile) {
                formData.append("thumbnail", thumbnailFile);
            }

            const response = await axiosInstance.put(
                API_PATHS.RESUME.UPLOAD_IMAGES(resumeId),
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            const { thumbnailLink, profilePreviewUrl } = response.data;

            await updateResumeDetails(thumbnailLink, profilePreviewUrl);

            toast.success("Resume updated successfully!");
            navigate("/dashboard");

        } catch (error) {
            console.error("Error saving resume:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to save resume. Please try again."
            );

        } finally {
            setIsLoading(false);
        }
    };

    // DELETE RESUME
    const handleDeleteResume = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this resume?"
        );

        if (!confirmed) return;

        try {
            setIsLoading(true);

            await axiosInstance.delete(
                API_PATHS.RESUME.DELETE(resumeId)
            );

            toast.success("Resume deleted successfully!");
            navigate("/dashboard");

        } catch (error) {
            console.error("Delete error:", error);

            toast.error(
                error.response?.data?.message ||
                "Unable to delete resume."
            );

        } finally {
            setIsLoading(false);
        }
    };

    // DOWNLOAD PDF
    const downloadResume = () => {
        if (!resumeDownloadRef.current) {
            toast.error("Resume preview is not ready.");
            return;
        }

        downloadPDF(resumeDownloadRef.current, resumeData.title);
    };

    // RESPONSIVE WIDTH
    useEffect(() => {
        const element = resumeRef.current;
        if (!element) return;

        const updateWidth = () => setBaseWidth(element.offsetWidth);

        updateWidth();

        const observer = new ResizeObserver(updateWidth);
        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    // FETCH DATA
    useEffect(() => {
        if (resumeId) fetchResumeDetailsById();
    }, [resumeId]);

    return (
        <DashboardLayout>
            <div className="min-h-screen bg-[#f5f6fb]">

                {/* TOP NAVBAR */}
                <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
                    <div className="mx-auto flex max-w-[1700px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">

                        <div className="flex min-w-0 items-center gap-3">
                            <button
                                onClick={goBack}
                                disabled={isLoading}
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600"
                            >
                                <ArrowLeft size={18} />
                            </button>

                            <div className="hidden h-8 w-px bg-slate-200 sm:block" />

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-200">
                                <FileText size={19} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-violet-600">
                                    Resume Studio
                                </p>

                                <div className="max-w-[150px] sm:max-w-[280px]">
                                    <TitleInput
                                        title={resumeData.title}
                                        setTitle={(value) =>
                                            setResumeData((prev) => ({
                                                ...prev,
                                                title: value,
                                            }))
                                        }
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">

                            <button
                                onClick={() => setOpenThemeSelector(true)}
                                disabled={isLoading}
                                className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
                            >
                                <Palette size={16} />
                                <span className="hidden md:inline">Themes</span>
                            </button>

                            <button
                                onClick={() => setOpenPreviewModal(true)}
                                className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                            >
                                <Eye size={16} />
                                <span className="hidden md:inline">Preview</span>
                            </button>

                            <button
                                onClick={uploadResumeImages}
                                disabled={isLoading}
                                className="flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 text-xs font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-violet-300 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isLoading ? (
                                    <LoaderCircle size={16} className="animate-spin" />
                                ) : (
                                    <Save size={16} />
                                )}

                                <span className="hidden sm:inline">
                                    {isLoading ? "Saving..." : "Save Resume"}
                                </span>
                            </button>

                            <button
                                onClick={handleDeleteResume}
                                disabled={isLoading}
                                title="Delete Resume"
                                className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                            >
                                <Trash2 size={17} />
                            </button>
                        </div>
                    </div>
                </header>

                {/* MAIN CONTENT */}
                <main className="mx-auto max-w-[1700px] px-4 py-7 sm:px-6 lg:px-8">

                    {/* PAGE HEADING */}
                    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-violet-600">
                                <LayoutDashboard size={14} />
                                <span>Dashboard / Resume Editor</span>
                            </div>

                            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                                Build your perfect resume
                            </h1>

                            <p className="mt-2 text-sm text-slate-500">
                                Create, customize and preview your professional resume.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-4 py-2">
                            <Sparkles size={15} className="text-violet-600" />
                            <span className="text-xs font-bold text-violet-700">
                                Professional Resume Builder
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 items-start gap-7 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">

                        {/* LEFT EDITOR */}
                        <section className="min-w-0">

                            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">

                                {/* EDITOR HEADER */}
                                <div className="border-b border-slate-100 bg-gradient-to-r from-white to-violet-50/50 px-5 py-5 sm:px-7">

                                    <div className="mb-4 flex items-center justify-between">
                                        <div>
                                            <h2 className="text-base font-bold text-slate-900">
                                                Resume Information
                                            </h2>

                                            <p className="mt-1 text-xs text-slate-500">
                                                Complete each section to build your resume.
                                            </p>
                                        </div>

                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                                            <FileText size={20} />
                                        </div>
                                    </div>

                                    {/* PROGRESS */}
                                    <div className="mb-2 flex items-center justify-between">
                                        <span className="text-xs font-semibold text-slate-600">
                                            Overall Progress
                                        </span>

                                        <span className="text-sm font-extrabold text-violet-600">
                                            {progress}%
                                        </span>
                                    </div>

                                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                                        <div
                                            className="h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 transition-all duration-500"
                                            style={{
                                                width: `${Math.max(progress, 2)}%`,
                                            }}
                                        />
                                    </div>

                                    {/* STEPPER */}
                                    <div className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-8">
                                        {STEP_SHORT_LABELS.map((label, index) => {
                                            const active = index === currentStepIndex;
                                            const completed = index < currentStepIndex;

                                            return (
                                                <button
                                                    key={label}
                                                    type="button"
                                                    onClick={() => goToStep(index)}
                                                    disabled={!completed && !active}
                                                    title={STEP_LABELS[index]}
                                                    className={`group flex flex-col items-center gap-2 rounded-xl px-1 py-2 transition ${
                                                        active
                                                            ? "bg-violet-100/80"
                                                            : completed
                                                                ? "hover:bg-emerald-50"
                                                                : "opacity-60"
                                                    }`}
                                                >
                                                    <span
                                                        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition ${
                                                            active
                                                                ? "bg-violet-600 text-white shadow-md shadow-violet-200"
                                                                : completed
                                                                    ? "bg-emerald-100 text-emerald-700"
                                                                    : "bg-slate-100 text-slate-500"
                                                        }`}
                                                    >
                                                        {completed ? (
                                                            <Check size={15} />
                                                        ) : (
                                                            index + 1
                                                        )}
                                                    </span>

                                                    <span
                                                        className={`text-[9px] font-semibold sm:text-[10px] ${
                                                            active
                                                                ? "text-violet-700"
                                                                : completed
                                                                    ? "text-emerald-600"
                                                                    : "text-slate-500"
                                                        }`}
                                                    >
                                                        {label}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* FORM */}
                                <div className="min-h-[450px] px-5 py-7 sm:px-7">

                                    <div className="mb-6">
                                        <div className="mb-2 flex items-center gap-2">
                                            <span className="h-5 w-1 rounded-full bg-violet-600" />

                                            <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
                                                Step {currentStepIndex + 1}
                                            </span>
                                        </div>

                                        <h3 className="text-xl font-bold text-slate-900">
                                            {STEP_LABELS[currentStepIndex]}
                                        </h3>

                                        <p className="mt-1 text-xs text-slate-500">
                                            Enter your information carefully.
                                        </p>
                                    </div>

                                    {renderForm()}

                                    {errorMsg && (
                                        <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                                            {errorMsg}
                                        </div>
                                    )}
                                </div>

                                {/* FOOTER */}
                                <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/80 px-5 py-5 sm:px-7">

                                    <button
                                        type="button"
                                        onClick={goBack}
                                        disabled={isLoading}
                                        className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-xs font-bold text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 disabled:opacity-50"
                                    >
                                        <ChevronLeft size={16} />
                                        Back
                                    </button>

                                    <button
                                        type="button"
                                        onClick={validateAndNext}
                                        disabled={isLoading}
                                        className="flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 text-xs font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-violet-300 disabled:opacity-50"
                                    >
                                        {currentPage === "additionalInfo"
                                            ? "Preview Resume"
                                            : "Continue"}

                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                            </div>

                            {/* DELETE CARD */}
                            <div className="mt-5 flex items-center justify-between rounded-2xl border border-red-100 bg-white p-4 shadow-sm">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500">
                                        <Trash2 size={17} />
                                    </div>

                                    <div>
                                        <p className="text-xs font-bold text-slate-800">
                                            Delete this resume
                                        </p>

                                        <p className="mt-1 text-[11px] text-slate-400">
                                            This action cannot be undone.
                                        </p>
                                    </div>
                                </div>

                                <button
                                    onClick={handleDeleteResume}
                                    disabled={isLoading}
                                    className="rounded-lg px-3 py-2 text-xs font-bold text-red-500 transition hover:bg-red-50"
                                >
                                    Delete
                                </button>
                            </div>
                        </section>

                        {/* RIGHT PREVIEW */}
                        <section className="min-w-0 xl:sticky xl:top-24">

                            <div className="mb-4 flex items-center justify-between">
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">
                                        Live Preview
                                    </h2>

                                    <p className="mt-1 text-xs text-slate-500">
                                        See your resume update in real time.
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2">
                                    <span className="relative flex h-2 w-2">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                                    </span>

                                    <span className="text-[10px] font-bold text-emerald-700">
                                        LIVE
                                    </span>
                                </div>
                            </div>

                            {/* PREVIEW CARD */}
                            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-5">
                                    <div className="flex min-w-0 items-center gap-3">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                                            <FileText size={17} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="truncate text-xs font-bold text-slate-800">
                                                {resumeData.title || "Untitled Resume"}
                                            </p>

                                            <p className="mt-0.5 text-[10px] text-slate-400">
                                                Your professional document
                                            </p>
                                        </div>
                                    </div>

                                    <span className="rounded-lg bg-slate-100 px-2 py-1 text-[9px] font-bold tracking-wider text-slate-500">
                                        A4 FORMAT
                                    </span>
                                </div>

                                {/* RESUME DOCUMENT */}
                                <div className="bg-[#e9eaf2] p-3 sm:p-6">
                                    <div
                                        ref={resumeRef}
                                        className="mx-auto min-h-[600px] w-full max-w-[850px] overflow-hidden bg-white shadow-xl shadow-slate-300/50"
                                    >
                                        <RenderResume
                                            templateId={resumeData?.template?.theme || ""}
                                            resumeData={resumeData}
                                            colorPalette={
                                                resumeData?.template?.colorPalette || []
                                            }
                                            containerWidth={baseWidth}
                                        />
                                    </div>
                                </div>

                                {/* PREVIEW FOOTER */}
                                <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-4 py-4 sm:px-5">
                                    <div>
                                        <p className="text-[11px] font-semibold text-slate-700">
                                            Looking good?
                                        </p>

                                        <p className="mt-1 text-[10px] text-slate-400">
                                            Open full preview before downloading.
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => setOpenPreviewModal(true)}
                                        className="flex shrink-0 items-center gap-2 rounded-xl bg-violet-50 px-4 py-2.5 text-xs font-bold text-violet-700 transition hover:bg-violet-100"
                                    >
                                        <Eye size={15} />
                                        Full Preview
                                    </button>
                                </div>
                            </div>

                            <div className="mt-4 flex items-start gap-3 rounded-xl border border-violet-100 bg-violet-50/70 p-4">
                                <Sparkles size={17} className="mt-0.5 shrink-0 text-violet-600" />

                                <p className="text-[11px] leading-5 text-violet-800">
                                    <strong>Pro Tip:</strong> Keep your resume clean,
                                    professional and concise. Highlight your strongest
                                    skills and achievements.
                                </p>
                            </div>
                        </section>
                    </div>
                </main>
            </div>

            {/* THEME SELECTOR */}
            <Modal
                isOpen={openThemeSelector}
                onClose={() => setOpenThemeSelector(false)}
                title="Choose Resume Theme"
            >
                <div className="h-[80vh] w-[90vw] max-w-[1200px]">
                    <ThemeSelector
                        selectedTheme={resumeData?.template}
                        setSelectedTheme={(value) => {
                            setResumeData((prev) => ({
                                ...prev,
                                template: value || prev.template,
                            }));
                        }}
                        resumeData={resumeData}
                        onClose={() => setOpenThemeSelector(false)}
                    />
                </div>
            </Modal>

            {/* FULL PREVIEW */}
            <Modal
                isOpen={openPreviewModal}
                onClose={() => setOpenPreviewModal(false)}
                title={resumeData.title}
                showActionBtn
                actionBtnText="Download PDF"
                actionBtnIcon={<Download size={16} />}
                onActionClick={downloadResume}
                showSecondaryActionBtn
                secondaryActionBtnText="Send Email"
                secondaryActionBtnIcon={<Mail size={16} />}
                onSecondaryActionClick={() => setOpenEmailPopup(true)}
            >
                <div
                    ref={resumeDownloadRef}
                    className="h-[90vh] w-[98vw] bg-white"
                >
                    <RenderResume
                        templateId={resumeData?.template?.theme || ""}
                        resumeData={resumeData}
                        colorPalette={
                            resumeData?.template?.colorPalette || []
                        }
                    />
                </div>
            </Modal>

            {/* EMAIL POPUP */}
            <EmailPopup
                isOpen={openEmailPopup}
                onClose={() => setOpenEmailPopup(false)}
                resumeId={resumeId}
                resumeTitle={resumeData.title}
                resumePreviewRef={resumeDownloadRef}
            />
        </DashboardLayout>
    );
};

export default EditResume;
