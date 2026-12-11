
import React, { useEffect, useRef, useState } from "react";

import {
    Mail,
    Phone,
    MapPin,
    Rss,
    Github,
    User,
    Linkedin,
    GraduationCap,
    BriefcaseBusiness,
    FolderKanban,
    Code2,
    Award,
    Languages,
    Sparkles,
} from "lucide-react";

import ContactInfo from "../ResumeSections/ContactInfo";
import EducationInfo from "../ResumeSections/EducationInfo";
import { formatYearMonth } from "../../utils/helper";
import LanguageSection from "../ResumeSections/LanguageSection";
import WorkExperience from "../ResumeSections/WorkExperience";
import ProjectInfo from "../ResumeSections/ProjectInfo";
import SkillSection from "../ResumeSections/SkillSection";
import CertificationInfo from "../ResumeSections/CertificationInfo";

const DEFAULT_THEME = [
    "#101D35",
    "#263D60",
    "#E8EEF7",
    "#60A5FA",
    "#CBD5E1",
];

const BASE_WIDTH = 800;

const Title = ({ text, color, icon: Icon }) => {
    return (
        <div className="mb-4 flex items-center gap-3 border-b border-slate-200 pb-2.5">
            {Icon && (
                <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={{
                        backgroundColor: `${color}20`,
                        color: color,
                    }}
                >
                    <Icon size={17} />
                </div>
            )}

            <h2 className="text-[15px] font-bold uppercase tracking-[1.5px] text-slate-800">
                {text}
            </h2>
        </div>
    );
};

const SidebarLabel = ({ children, color }) => (
    <div className="mb-3 flex items-center gap-2">
    <span
        className="h-[3px] w-5 rounded-full"
        style={{ backgroundColor: color }}
    />
        <h3 className="text-[11px] font-bold uppercase tracking-[2px] text-white">
            {children}
        </h3>
    </div>
);

