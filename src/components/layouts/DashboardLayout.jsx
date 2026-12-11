
import React, { useContext } from "react";
import { motion } from "framer-motion";
import { UserContext } from "../../context/userContext";
import Navbar from "./Navbar";

const DashboardLayout = ({ activeMenu, children }) => {
    const { user } = useContext(UserContext);

    return (
        <div className="relative min-h-screen overflow-hidden bg-[#F8FAFC]">

            {/* ANIMATED BACKGROUND */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">

                <motion.div
                    animate={{
                        x: [0, 35, 0],
                        y: [0, 25, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-blue-200/30 blur-[100px]"
                />

                <motion.div
                    animate={{
                        x: [0, -30, 0],
                        y: [0, 35, 0],
                        scale: [1, 1.15, 1],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute -left-40 top-[45%] h-[450px] w-[450px] rounded-full bg-purple-200/25 blur-[100px]"
                />

                <motion.div
                    animate={{
                        y: [0, -25, 0],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute -bottom-40 right-[20%] h-[350px] w-[350px] rounded-full bg-cyan-200/25 blur-[100px]"
                />

            </div>

            {/* NAVBAR */}
            <div className="relative z-50">
                <Navbar activeMenu={activeMenu} />
            </div>

            {/* DASHBOARD CONTENT */}
            {user && (
                <main className="relative z-10 min-h-[calc(100vh-90px)]">

                    <div className="mx-auto w-full max-w-[1500px] px-3 py-5 sm:px-6 sm:py-7 lg:px-10 lg:py-9">

                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 25,
                                scale: 0.99,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                            }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="relative overflow-hidden rounded-2xl border border-white/80 bg-white/75 shadow-[0_8px_40px_rgba(15,23,42,0.045)] backdrop-blur-xl sm:rounded-3xl"
                        >

                            {/* TOP ACCENT */}
                            <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400" />

                            {/* CONTENT */}
                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.5,
                                    delay: 0.15,
                                }}
                                className="relative z-10 p-4 sm:p-6 lg:p-8"
                            >
                                {children}
                            </motion.div>

                        </motion.div>

                        {/* FOOTER */}
                        <motion.footer
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            className="mt-7 flex flex-col items-center justify-between gap-2 px-2 text-center text-xs text-slate-400 sm:flex-row sm:text-left"
                        >
                            <p>
                                © {new Date().getFullYear()} ResumeCraft. All rights reserved.
                            </p>

                            <p className="font-medium">
                                Create · Design · Achieve
                            </p>
                        </motion.footer>

                    </div>
                </main>
            )}

        </div>
    );
};

export default DashboardLayout;
