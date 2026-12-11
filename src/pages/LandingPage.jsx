
import React, { useContext, useEffect, useState } from "react";
import {
    AnimatePresence,
    motion,
    useScroll,
    useSpring,
} from "framer-motion";

import {
    ArrowRight,
    ArrowUpRight,
    Check,
    ChevronDown,
    Download,
    FileText,
    Menu,
    Palette,
    ShieldCheck,
    Sparkles,
    Star,
    Zap,
    X,
    BriefcaseBusiness,
    WandSparkles,
    Eye,
    Github,
    Linkedin,
    Mail,
    MoveUpRight,
    MousePointer2,
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";

import HERO_IMG from "../assets/hero-img.png";
import Login from "./Auth/Login";
import SignUp from "./Auth/SignUp";
import Modal from "../components/Modal";
import { UserContext } from "../context/userContext";
import ProfileInfoCard from "../components/Cards/ProfileInfoCard";

/* ---------------- ANIMATION VARIANTS ---------------- */

const fadeUp = {
    hidden: { opacity: 0, y: 45 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
    },
};

const stagger = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.13 },
    },
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.88 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.8, ease: "easeOut" },
    },
};

/* ---------------- DATA ---------------- */

const templates = [
    {
        name: "Modern Professional",
        category: "Professional",
        color: "from-blue-500 to-cyan-400",
        description: "Clean and professional resume for corporate jobs.",
        file: "/samples/modern-professional.pdf",
    },
    {
        name: "Creative Designer",
        category: "Creative",
        color: "from-violet-500 to-fuchsia-500",
        description: "A creative layout for designers and developers.",
        file: "/samples/creative-sidebar.pdf",
    },
    {
        name: "Minimal Clean",
        category: "Minimal",
        color: "from-teal-400 to-emerald-500",
        description: "Simple and elegant resume for every industry.",
        file: "/samples/minimal-clean.pdf",
    },
];

const features = [
    {
        icon: WandSparkles,
        title: "AI-Powered Resume",
        description:
            "Create impressive resume content with smart suggestions and easy editing.",
        color: "from-cyan-400 to-blue-500",
    },
    {
        icon: Palette,
        title: "Beautiful Templates",
        description:
            "Choose from modern, professional and creative resume templates.",
        color: "from-violet-400 to-purple-500",
    },
    {
        icon: Download,
        title: "PDF Download",
        description:
            "Download your resume in a professional PDF format whenever you need.",
        color: "from-blue-400 to-cyan-400",
    },
    {
        icon: ShieldCheck,
        title: "Secure & Private",
        description:
            "Your profile information and resume data stay protected.",
        color: "from-emerald-400 to-teal-500",
    },
    {
        icon: Zap,
        title: "Quick Editing",
        description:
            "Update your experience, education and skills without complicated steps.",
        color: "from-amber-400 to-orange-500",
    },
    {
        icon: BriefcaseBusiness,
        title: "Career Ready",
        description:
            "Build a resume that helps you present your skills confidently.",
        color: "from-pink-400 to-rose-500",
    },
];

const steps = [
    {
        number: "01",
        title: "Create Your Profile",
        description:
            "Add your personal details, education and contact information.",
    },
    {
        number: "02",
        title: "Choose A Template",
        description:
            "Select a professional design that matches your career.",
    },
    {
        number: "03",
        title: "Download Resume",
        description:
            "Preview your resume and download your PDF.",
    },
];

const faqs = [
    {
        question: "Is this resume builder free?",
        answer:
            "You can create and manage your resume using the available features of the platform.",
    },
    {
        question: "Can I download my resume as a PDF?",
        answer:
            "Yes. You can download your completed resume in PDF format.",
    },
    {
        question: "Can I edit my resume later?",
        answer:
            "Yes. You can return to your dashboard and update your resume whenever required.",
    },
    {
        question: "Are resume templates customizable?",
        answer:
            "You can choose from available templates and customize your resume information.",
    },
];

/* ---------------- REUSABLE SECTION TITLE ---------------- */