const TemplateOne = ({ resumeData, colorPalette, containerWidth }) => {
    const themeColors =
        colorPalette?.length >= 5 ? colorPalette : DEFAULT_THEME;

    const resumeRef = useRef(null);
    const [baseWidth, setBaseWidth] = useState(BASE_WIDTH);
    const [scale, setScale] = useState(1);

    const profileInfo = resumeData?.profileInfo || {};
    const contactInfo = resumeData?.contactInfo || {};

    const education = resumeData?.education || [];
    const languages = resumeData?.languages || [];
    const workExperience = resumeData?.workExperience || [];
    const projects = resumeData?.projects || [];
    const skills = resumeData?.skills || [];
    const certifications = resumeData?.certifications || [];
    const interests = resumeData?.interests || [];

    const formatDuration = (startDate, endDate) => {
        return `${formatYearMonth(startDate)} - ${formatYearMonth(endDate)}`;
    };

    // Resume scaling
    useEffect(() => {
        const element = resumeRef.current;

        if (!element) return;

        const updateScale = () => {
            const actualWidth = element.offsetWidth || BASE_WIDTH;

            setBaseWidth(actualWidth);

            const availableWidth = Number(containerWidth) || actualWidth;

            setScale(
                availableWidth > 0
                    ? Math.min(availableWidth / actualWidth, 1)
                    : 1
            );
        };

        updateScale();

        let resizeObserver;

        if (typeof ResizeObserver !== "undefined") {
            resizeObserver = new ResizeObserver(updateScale);
            resizeObserver.observe(element.parentElement || element);
        }

        window.addEventListener("resize", updateScale);

        return () => {
            resizeObserver?.disconnect();
            window.removeEventListener("resize", updateScale);
        };
    }, [containerWidth]);

    return (
        <div
            className="bg-white"
            style={{
                width: containerWidth > 0 ? `${containerWidth}px` : "100%",
                overflow: "hidden",
            }}
        >
            <div
                ref={resumeRef}
                className="overflow-hidden bg-white shadow-xl"
                style={{
                    width: `${BASE_WIDTH}px`,
                    transform: `scale(${scale})`,
                    transformOrigin: "top left",
                    marginBottom: scale < 1 ? `${(scale - 1) * 100}%` : "0px",
                }}
            >
                <div className="grid min-h-[1120px] grid-cols-12">
                    {/* LEFT SIDEBAR */}
                    <aside
                        className="col-span-4 flex flex-col px-7 py-10 text-white"
                        style={{
                            backgroundColor: themeColors[0],
                        }}
                    >
                        {/* PROFILE */}
                        <div className="flex flex-col items-center text-center">
                            <div
                                className="mb-5 flex h-[118px] w-[118px] items-center justify-center overflow-hidden rounded-full border-[5px]"
                                style={{
                                    borderColor: themeColors[1],
                                    backgroundColor: themeColors[1],
                                }}
                            >
                                {profileInfo.profilePreviewUrl ? (
                                    <img
                                        src={profileInfo.profilePreviewUrl}
                                        alt={profileInfo.fullName || "Profile"}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <User size={55} color={themeColors[4]} />
                                )}
                            </div>

                            <h1 className="break-words text-[22px] font-extrabold leading-tight tracking-wide text-white">
                                {profileInfo.fullName || "Your Name"}
                            </h1>

                            <div
                                className="mt-3 h-[3px] w-12 rounded-full"
                                style={{ backgroundColor: themeColors[3] }}
                            />

                            <p className="mt-3 text-[11px] font-medium uppercase leading-5 tracking-[1.5px] text-slate-300">
                                {profileInfo.designation || "Professional"}
                            </p>
                        </div>

                        {/* CONTACT */}
                        <div className="mt-10">
                            <SidebarLabel color={themeColors[3]}>
                                Contact
                            </SidebarLabel>

                            <div className="mt-4 flex flex-col gap-4">
                                {contactInfo.location && (
                                    <ContactInfo
                                        icon={<MapPin size={15} />}
                                        iconBG={themeColors[1]}
                                        value={contactInfo.location}
                                    />
                                )}

                                {contactInfo.email && (
                                    <ContactInfo
                                        icon={<Mail size={15} />}
                                        iconBG={themeColors[1]}
                                        value={contactInfo.email}
                                    />
                                )}

                                {contactInfo.phone && (
                                    <ContactInfo
                                        icon={<Phone size={15} />}
                                        iconBG={themeColors[1]}
                                        value={contactInfo.phone}
                                    />
                                )}

                                {contactInfo.linkedin && (
                                    <ContactInfo
                                        icon={<Linkedin size={15} />}
                                        iconBG={themeColors[1]}
                                        value={contactInfo.linkedin}
                                    />
                                )}

                                {contactInfo.github && (
                                    <ContactInfo
                                        icon={<Github size={15} />}
                                        iconBG={themeColors[1]}
                                        value={contactInfo.github}
                                    />
                                )}

                                {contactInfo.website && (
                                    <ContactInfo
                                        icon={<Rss size={15} />}
                                        iconBG={themeColors[1]}
                                        value={contactInfo.website}
                                    />
                                )}
                            </div>
                        </div>

                        {/* EDUCATION */}
                        {education.length > 0 && (
                            <div className="mt-9">
                                <SidebarLabel color={themeColors[3]}>
                                    Education
                                </SidebarLabel>

                                <div className="mt-4 flex flex-col gap-5">
                                    {education.map((data, index) => (
                                        <EducationInfo
                                            key={`education_${index}`}
                                            degree={data.degree}
                                            institution={data.institution}
                                            duration={formatDuration(
                                                data.startDate,
                                                data.endDate
                                            )}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* LANGUAGES */}
                        {languages.length > 0 && (
                            <div className="mt-9">
                                <SidebarLabel color={themeColors[3]}>
                                    Languages
                                </SidebarLabel>

                                <div className="mt-4">
                                    <LanguageSection
                                        languages={languages}
                                        accentColor={themeColors[3]}
                                        bgColor={themeColors[1]}
                                    />
                                </div>
                            </div>
                        )}

                        {/* INTERESTS */}
                        {interests.some((interest) => interest) && (
                            <div className="mt-9">
                                <SidebarLabel color={themeColors[3]}>
                                    Interests
                                </SidebarLabel>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    {interests.map((interest, index) => {
                                        if (!interest) return null;

                                        return (
                                            <span
                                                key={`interest_${index}`}
                                                className="rounded-md px-3 py-1.5 text-[10px] font-medium text-white"
                                                style={{
                                                    backgroundColor: themeColors[1],
                                                }}
                                            >
                        {interest}
                      </span>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* SIDEBAR FOOTER */}
                        <div className="mt-auto pt-12">
                            <div
                                className="h-px w-full opacity-40"
                                style={{ backgroundColor: themeColors[3] }}
                            />

                            <div className="mt-4 flex items-center gap-2 text-[9px] tracking-[2px] text-slate-400">
                                <Sparkles size={12} />
                                PROFESSIONAL PROFILE
                            </div>
                        </div>
                    </aside>

                    {/* RIGHT MAIN CONTENT */}
                    <main className="col-span-8 px-8 py-10">
                        {/* SUMMARY */}
                        {profileInfo.summary && (
                            <section>
                                <Title
                                    text="Professional Summary"
                                    color={themeColors[3]}
                                    icon={User}
                                />

                                <p className="text-[11px] font-medium leading-[1.9] text-slate-600">
                                    {profileInfo.summary}
                                </p>
                            </section>
                        )}

                        {/* EXPERIENCE */}
                        {workExperience.length > 0 && (
                            <section className="mt-8">
                                <Title
                                    text="Work Experience"
                                    color={themeColors[3]}
                                    icon={BriefcaseBusiness}
                                />

                                <div className="flex flex-col gap-5">
                                    {workExperience.map((data, index) => (
                                        <WorkExperience
                                            key={`work_${index}`}
                                            company={data.company}
                                            role={data.role}
                                            duration={formatDuration(
                                                data.startDate,
                                                data.endDate
                                            )}
                                            durationColor={themeColors[0]}
                                            description={data.description}
                                        />
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* PROJECTS */}
                        {projects.length > 0 && (
                            <section className="mt-8">
                                <Title
                                    text="Projects"
                                    color={themeColors[3]}
                                    icon={FolderKanban}
                                />

                                <div className="flex flex-col gap-4">
                                    {projects.map((project, index) => (
                                        <ProjectInfo
                                            key={`project_${index}`}
                                            title={project.title}
                                            description={project.description}
                                            githubLink={project.github}
                                            liveDemoUrl={project.liveDemo}
                                            bgColor={themeColors[2]}
                                        />
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* SKILLS */}
                        {skills.length > 0 && (
                            <section className="mt-8">
                                <Title
                                    text="Technical Skills"
                                    color={themeColors[3]}
                                    icon={Code2}
                                />

                                <SkillSection
                                    skills={skills}
                                    accentColor={themeColors[3]}
                                    bgColor={themeColors[2]}
                                />
                            </section>
                        )}

                        {/* CERTIFICATIONS */}
                        {certifications.length > 0 && (
                            <section className="mt-8">
                                <Title
                                    text="Certifications"
                                    color={themeColors[3]}
                                    icon={Award}
                                />

                                <div className="grid grid-cols-2 gap-3">
                                    {certifications.map((data, index) => (
                                        <CertificationInfo
                                            key={`cert_${index}`}
                                            title={data.title}
                                            issuer={data.issuer}
                                            year={data.year}
                                            bgColor={themeColors[2]}
                                        />
                                    ))}
                                </div>
                            </section>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default TemplateOne;
