
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import ProfileInfoCard from "../Cards/ProfileInfoCard";

import {
    FileText,
    Sparkles,
    LayoutDashboard,
    WandSparkles,
    Menu,
    X,
    ChevronRight,
    Home,
    FilePlus2,
} from "lucide-react";

const Navbar = () => {
    const location = useLocation();

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isDashboard = location.pathname === "/dashboard";

    const navLinks = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard,
        },
        {
            name: "Create Resume",
            path: "/resume",
            icon: FilePlus2,
        },
    ];

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    return (
        <>
            <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 lg:px-8">
                <motion.nav
                    initial={{ opacity: 0, y: -25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative mx-auto max-w-[1500px] overflow-hidden rounded-2xl border border-white/70 bg-white/90 shadow-[0_8px_40px_rgba(15,23,42,0.07)] backdrop-blur-2xl"
                >
                    {/* TOP GRADIENT LINE */}
                    <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400" />

                    <div className="flex h-[76px] items-center justify-between px-4 sm:px-6 lg:px-8">

                        {/* BRAND */}
                        <Link
                            to="/dashboard"
                            onClick={closeMobileMenu}
                            className="group flex shrink-0 items-center gap-3"
                        >
                            <motion.div
                                whileHover={{ rotate: -6, scale: 1.08 }}
                                whileTap={{ scale: 0.94 }}
                                className="relative"
                            >
                                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 opacity-30 blur-md transition duration-500 group-hover:opacity-70" />

                                <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 shadow-lg shadow-indigo-500/25">
                                    <FileText className="h-[22px] w-[22px] text-white" />

                                    <div className="absolute -bottom-3 -right-3 h-8 w-8 rounded-full bg-white/20 blur-md" />
                                </div>
                            </motion.div>

                            <div className="flex flex-col">
                                <h1 className="text-[20px] font-black leading-none tracking-tight text-slate-900">
                                    Resume
                                    <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                    Craft
                  </span>
                                </h1>

                                <span className="mt-1.5 text-[9px] font-bold uppercase tracking-[2.7px] text-slate-400">
                  Create · Design · Achieve
                </span>
                            </div>
                        </Link>

                        {/* DESKTOP NAVIGATION */}
                        <div className="hidden items-center gap-1 rounded-2xl border border-slate-100 bg-slate-50/80 p-1.5 md:flex">
                            {navLinks.map((link) => {
                                const Icon = link.icon;
                                const active = location.pathname === link.path;

                                return (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        className={`relative flex items-center gap-2 rounded-xl px-5 py-2.5 text-[13px] font-bold transition-all duration-300 ${
                                            active
                                                ? "text-blue-700"
                                                : "text-slate-500 hover:bg-white hover:text-slate-900"
                                        }`}
                                    >
                                        {active && (
                                            <motion.div
                                                layoutId="navbarActive"
                                                className="absolute inset-0 rounded-xl bg-white shadow-[0_2px_10px_rgba(15,23,42,0.08)]"
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 350,
                                                    damping: 30,
                                                }}
                                            />
                                        )}

                                        <Icon
                                            size={17}
                                            className={`relative z-10 ${
                                                active ? "text-blue-600" : ""
                                            }`}
                                        />

                                        <span className="relative z-10">{link.name}</span>
                                    </Link>
                                );
                            })}
                        </div>

                        {/* RIGHT ACTIONS */}
                        <div className="flex items-center gap-3 sm:gap-5">

                            {/* AI FEATURE */}
                            <motion.div
                                whileHover={{ y: -2 }}
                                className="group relative hidden sm:block"
                            >
                                <div className="absolute -inset-[1px] rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 opacity-50 blur-[3px] transition duration-300 group-hover:opacity-100" />

                                <div className="relative flex items-center gap-2.5 rounded-full border border-white/80 bg-white px-4 py-2.5">
                                    <div className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 shadow-md shadow-indigo-500/20">
                                        <WandSparkles size={14} className="text-white" />
                                    </div>

                                    <div className="flex flex-col">
                    <span className="text-[11px] font-extrabold leading-tight text-slate-800">
                      AI Powered
                    </span>

                                        <span className="text-[9px] font-medium text-slate-400">
                      Smart Resume Builder
                    </span>
                                    </div>

                                    <Sparkles
                                        size={14}
                                        className="ml-1 text-violet-500 transition-transform duration-300 group-hover:rotate-45"
                                    />
                                </div>
                            </motion.div>

                            {/* SEPARATOR */}
                            <div className="hidden h-10 w-px bg-gradient-to-b from-transparent via-slate-200 to-transparent sm:block" />

                            {/* PROFILE */}
                            <div className="hidden rounded-xl border border-transparent p-1 transition-all duration-300 hover:border-slate-200 hover:bg-slate-50 sm:block">
                                <ProfileInfoCard />
                            </div>

                            {/* MOBILE MENU BUTTON */}
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 md:hidden"
                                aria-label="Toggle menu"
                            >
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={mobileMenuOpen ? "close" : "menu"}
                                        initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                        exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
                                    </motion.div>
                                </AnimatePresence>
                            </button>
                        </div>
                    </div>

                    {/* MOBILE MENU */}
                    <AnimatePresence>
                        {mobileMenuOpen && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
                            >
                                <div className="space-y-2 px-4 py-5">

                                    {navLinks.map((link, index) => {
                                        const Icon = link.icon;
                                        const active = location.pathname === link.path;

                                        return (
                                            <motion.div
                                                key={link.name}
                                                initial={{ opacity: 0, x: -15 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.08 }}
                                            >
                                                <Link
                                                    to={link.path}
                                                    onClick={closeMobileMenu}
                                                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 transition ${
                                                        active
                                                            ? "bg-indigo-50 text-indigo-700"
                                                            : "text-slate-600 hover:bg-slate-50"
                                                    }`}
                                                >
                          <span className="flex items-center gap-3 text-sm font-bold">
                            <Icon size={19} />
                              {link.name}
                          </span>

                                                    <ChevronRight size={17} />
                                                </Link>
                                            </motion.div>
                                        );
                                    })}

                                    {/* MOBILE PROFILE */}
                                    <div className="mt-4 border-t border-slate-100 pt-4">
                                        <ProfileInfoCard />
                                    </div>

                                    {/* MOBILE AI LABEL */}
                                    <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-indigo-50 to-purple-50 p-4">
                                        <div className="rounded-xl bg-indigo-600 p-2 text-white">
                                            <WandSparkles size={18} />
                                        </div>

                                        <div>
                                            <p className="text-sm font-bold text-slate-800">
                                                AI Powered
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                Smart Resume Builder
                                            </p>
                                        </div>

                                        <Sparkles className="ml-auto text-indigo-500" size={18} />
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.nav>
            </header>
        </>
    );
};

export default Navbar;
