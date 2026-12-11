
import React, { useEffect, useState } from "react";
import { getLightColorFromImage } from "../../utils/helper";
import {
    FileText,
    Clock3,
    ArrowUpRight,
    MoreVertical,
} from "lucide-react";

const ResumeSummaryCard = ({ imgUrl, title, lastUpdated, onSelect }) => {
    const [bgColor, setBgColor] = useState("#f8fafc");

    useEffect(() => {
        let isMounted = true;

        if (imgUrl) {
            getLightColorFromImage(imgUrl)
                .then((color) => {
                    if (isMounted) setBgColor(color);
                })
                .catch(() => {
                    if (isMounted) setBgColor("#f8fafc");
                });
        } else {
            setBgColor("#f8fafc");
        }

        return () => {
            isMounted = false;
        };
    }, [imgUrl]);

    return (
        <div
            onClick={onSelect}
            style={{ backgroundColor: bgColor }}
            className="group relative flex h-[330px] cursor-pointer flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/10"
        >
            {/* Preview Section */}
            <div className="relative flex-1 overflow-hidden p-3">

                <div className="relative h-full w-full overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/[0.04]">

                    {imgUrl ? (
                        <img
                            src={imgUrl}
                            alt={`${title} resume preview`}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                    ) : (
                        <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                                <FileText className="h-8 w-8 text-blue-500" />
                            </div>

                            <span className="text-sm font-medium text-gray-400">
                                No Preview Available
                            </span>
                        </div>
                    )}

                    {/* Preview Gradient */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    {/* Hover Action */}
                    <div className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-xl border border-white/60 bg-white/90 text-gray-700 opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight className="h-5 w-5" />
                    </div>

                    {/* Preview Label */}
                    <div className="absolute left-4 top-4 rounded-lg border border-white/60 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-600 opacity-0 shadow-sm backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                        Resume Preview
                    </div>
                </div>
            </div>

            {/* Card Footer */}
            <div className="flex items-center justify-between border-t border-gray-100/80 bg-white px-4 py-4">

                <div className="min-w-0 flex-1">
                    <h5 className="truncate text-sm font-semibold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">
                        {title}
                    </h5>

                    <div className="mt-2 flex items-center gap-1.5">
                        <Clock3 className="h-3.5 w-3.5 shrink-0 text-gray-400" />

                        <p className="truncate text-xs font-medium text-gray-500">
                            Updated {lastUpdated}
                        </p>
                    </div>
                </div>

                {/* Action Indicator */}
                <div className="ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-100 bg-gray-50 text-gray-500 transition-all duration-300 group-hover:border-blue-100 group-hover:bg-blue-50 group-hover:text-blue-600">
                    <MoreVertical className="h-5 w-5" />
                </div>
            </div>

            {/* Bottom Hover Indicator */}
            <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-blue-500 to-violet-500 transition-transform duration-300 group-hover:scale-x-100" />
        </div>
    );
};

export default ResumeSummaryCard;
