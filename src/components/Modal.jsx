
import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const Modal = ({
                   children,
                   isOpen,
                   onClose,
                   title,
                   hideHeader = false,

                   showActionBtn = false,
                   actionBtnIcon = null,
                   actionBtnText,
                   onActionClick,

                   showSecondaryActionBtn = false,
                   secondaryActionBtnIcon = null,
                   secondaryActionBtnText,
                   onSecondaryActionClick,
               }) => {
    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (event) => {
            if (event.key === "Escape") onClose?.();
        };

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) onClose?.();
                    }}
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 px-4 py-6 backdrop-blur-md"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92, y: 35 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 25 }}
                        transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 28,
                        }}
                        className="relative flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-white/20 bg-white shadow-2xl"
                    >
                        {/* HEADER */}
                        {!hideHeader && (
                            <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-6 py-5">
                                <div>
                                    <h3 className="text-xl font-black tracking-tight text-slate-900">
                                        {title}
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Continue your journey with ResumeCraft
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    {showSecondaryActionBtn && (
                                        <button
                                            type="button"
                                            onClick={onSecondaryActionClick}
                                            className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50"
                                        >
                                            {secondaryActionBtnIcon}
                                            {secondaryActionBtnText}
                                        </button>
                                    )}

                                    {showActionBtn && (
                                        <button
                                            type="button"
                                            onClick={onActionClick}
                                            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
                                        >
                                            {actionBtnIcon}
                                            {actionBtnText}
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* CLOSE BUTTON */}
                        <motion.button
                            whileHover={{ rotate: 90, scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            type="button"
                            aria-label="Close modal"
                            onClick={onClose}
                            className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-red-50 hover:text-red-500"
                        >
                            <X size={19} />
                        </motion.button>

                        {/* BODY */}
                        <div className="custom-scrollbar flex-1 overflow-y-auto">
                            {children}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Modal;
