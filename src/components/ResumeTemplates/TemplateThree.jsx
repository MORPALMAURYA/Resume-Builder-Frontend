
import React, { useEffect, useRef, useState } from "react";
import {
    Mail,
    Phone,
    MapPin,
    Rss,
    Github,
    User,
    Linkedin,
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
    "#F0F9FB",
    "#B9E9EF",
    "#DDF5F7",
    "#0891A8",
    "#334155",
];

const BASE_WIDTH = 800;

const Title = ({ text, color }) => {
    return (
        <div className="relative w-fit mb-4">
            <h2 className="relative text-[13px] font-extrabold uppercase tracking-[1.5px] text-slate-800 pb-2">
                {text}
            </h2>

            <div
                className="absolute bottom-0 left-0 h-[3px] w-10 rounded-full"
                style={{ backgroundColor: color }}
            />
        </div>
    );
};

const TemplateThree = ({
                           resumeData,
                           colorPalette,
                           containerWidth,
                       }) => {
    const themeColors =
        colorPalette?.length > 0 ? colorPalette : DEFAULT_THEME;

    const resumeRef = useRef(null);

    const [scale, setScale] = useState(1);
    const [contentHeight, setContentHeight] = useState(0);

    useEffect(() => {
        const element = resumeRef.current;

        if (!element) return;

        const updateDimensions = () => {
            const nextScale =
                containerWidth > 0
                    ? containerWidth / BASE_WIDTH
                    : 1;

            setScale(nextScale);
            setContentHeight(element.scrollHeight);
        };

        updateDimensions();

        const observer = new ResizeObserver(updateDimensions);
        observer.observe(element);

        window.addEventListener("resize", updateDimensions);

        return () => {
            observer.disconnect();
            window.removeEventListener("resize", updateDimensions);
        };
    }, [containerWidth, resumeData]);

    const profile = resumeData?.profileInfo || {};
    const contact = resumeData?.contactInfo || {};

    const education = resumeData?.education || [];
    const languages = resumeData?.languages || [];
    const experience = resumeData?.workExperience || [];
    const projects = resumeData?.projects || [];
    const skills = resumeData?.skills || [];
    const certifications = resumeData?.certifications || [];
    const interests = resumeData?.interests || [];

    const getDuration = (startDate, endDate) => {
        return `${formatYearMonth(startDate)} - ${formatYearMonth(
            endDate
        )}`;
    };

    return (
        <div
            className="relative overflow-hidden bg-white"
            style={{
                width: containerWidth > 0 ? containerWidth : BASE_WIDTH,
                height:
                    contentHeight > 0
                        ? `${contentHeight * scale}px`
                        : "auto",
            }}
        >
            <div
                ref={resumeRef}
                className="absolute top-0 left-0 bg-white text-slate-800 shadow-sm"
                style={{
                    width: `${BASE_WIDTH}px`,
                    transform: `scale(${scale})`,
                    transformOrigin: "top left",
                    minHeight: "100%",
                }}
            >
                {/* Header Section */}
                <header className="relative px-9 pt-8 pb-7">
                    <div
                        className="absolute top-0 left-0 right-0 h-2"
                        style={{ backgroundColor: themeColors[3] }}
                    />

                    <div className="flex items-center gap-6">
                        {/* Profile Image */}
                        <div
                            className="w-[112px] h-[112px] shrink-0 rounded-2xl flex items-center justify-center overflow-hidden"
                            style={{
                                backgroundColor: themeColors[1],
                            }}
                        >
                            {profile.profilePreviewUrl ? (
                                <img
                                    src={profile.profilePreviewUrl}
                                    alt="Profile"
                                    className="w-full h-full object-cover rounded-2xl"
                                />
                            ) : (
                                <User
                                    size={52}
                                    style={{ color: themeColors[3] }}
                                />
                            )}
                        </div>

                        {/* Profile Details */}
                        <div className="flex-1 min-w-0">
                            <h1 className="text-[28px] leading-tight font-extrabold text-slate-900 break-words">
                                {profile.fullName}
                            </h1>

                            <p
                                className="text-[14px] font-bold mt-2 mb-3"
                                style={{ color: themeColors[3] }}
                            >
                                {profile.designation}
                            </p>

                            {contact.location && (
                                <ContactInfo
                                    icon={<MapPin size={15} />}
                                    iconBG={themeColors[2]}
                                    value={contact.location}
                                />
                            )}
                        </div>

                        {/* Contact Details */}
                        <div className="w-[205px] shrink-0 flex flex-col gap-3">
                            {contact.email && (
                                <ContactInfo
                                    icon={<Mail size={15} />}
                                    iconBG={themeColors[2]}
                                    value={contact.email}
                                />
                            )}

                            {contact.phone && (
                                <ContactInfo
                                    icon={<Phone size={15} />}
                                    iconBG={themeColors[2]}
                                    value={contact.phone}
                                />
                            )}
                        </div>
                    </div>

                    <div
                        className="mt-7 h-[1px]"
                        style={{ backgroundColor: themeColors[1] }}
                    />
                </header>

                {/* Main Resume Layout */}
                <div className="grid grid-cols-12 gap-0 px-7 pb-8">
                    {/* Left Sidebar */}
                    <aside
                        className="col-span-4 rounded-2xl px-5 py-6 mr-5"
                        style={{ backgroundColor: themeColors[0] }}
                    >
                        {/* Social Links */}
                        {(contact.linkedin ||
                            contact.github ||
                            contact.website) && (
                            <section className="mb-7">
                                <Title
                                    text="Connect"
                                    color={themeColors[3]}
                                />

                                <div className="flex flex-col gap-4">
                                    {contact.linkedin && (
                                        <ContactInfo
                                            icon={<Linkedin size={16} />}
                                            iconBG={themeColors[2]}
                                            value={contact.linkedin}
                                        />
                                    )}

                                    {contact.github && (
                                        <ContactInfo
                                            icon={<Github size={16} />}
                                            iconBG={themeColors[2]}
                                            value={contact.github}
                                        />
                                    )}

                                    {contact.website && (
                                        <ContactInfo
                                            icon={<Rss size={16} />}
                                            iconBG={themeColors[2]}
                                            value={contact.website}
                                        />
                                    )}
                                </div>
                            </section>
                        )}

                        {/* Education */}
                        {education.length > 0 && (
                            <section className="mb-7">
                                <Title
                                    text="Education"
                                    color={themeColors[3]}
                                />

                                <div className="flex flex-col gap-5">
                                    {education.map((data, index) => (
                                        <EducationInfo
                                            key={`education_${index}`}
                                            degree={data.degree}
                                            institution={data.institution}
                                            duration={getDuration(
                                                data.startDate,
                                                data.endDate
                                            )}
                                        />
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Languages */}
                        {languages.length > 0 && (
                            <section className="mb-7">
                                <Title
                                    text="Languages"
                                    color={themeColors[3]}
                                />

                                <LanguageSection
                                    languages={languages}
                                    accentColor={themeColors[3]}
                                    bgColor={themeColors[2]}
                                />
                            </section>
                        )}

                        {/* Interests */}
                        {interests.some((interest) => interest) && (
                            <section>
                                <Title
                                    text="Interests"
                                    color={themeColors[3]}
                                />

                                <div className="flex flex-wrap gap-2">
                                    {interests.map((interest, index) => {
                                        if (!interest) return null;

                                        return (
                                            <div
                                                key={`interest_${index}`}
                                                className="text-[10px] font-semibold px-3 py-2 rounded-lg text-slate-700"
                                                style={{
                                                    backgroundColor: themeColors[2],
                                                }}
                                            >
                                                {interest}
                                            </div>
                                        );
                                    })}
                                </div>
                            </section>
                        )}
                    </aside>

                    {/* Right Content */}
                    <main className="col-span-8 min-w-0 pt-2 pl-2">
                        {/* Professional Summary */}
                        {profile.summary && (
                            <section className="mb-7">
                                <Title
                                    text="Professional Summary"
                                    color={themeColors[3]}
                                />

                                <p className="text-[12px] leading-[1.8] text-slate-600 font-medium whitespace-pre-line">
                                    {profile.summary}
                                </p>
                            </section>
                        )}

                        {/* Work Experience */}
                        {experience.length > 0 && (
                            <section className="mb-7">
                                <Title
                                    text="Work Experience"
                                    color={themeColors[3]}
                                />

                                <div className="flex flex-col gap-5">
                                    {experience.map((data, index) => (
                                        <WorkExperience
                                            key={`work_${index}`}
                                            company={data.company}
                                            role={data.role}
                                            duration={getDuration(
                                                data.startDate,
                                                data.endDate
                                            )}
                                            durationColor={themeColors[4]}
                                            description={data.description}
                                        />
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Projects */}
                        {projects.length > 0 && (
                            <section className="mb-7">
                                <Title
                                    text="Projects"
                                    color={themeColors[3]}
                                />

                                <div className="flex flex-col gap-3">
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

                        {/* Skills */}
                        {skills.length > 0 && (
                            <section className="mb-7">
                                <Title
                                    text="Technical Skills"
                                    color={themeColors[3]}
                                />

                                <SkillSection
                                    skills={skills}
                                    accentColor={themeColors[3]}
                                    bgColor={themeColors[2]}
                                />
                            </section>
                        )}

                        {/* Certifications */}
                        {certifications.length > 0 && (
                            <section className="mb-7">
                                <Title
                                    text="Certifications"
                                    color={themeColors[3]}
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

export default TemplateThree;