const SectionTitle = ({ tag, title, description }) => (
    <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto mb-16 max-w-2xl text-center"
    >
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
            <Sparkles size={14} />
            {tag}
        </span>

        <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">
            {title}
        </h2>

        <p className="mt-5 text-base leading-8 text-slate-400">
            {description}
        </p>
    </motion.div>
);

/* ---------------- GLOW BACKGROUND ---------------- */

const GlowBackground = () => (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
            animate={{
                x: [0, 50, -20, 0],
                y: [0, -40, 30, 0],
                scale: [1, 1.2, 0.9, 1],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-blue-600/15 blur-[120px]"
        />

        <motion.div
            animate={{
                x: [0, -40, 30, 0],
                y: [0, 35, -30, 0],
                scale: [1, 0.85, 1.15, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-40 -left-40 h-[550px] w-[550px] rounded-full bg-violet-600/15 blur-[120px]"
        />

        <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
                backgroundImage:
                    "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
                backgroundSize: "60px 60px",
            }}
        />
    </div>
);

/* ---------------- MAIN COMPONENT ---------------- */

const LandingPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const { user } = useContext(UserContext);

    const [openAuthModal, setOpenAuthModal] = useState(false);
    const [currentPage, setCurrentPage] = useState("login");
    const [mobileMenu, setMobileMenu] = useState(false);
    const [activeFaq, setActiveFaq] = useState(0);
    const [cursor, setCursor] = useState({ x: 0, y: 0 });

    const { scrollYProgress } = useScroll();

    const progress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    useEffect(() => {
        const handleMouseMove = (event) => {
            setCursor({
                x: event.clientX,
                y: event.clientY,
            });
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    useEffect(() => {
        setMobileMenu(false);
    }, [location.pathname]);

    const openLogin = () => {
        setCurrentPage("login");
        setOpenAuthModal(true);
        setMobileMenu(false);
    };

    const openSignup = () => {
        setCurrentPage("signup");
        setOpenAuthModal(true);
        setMobileMenu(false);
    };

    const closeModal = () => setOpenAuthModal(false);

    const handleGetStarted = () => {
        if (user) {
            navigate("/dashboard");
        } else {
            openSignup();
        }
    };

    const handleTemplatePreview = (file) => {
        window.open(file, "_blank", "noopener,noreferrer");
    };

    const navLinks = [
        { name: "Features", href: "#features" },
        { name: "How It Works", href: "#how-it-works" },
        { name: "Templates", href: "#templates" },
        { name: "FAQ", href: "#faq" },
    ];

    return (
        <div className="min-h-screen overflow-hidden bg-[#0B1020] font-sans text-white selection:bg-cyan-400/30 selection:text-white">

            {/* SCROLL PROGRESS */}

            <motion.div
                style={{ scaleX: progress }}
                className="fixed left-0 top-0 z-[100] h-1 w-full origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
            />

            {/* CUSTOM CURSOR */}

            <motion.div
                className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-9 w-9 rounded-full border border-cyan-400/60 md:block"
                animate={{
                    x: cursor.x - 18,
                    y: cursor.y - 18,
                }}
                transition={{
                    type: "spring",
                    stiffness: 450,
                    damping: 30,
                    mass: 0.5,
                }}
            />

            {/* NAVBAR */}

            <header className="fixed left-0 top-0 z-50 w-full border-b border-white/[0.07] bg-[#0B1020]/80 backdrop-blur-2xl">
                <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">

                    <motion.div
                        whileHover={{ scale: 1.04 }}
                        className="flex cursor-pointer items-center gap-3"
                        onClick={() => navigate("/")}
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg shadow-cyan-500/20">
                            <FileText size={23} />
                        </div>

                        <span className="text-2xl font-black tracking-tight">
                            Resume<span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">Craft.</span>
                        </span>
                    </motion.div>

                    <nav className="hidden items-center gap-9 md:flex">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="relative text-sm font-semibold text-slate-400 transition hover:text-cyan-300"
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-3 md:flex">
                        {user ? (
                            <ProfileInfoCard />
                        ) : (
                            <>
                                <button
                                    onClick={openLogin}
                                    className="rounded-xl px-5 py-3 text-sm font-bold text-slate-300 transition hover:bg-white/5 hover:text-white"
                                >
                                    Login
                                </button>

                                <motion.button
                                    whileHover={{ y: -3, scale: 1.03 }}
                                    whileTap={{ scale: 0.96 }}
                                    onClick={openSignup}
                                    className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20"
                                >
                                    Get Started
                                    <ArrowUpRight size={17} className="transition group-hover:rotate-45" />
                                </motion.button>
                            </>
                        )}
                    </div>

                    <button
                        onClick={() => setMobileMenu(!mobileMenu)}
                        className="rounded-xl border border-white/10 bg-white/5 p-2 text-white md:hidden"
                        aria-label="Toggle navigation"
                    >
                        {mobileMenu ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                <AnimatePresence>
                    {mobileMenu && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden border-t border-white/10 bg-[#0B1020] md:hidden"
                        >
                            <div className="flex flex-col gap-5 px-6 py-6">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setMobileMenu(false)}
                                        className="font-semibold text-slate-300 transition hover:text-cyan-300"
                                    >
                                        {link.name}
                                    </a>
                                ))}

                                {!user && (
                                    <>
                                        <button onClick={openLogin} className="rounded-xl border border-white/10 py-3 font-bold text-white">
                                            Login
                                        </button>

                                        <button onClick={openSignup} className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 font-bold text-white">
                                            Get Started
                                        </button>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* HERO SECTION */}

            <section className="relative flex min-h-screen items-center overflow-hidden bg-[#0B1020] pb-24 pt-32">
                <GlowBackground />

                <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={stagger}
                    >
                        <motion.div
                            variants={fadeUp}
                            className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-4 py-2 text-xs font-bold tracking-wider text-cyan-300"
                        >
                            <Sparkles size={15} />
                            BUILD YOUR FUTURE WITH CONFIDENCE
                        </motion.div>

                        <motion.h1
                            variants={fadeUp}
                            className="max-w-2xl text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl"
                        >
                            Your Career.
                            <br />
                            Your Story.
                            <br />
                            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                                Your Resume.
                            </span>
                        </motion.h1>

                        <motion.p
                            variants={fadeUp}
                            className="mt-7 max-w-xl text-lg leading-8 text-slate-400"
                        >
                            Create a professional resume that makes you stand out.
                            Choose beautiful templates, showcase your skills and take
                            the next step in your career.
                        </motion.p>

                        <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
                            <motion.button
                                whileHover={{ scale: 1.05, y: -4 }}
                                whileTap={{ scale: 0.96 }}
                                onClick={handleGetStarted}
                                className="group flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 font-bold text-white shadow-xl shadow-blue-500/20 transition hover:shadow-cyan-500/30"
                            >
                                Create My Resume
                                <ArrowRight size={19} className="transition group-hover:translate-x-1" />
                            </motion.button>

                            <motion.a
                                whileHover={{ scale: 1.04, y: -3 }}
                                href="#templates"
                                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 font-bold text-slate-200 backdrop-blur-xl transition hover:border-cyan-400/40 hover:text-cyan-300"
                            >
                                Explore Templates
                                <Eye size={18} />
                            </motion.a>
                        </motion.div>

                        <motion.div
                            variants={fadeUp}
                            className="mt-11 flex flex-wrap items-center gap-6"
                        >
                            <div className="flex -space-x-3">
                                {["M", "A", "R", "S"].map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0B1020] bg-gradient-to-br from-blue-500 to-cyan-400 text-sm font-black text-white"
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>

                            <div>
                                <div className="flex gap-1 text-amber-400">
                                    {[1, 2, 3, 4, 5].map((item) => (
                                        <Star key={item} size={14} fill="currentColor" />
                                    ))}
                                </div>
                                <p className="mt-1 text-xs font-medium text-slate-500">
                                    Build a resume you're proud of
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* HERO IMAGE */}

                    <motion.div
                        variants={scaleIn}
                        initial="hidden"
                        animate="visible"
                        className="relative"
                    >
                        <motion.div
                            animate={{ y: [0, -16, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative z-10"
                        >
                            <div className="absolute inset-10 rounded-full bg-blue-500/20 blur-[100px]" />

                            <img
                                src={HERO_IMG}
                                alt="Resume builder preview"
                                className="relative mx-auto w-full max-w-xl drop-shadow-[0_25px_60px_rgba(37,99,235,0.2)]"
                            />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute -left-2 top-20 z-20 rounded-2xl border border-white/10 bg-[#111B31]/90 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl sm:-left-10"
                        >
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-emerald-400/10 p-3 text-emerald-400">
                                    <Check size={21} />
                                </div>
                                <div>
                                    <p className="text-sm font-black text-white">Resume Ready!</p>
                                    <p className="text-xs text-slate-400">Looking professional</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 12, 0], rotate: [0, -2, 0] }}
                            transition={{ duration: 4.5, repeat: Infinity }}
                            className="absolute -bottom-5 right-0 z-20 rounded-2xl border border-white/10 bg-[#111B31]/90 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl sm:-right-8"
                        >
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
                                    <Sparkles size={21} />
                                </div>
                                <div>
                                    <p className="text-sm font-black text-white">Smart Design</p>
                                    <p className="text-xs text-slate-400">Made for your career</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* FEATURES */}

            <section id="features" className="relative scroll-mt-24 bg-[#0E1629] px-5 py-28 sm:px-8">
                <GlowBackground />

                <div className="relative z-10 mx-auto max-w-7xl">
                    <SectionTitle
                        tag="Powerful Features"
                        title="Everything You Need to Stand Out"
                        description="Build, customize and manage your resume with simple and powerful tools."
                    />

                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <motion.div
                                    key={feature.title}
                                    variants={fadeUp}
                                    whileHover={{ y: -10, scale: 1.02 }}
                                    className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#111B31]/80 p-8 shadow-xl shadow-black/10 backdrop-blur-xl transition-all duration-500 hover:border-cyan-400/30 hover:shadow-cyan-500/[0.07]"
                                >
                                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-500/0 blur-3xl transition-all duration-500 group-hover:bg-cyan-500/15" />

                                    <div className={`relative mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} text-white shadow-lg transition duration-300 group-hover:rotate-6 group-hover:scale-110`}>
                                        <Icon size={26} />
                                    </div>

                                    <h3 className="relative text-xl font-black text-white">
                                        {feature.title}
                                    </h3>

                                    <p className="relative mt-3 leading-7 text-slate-400">
                                        {feature.description}
                                    </p>

                                    <div className="relative mt-6 flex items-center gap-2 text-sm font-bold text-cyan-300 opacity-0 transition group-hover:opacity-100">
                                        Explore feature <ArrowRight size={16} />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* HOW IT WORKS */}

            <section id="how-it-works" className="scroll-mt-24 bg-[#0B1020] px-5 py-28 sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <SectionTitle
                        tag="Simple Process"
                        title="Create Your Resume in 3 Steps"
                        description="No complicated process. Just follow these simple steps and get started."
                    />

                    <div className="grid gap-8 md:grid-cols-3">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 45 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                whileHover={{ y: -9 }}
                                className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-[#111B31]/70 p-9 shadow-xl backdrop-blur-xl transition hover:border-cyan-400/30"
                            >
                                <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-500/0 blur-3xl transition group-hover:bg-blue-500/10" />

                                <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-5xl font-black text-transparent">
                                    {step.number}
                                </span>

                                <h3 className="relative mt-7 text-2xl font-black text-white">
                                    {step.title}
                                </h3>

                                <p className="relative mt-4 leading-7 text-slate-400">
                                    {step.description}
                                </p>

                                <div className="absolute right-8 top-8 flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition group-hover:rotate-45">
                                    <ArrowUpRight size={21} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TEMPLATES */}

            <section id="templates" className="scroll-mt-24 bg-[#0E1629] px-5 py-28 sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <SectionTitle
                        tag="Resume Templates"
                        title="Find Your Perfect Resume Style"
                        description="Explore professional resume designs and choose the right look for your next opportunity."
                    />

                    <div className="grid gap-8 md:grid-cols-3">
                        {templates.map((template, index) => (
                            <motion.div
                                key={template.name}
                                initial={{ opacity: 0, y: 45 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                whileHover={{ y: -10 }}
                                className="group overflow-hidden rounded-3xl border border-white/[0.07] bg-[#111B31] shadow-xl shadow-black/20 transition hover:border-cyan-400/30 hover:shadow-cyan-500/[0.08]"
                            >
                                <div className={`relative flex h-72 items-center justify-center overflow-hidden bg-gradient-to-br ${template.color} p-8`}>
                                    <motion.div
                                        whileHover={{ scale: 1.07, rotate: 1 }}
                                        className="h-full w-48 rounded-sm bg-white p-5 shadow-2xl"
                                    >
                                        <div className="h-7 w-7 rounded-full bg-slate-200" />
                                        <div className="mt-3 h-2 w-28 rounded bg-slate-800" />
                                        <div className="mt-2 h-1.5 w-20 rounded bg-slate-300" />

                                        <div className="mt-6 h-1.5 w-full rounded bg-blue-200" />
                                        <div className="mt-2 h-1.5 w-full rounded bg-slate-200" />
                                        <div className="mt-2 h-1.5 w-4/5 rounded bg-slate-200" />

                                        <div className="mt-5 h-1.5 w-16 rounded bg-cyan-200" />
                                        <div className="mt-2 h-1.5 w-full rounded bg-slate-200" />
                                        <div className="mt-2 h-1.5 w-4/5 rounded bg-slate-200" />

                                        <div className="mt-5 h-1.5 w-20 rounded bg-violet-200" />
                                        <div className="mt-2 h-1.5 w-full rounded bg-slate-200" />
                                    </motion.div>

                                    <span className="absolute right-5 top-5 rounded-full border border-white/20 bg-black/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                                        {template.category}
                                    </span>
                                </div>

                                <div className="p-7">
                                    <h3 className="text-xl font-black text-white">
                                        {template.name}
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-slate-400">
                                        {template.description}
                                    </p>

                                    <div className="mt-6 flex gap-3">
                                        <button
                                            onClick={() => handleTemplatePreview(template.file)}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm font-bold text-slate-200 transition hover:border-cyan-400/40 hover:bg-cyan-400/5 hover:text-cyan-300"
                                        >
                                            <Eye size={17} />
                                            Preview
                                        </button>

                                        <a
                                            href={template.file}
                                            download
                                            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 text-sm font-bold text-white transition hover:shadow-lg hover:shadow-blue-500/20"
                                        >
                                            <Download size={17} />
                                            Download
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <p className="mt-8 text-center text-sm text-slate-500">
                        Add your sample PDF files inside the public/samples folder.
                    </p>
                </div>
            </section>

            {/* CTA */}

            <section className="bg-[#0B1020] px-5 py-24 sm:px-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-[#101E3D] via-[#142B52] to-[#123B4D] px-7 py-20 text-center text-white shadow-2xl shadow-blue-900/20 sm:px-16"
                >
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                        className="pointer-events-none absolute -right-24 -top-36 h-96 w-96 rounded-full border border-cyan-300/10"
                    />

                    <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-blue-500/20 blur-[100px]" />

                    <div className="relative z-10">
                        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-bold text-cyan-200 backdrop-blur">
                            <Sparkles size={14} />
                            YOUR NEXT OPPORTUNITY STARTS HERE
                        </span>

                        <h2 className="mx-auto mt-7 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
                            Ready to Build a Resume That Gets Noticed?
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl leading-7 text-slate-300">
                            Take the next step in your career. Create your professional
                            resume and showcase your potential.
                        </p>

                        <motion.button
                            whileHover={{ scale: 1.06, y: -4 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={handleGetStarted}
                            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-black text-[#0B1020] shadow-xl transition hover:bg-cyan-100"
                        >
                            Create Your Resume
                            <ArrowRight size={19} />
                        </motion.button>
                    </div>
                </motion.div>
            </section>

            {/* FAQ */}

            <section id="faq" className="scroll-mt-24 bg-[#0E1629] px-5 py-28 sm:px-8">
                <div className="mx-auto max-w-3xl">
                    <SectionTitle
                        tag="FAQ"
                        title="Frequently Asked Questions"
                        description="Everything you need to know about creating your resume."
                    />

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <motion.div
                                key={faq.question}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111B31] transition hover:border-cyan-400/20"
                            >
                                <button
                                    onClick={() =>
                                        setActiveFaq(activeFaq === index ? -1 : index)
                                    }
                                    className="flex w-full items-center justify-between gap-4 p-6 text-left"
                                >
                                    <span className="font-bold text-white">
                                        {faq.question}
                                    </span>

                                    <motion.span
                                        animate={{ rotate: activeFaq === index ? 180 : 0 }}
                                        className="text-cyan-300"
                                    >
                                        <ChevronDown size={21} />
                                    </motion.span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {activeFaq === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="px-6 pb-6 leading-7 text-slate-400">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FOOTER */}

            <footer className="border-t border-white/[0.07] bg-[#080D19] px-5 pb-8 pt-16 text-white sm:px-8">
                <div className="mx-auto grid max-w-7xl gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">

                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 p-3 text-white shadow-lg shadow-cyan-500/20">
                                <FileText size={23} />
                            </div>

                            <span className="text-2xl font-black">
                                Resume<span className="text-cyan-300">Craft.</span>
                            </span>
                        </div>

                        <p className="mt-6 max-w-sm leading-7 text-slate-400">
                            Build your professional identity with beautiful resumes.
                            Present your skills, experience and achievements with confidence.
                        </p>

                        <div className="mt-6 flex gap-3">
                            {[
                                { Icon: Github, url: "https://github.com/" },
                                { Icon: Linkedin, url: "https://linkedin.com/" },
                                { Icon: Mail, url: "mailto:hello@example.com" },
                            ].map(({ Icon, url }, index) => (
                                <motion.a
                                    key={index}
                                    href={url}
                                    target={url.startsWith("http") ? "_blank" : undefined}
                                    rel={url.startsWith("http") ? "noreferrer" : undefined}
                                    whileHover={{ y: -5, scale: 1.1 }}
                                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-300"
                                >
                                    <Icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-6 font-black text-white">Quick Links</h3>
                        <div className="space-y-4 text-sm text-slate-400">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="block transition hover:translate-x-1 hover:text-cyan-300"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-6 font-black text-white">Get Started</h3>
                        <div className="space-y-4 text-sm text-slate-400">
                            <button onClick={handleGetStarted} className="block transition hover:text-cyan-300">
                                Create Resume
                            </button>

                            <button onClick={openLogin} className="block transition hover:text-cyan-300">
                                Login
                            </button>

                            <button onClick={openSignup} className="block transition hover:text-cyan-300">
                                Sign Up
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 pt-8 text-sm text-slate-500 sm:flex-row">
                    <p>© {new Date().getFullYear()} ResumeCraft. All rights reserved.</p>
                    <p>Designed with care for your career.</p>
                </div>
            </footer>

            {/* AUTH MODAL */}

            <AnimatePresence>
                {openAuthModal && (
                    <Modal
                        isOpen={openAuthModal}
                        onClose={closeModal}
                        title={currentPage === "login" ? "Welcome Back" : "Create Account"}
                    >
                        <div className="relative">
                            {currentPage === "login" ? (
                                <Login
                                    setCurrentPage={setCurrentPage}
                                    onClose={closeModal}
                                />
                            ) : (
                                <SignUp
                                    setCurrentPage={setCurrentPage}
                                    onClose={closeModal}
                                />
                            )}
                        </div>
                    </Modal>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LandingPage;
