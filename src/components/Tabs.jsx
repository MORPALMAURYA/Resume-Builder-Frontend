
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const Tabs = ({ tabs = [], activeTab, setActiveTab }) => {
    return (
        <div className="my-3 w-full">
            <div className="flex w-full items-center gap-1 overflow-x-auto rounded-2xl border border-slate-100 bg-slate-50/80 p-1.5 custom-scrollbar">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab.label;
                    const Icon = tab.icon;

                    return (
                        <motion.button
                            key={tab.label}
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setActiveTab(tab.label)}
                            className={`relative flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors duration-300 ${
                                isActive
                                    ? "text-white"
                                    : "text-slate-500 hover:bg-white hover:text-indigo-600"
                            }`}
                        >
                            {/* ACTIVE BACKGROUND */}
                            {isActive && (
                                <motion.div
                                    layoutId="activeTabBackground"
                                    transition={{
                                        type: "spring",
                                        stiffness: 380,
                                        damping: 32,
                                    }}
                                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 shadow-md shadow-indigo-200"
                                />
                            )}

                            {/* TAB ICON */}
                            {Icon && (
                                <span className="relative z-10">
                  <Icon size={17} />
                </span>
                            )}

                            {/* TAB LABEL */}
                            <span className="relative z-10 whitespace-nowrap">
                {tab.label}
              </span>

                            {/* OPTIONAL BADGE */}
                            {tab.badge && (
                                <span
                                    className={`relative z-10 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                        isActive
                                            ? "bg-white/20 text-white"
                                            : "bg-indigo-100 text-indigo-600"
                                    }`}
                                >
                  {tab.badge}
                </span>
                            )}
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
};

export default Tabs;
