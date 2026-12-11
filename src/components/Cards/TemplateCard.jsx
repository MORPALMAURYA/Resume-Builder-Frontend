
import React from "react";
import { Lock, Check, Crown } from "lucide-react";

const TemplateCard = ({
                          thumbnailImg,
                          isSelected,
                          onSelect,
                          isLocked = false,
                          onLockedClick,
                      }) => {
    const handleClick = () => {
        if (isLocked) {
            onLockedClick && onLockedClick();
        } else {
            onSelect();
        }
    };

    return (
        <div
            onClick={handleClick}
            className={`group relative h-auto md:h-[300px] overflow-hidden rounded-2xl border bg-[#111827] cursor-pointer transition-all duration-300
                ${
                isSelected
                    ? "border-blue-500 ring-2 ring-blue-500/30 shadow-lg shadow-blue-500/10"
                    : "border-white/10 hover:border-blue-400/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10"
            }
                ${isLocked ? "hover:border-amber-400/40" : ""}
            `}
        >
            {/* Selected Badge */}
            {isSelected && (
                <div className="absolute left-3 top-3 z-20 flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
                    <Check size={13} />
                    Selected
                </div>
            )}

            {/* Template Preview */}
            <div className="relative h-full min-h-[220px] overflow-hidden bg-gray-100">
                {thumbnailImg ? (
                    <img
                        src={thumbnailImg}
                        alt="Resume template preview"
                        className={`h-full w-full object-cover object-top transition-all duration-500 group-hover:scale-[1.04]
                            ${isLocked ? "blur-[3px] brightness-75" : ""}
                        `}
                    />
                ) : (
                    <div className="flex h-full min-h-[220px] items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                        <div className="text-center">
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-gray-400 shadow-sm">
                                <Lock size={24} />
                            </div>
                            <p className="mt-3 text-xs font-medium text-gray-500">
                                Preview unavailable
                            </p>
                        </div>
                    </div>
                )}

                {/* Bottom Gradient */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Locked Overlay */}
                {isLocked && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <div className="flex flex-col items-center">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-white/95 text-gray-700 shadow-2xl transition-transform duration-300 group-hover:scale-110">
                                <Lock size={23} />
                            </div>

                            <span className="mt-3 flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-gray-950/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                                <Crown size={13} />
                                Premium Template
                            </span>
                        </div>
                    </div>
                )}

                {/* Hover Action */}
                {!isLocked && !isSelected && (
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <span className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-lg">
                            Select Template
                        </span>
                    </div>
                )}
            </div>

            {/* Selected Bottom Indicator */}
            {isSelected && (
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-500 to-violet-500" />
            )}
        </div>
    );
};

export default TemplateCard;
