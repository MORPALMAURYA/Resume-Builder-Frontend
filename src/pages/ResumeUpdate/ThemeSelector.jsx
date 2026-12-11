
import React, { useContext, useEffect, useRef, useState } from "react";
import {
    DUMMY_RESUME_DATA,
    resumeTemplates,
    themeColorPalette,
} from "../../utils/data";
import {
    CircleCheckBig,
    Crown,
    Lock,
    Palette,
    Sparkles,
    LayoutTemplate,
    Check,
    ArrowUpRight,
    LoaderCircle,
} from "lucide-react";
import Tabs from "../../components/Tabs";
import TemplateCard from "../../components/Cards/TemplateCard";
import RenderResume from "../../components/ResumeTemplates/RenderResume";
import { UserContext } from "../../context/userContext";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import toast from "react-hot-toast";
import paymentService from "../../services/paymentService";

const TAB_DATA = [
    { label: "Templates" },
    { label: "Color Palettes" },
];

const ThemeSelector = ({
                           selectedTheme,
                           setSelectedTheme,
                           resumeData,
                           onClose,
                       }) => {
    const { user, refreshUser } = useContext(UserContext);

    const resumeRef = useRef(null);

    const [baseWidth, setBaseWidth] = useState(800);
    const [tabValue, setTabValue] = useState("Templates");
    const [isUpgrading, setIsUpgrading] = useState(false);

    const [templateRestrictions, setTemplateRestrictions] = useState({
        availableTemplates: [],
        allTemplates: [],
        subscriptionPlan: "basic",
        isPremium: false,
    });

    const [selectedColorPalette, setSelectedColorPalette] = useState({
        colors: selectedTheme?.colorPalette || [],
        index: -1,
    });

    const [selectedTemplate, setSelectedTemplate] = useState({
        theme: selectedTheme?.theme || "",
        index: -1,
    });

    // Sync selected template and palette with existing resume theme
    useEffect(() => {
        const templateIndex = resumeTemplates.findIndex(
            (template) => template.id === selectedTheme?.theme
        );

        setSelectedTemplate({
            theme: selectedTheme?.theme || "",
            index: templateIndex,
        });

        const palettes = themeColorPalette?.themeOne || [];

        const paletteIndex = palettes.findIndex(
            (palette) =>
                JSON.stringify(palette) ===
                JSON.stringify(selectedTheme?.colorPalette || [])
        );

        setSelectedColorPalette({
            colors: selectedTheme?.colorPalette || [],
            index: paletteIndex,
        });
    }, [selectedTheme]);

    // Fetch template restrictions
    useEffect(() => {
        const fetchTemplateRestrictions = async () => {
            try {
                const response = await axiosInstance.get(API_PATHS.AUTH.TEMPLATES);
                setTemplateRestrictions(response.data);
            } catch (error) {
                console.error("Error fetching template restrictions:", error);
                toast.error("Failed to load template restrictions");
            }
        };

        if (user) {
            fetchTemplateRestrictions();
        }
    }, [user]);

    // Update selected theme
    const handleThemeSelection = () => {
        if (!selectedTemplate.theme) {
            toast.error("Please select a resume template first.");
            return;
        }

        if (isTemplateLocked(selectedTemplate.theme)) {
            handleLockedTemplateClick();
            return;
        }

        setSelectedTheme({
            colorPalette: selectedColorPalette.colors,
            theme: selectedTemplate.theme,
        });

        toast.success("Resume theme updated!");
        onClose?.();
    };

    // Locked template message
    const handleLockedTemplateClick = () => {
        toast("Upgrade to Premium to access all templates!", {
            icon: "🔒",
            style: {
                borderRadius: "12px",
                background: "#1e1b4b",
                color: "#fff",
            },
        });
    };

    // Check template access
    const isTemplateLocked = (templateId) => {
        if (templateId === "01") return false;

        return !templateRestrictions.availableTemplates?.includes(templateId);
    };

    // Update preview width
    const updateBaseWidth = () => {
        if (resumeRef.current) {
            setBaseWidth(resumeRef.current.offsetWidth);
        }
    };

    useEffect(() => {
        updateBaseWidth();

        const observer = new ResizeObserver(updateBaseWidth);

        if (resumeRef.current) {
            observer.observe(resumeRef.current);
        }

        window.addEventListener("resize", updateBaseWidth);

        return () => {
            observer.disconnect();
            window.removeEventListener("resize", updateBaseWidth);
        };
    }, []);

    // Upgrade to Premium
    const handleUpgradeToPremium = async () => {
        if (isUpgrading) return;

        setIsUpgrading(true);

        try {
            toast.loading("Creating your order...", { id: "payment" });

            const orderData = await paymentService.createOrder("premium");

            toast.loading("Opening secure payment gateway...", {
                id: "payment",
            });

            await paymentService.initiatePayment(orderData, user);

            toast.loading("Updating your subscription...", {
                id: "payment",
            });

            await refreshUser();

            const response = await axiosInstance.get(API_PATHS.AUTH.TEMPLATES);

            setTemplateRestrictions(response.data);

            toast.success("Welcome to Premium!", {
                id: "payment",
            });
        } catch (error) {
            console.error("Payment error:", error);

            toast.error(
                error.message || "Payment failed. Please try again.",
                { id: "payment" }
            );
        } finally {
            setIsUpgrading(false);
        }
    };

    const palettes = themeColorPalette?.themeOne || [];

    return (
        <div className="w-full min-h-full bg-[#f8f9fc] p-4 md:p-6 rounded-2xl">

            {/* Header */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 mb-6">

                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-9 h-9 rounded-xl bg-violet-100 flex items-center justify-center">
                            <Palette size={19} className="text-violet-600" />
                        </div>

                        <span className="text-xs font-bold tracking-[0.18em] uppercase text-violet-600">
              Personalize your resume
            </span>
                    </div>

                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                        Make it look like <span className="text-violet-600">you.</span>
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                        Choose a professional design and create your own style.
                    </p>
                </div>

                {/* Subscription Card */}
                <div className="flex flex-wrap items-center gap-3">

                    {!templateRestrictions.isPremium ? (
                        <div className="flex items-center gap-3 p-2.5 pr-4 bg-white border border-orange-200 rounded-2xl shadow-sm">

                            <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                                <Lock size={19} className="text-orange-600" />
                            </div>

                            <div>
                                <p className="text-sm font-bold text-slate-800">
                                    Basic Plan
                                </p>
                                <p className="text-[11px] text-slate-500">
                                    Limited templates
                                </p>
                            </div>

                            <button
                                onClick={handleUpgradeToPremium}
                                disabled={isUpgrading}
                                className="ml-1 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold shadow-md shadow-violet-200 hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isUpgrading ? (
                                    <LoaderCircle size={15} className="animate-spin" />
                                ) : (
                                    <Crown size={15} />
                                )}

                                {isUpgrading ? "Processing..." : "Upgrade ₹999"}
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-violet-100 to-indigo-100 border border-violet-200">
                            <Crown size={18} className="text-violet-600" />
                            <span className="text-sm font-bold text-violet-800">
                Premium Member
              </span>
                            <Sparkles size={16} className="text-violet-500" />
                        </div>
                    )}

                    <button
                        onClick={handleThemeSelection}
                        className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-violet-700 transition-all shadow-lg shadow-slate-200"
                    >
                        <CircleCheckBig size={17} />
                        Apply Theme
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white border border-slate-200 rounded-2xl p-2 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">

                <div className="flex items-center gap-2">
                    <Tabs
                        tabs={TAB_DATA}
                        activeTab={tabValue}
                        setActiveTab={setTabValue}
                    />
                </div>

                <div className="flex items-center gap-2 px-3">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <p className="text-xs text-slate-500 font-medium">
                        Live preview enabled
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

                {/* Left Panel */}
                <div className="xl:col-span-5">

                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-slate-900">
                                    {tabValue === "Templates"
                                        ? "Choose a template"
                                        : "Choose your colors"}
                                </h3>

                                <p className="text-xs text-slate-500 mt-1">
                                    {tabValue === "Templates"
                                        ? "Select a layout for your resume."
                                        : "Select a color combination."}
                                </p>
                            </div>

                            <div className="w-9 h-9 rounded-xl bg-violet-50 flex items-center justify-center">
                                {tabValue === "Templates" ? (
                                    <LayoutTemplate size={18} className="text-violet-600" />
                                ) : (
                                    <Palette size={18} className="text-violet-600" />
                                )}
                            </div>
                        </div>

                        <div className="p-4 md:p-5 max-h-[65vh] overflow-y-auto custom-scrollbar">

                            {tabValue === "Templates" ? (
                                <div className="grid grid-cols-2 gap-4">

                                    {resumeTemplates.map((template, index) => {
                                        const isLocked = isTemplateLocked(template.id);

                                        const isSelected =
                                            selectedTemplate.index === index && !isLocked;

                                        return (
                                            <div
                                                key={template.id}
                                                className={`relative rounded-xl transition-all duration-300 ${
                                                    isSelected
                                                        ? "ring-2 ring-violet-500 ring-offset-2"
                                                        : "hover:-translate-y-1"
                                                }`}
                                            >
                                                <TemplateCard
                                                    thumbnailImg={template.thumbnailImg}
                                                    isSelected={isSelected}
                                                    isLocked={isLocked}
                                                    onSelect={() => {
                                                        if (isLocked) {
                                                            handleLockedTemplateClick();
                                                            return;
                                                        }

                                                        setSelectedTemplate({
                                                            theme: template.id,
                                                            index,
                                                        });
                                                    }}
                                                    onLockedClick={handleLockedTemplateClick}
                                                />

                                                {isSelected && (
                                                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-violet-600 text-white flex items-center justify-center shadow-md pointer-events-none">
                                                        <Check size={14} />
                                                    </div>
                                                )}

                                                {isLocked && (
                                                    <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 rounded-full bg-slate-900/90 text-white text-[9px] font-bold pointer-events-none">
                                                        <Lock size={10} />
                                                        PREMIUM
                                                    </div>
                                                )}

                                                <p className="text-center text-xs font-semibold text-slate-600 mt-2">
                                                    Template {template.id}
                                                </p>
                                            </div>
                                        );
                                    })}

                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                    {palettes.map((colors, index) => {
                                        const isSelected = selectedColorPalette.index === index;

                                        return (
                                            <button
                                                type="button"
                                                key={`palette_${index}`}
                                                onClick={() =>
                                                    setSelectedColorPalette({ colors, index })
                                                }
                                                className={`group p-3 rounded-2xl border-2 text-left transition-all duration-300 hover:-translate-y-1 ${
                                                    isSelected
                                                        ? "border-violet-500 bg-violet-50 shadow-md shadow-violet-100"
                                                        : "border-slate-100 bg-white hover:border-violet-200 hover:shadow-md"
                                                }`}
                                            >
                                                <div className="flex h-16 rounded-xl overflow-hidden shadow-inner">
                                                    {colors.map((color, colorIndex) => (
                                                        <div
                                                            key={`color_${colorIndex}`}
                                                            className="flex-1 transition-transform duration-300 group-hover:scale-105"
                                                            style={{ backgroundColor: color }}
                                                        />
                                                    ))}
                                                </div>

                                                <div className="flex items-center justify-between mt-3">
                          <span className="text-xs font-bold text-slate-700">
                            Palette {index + 1}
                          </span>

                                                    {isSelected && (
                                                        <span className="w-5 h-5 rounded-full bg-violet-600 text-white flex items-center justify-center">
                              <Check size={12} />
                            </span>
                                                    )}
                                                </div>

                                                <div className="flex gap-1 mt-2">
                                                    {colors.slice(0, 5).map((color, i) => (
                                                        <span
                                                            key={i}
                                                            className="text-[9px] text-slate-400"
                                                        >
                              {color}
                            </span>
                                                    ))}
                                                </div>
                                            </button>
                                        );
                                    })}

                                </div>
                            )}

                        </div>

                        {/* Selection Footer */}
                        <div className="px-5 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between">
                            <p className="text-xs text-slate-500">
                                {tabValue === "Templates"
                                    ? `${resumeTemplates.length} templates available`
                                    : `${palettes.length} color palettes available`}
                            </p>

                            <span className="text-xs font-semibold text-violet-600">
                {tabValue === "Templates"
                    ? selectedTemplate.theme
                        ? `Selected: ${selectedTemplate.theme}`
                        : "No template selected"
                    : selectedColorPalette.index >= 0
                        ? `Palette ${selectedColorPalette.index + 1}`
                        : "Default palette"}
              </span>
                        </div>
                    </div>
                </div>

                {/* Right Panel - Resume Preview */}
                <div className="xl:col-span-7">

                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden sticky top-4">

                        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">

                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="font-bold text-slate-900">
                                        Live Preview
                                    </h3>

                                    <span className="px-2 py-0.5 rounded-full bg-green-50 text-green-700 text-[9px] font-bold uppercase tracking-wider">
                    Live
                  </span>
                                </div>

                                <p className="text-xs text-slate-500 mt-1">
                                    See how your resume looks before applying.
                                </p>
                            </div>

                            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-100">
                                <Sparkles size={14} className="text-violet-500" />
                                <span className="text-[11px] font-semibold text-slate-600">
                  Preview Mode
                </span>
                            </div>
                        </div>

                        <div className="bg-[#eef0f5] p-3 md:p-5 min-h-[500px] overflow-hidden">

                            <div
                                ref={resumeRef}
                                className="w-full bg-white rounded-lg shadow-xl overflow-hidden"
                            >
                                <RenderResume
                                    templateId={selectedTemplate?.theme || ""}
                                    resumeData={resumeData || DUMMY_RESUME_DATA}
                                    containerWidth={baseWidth}
                                    colorPalette={selectedColorPalette?.colors || []}
                                />
                            </div>

                        </div>

                        <div className="px-5 py-3 bg-white border-t border-slate-100 flex items-center justify-between">
                            <p className="text-[11px] text-slate-400">
                                Your changes appear in the preview automatically.
                            </p>

                            <button
                                type="button"
                                onClick={handleThemeSelection}
                                className="flex items-center gap-1 text-xs font-bold text-violet-600 hover:text-violet-800 transition-colors"
                            >
                                Apply this design
                                <ArrowUpRight size={14} />
                            </button>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default ThemeSelector;
