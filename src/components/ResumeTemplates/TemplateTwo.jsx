
import React, { useEffect, useRef, useState } from "react";
import {
    Mail,
    Phone,
    MapPin,
    Rss,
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
    "#F1F5F9",
    "#BAE6FD",
    "#E0F2FE",
    "#0284C7",
    "#334155",
];

const BASE_WIDTH = 800;

const Title = ({ text, color }) => {
    return (
        <div className="flex items-center gap-3 mb-4">
            <div
                className="w-1 h-5 rounded-full"
                style={{ backgroundColor: color }}
            />

            <h2 className="text-[13px] font-extrabold uppercase tracking-[1.4px] text-slate-800">
                {text}
            </h2>

            <div className="flex-1 h-px bg-slate-200" />
        </div>
    );
};

const TemplateTwo = ({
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

    const workExperience = resumeData?.workExperience || [];
    const projects = resumeData?.projects || [];
    const education = resumeData?.education || [];
    const certifications = resumeData?.certifications || [];
    const skills = resumeData?.skills || [];
    const languages = resumeData?.languages || [];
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
                className="absolute top-0 left-0 w-full bg-white text-slate-800"
                style={{
                    width: `${BASE_WIDTH}px`,
                    transform: `scale(${scale})`,
                    transformOrigin: "top left",
                }}
            >
                {/* Header */}
                <header className="px-10 pt-9 pb-7">
                    <div
                        className="h-2 w-full rounded-full mb-8"
                        style={{ backgroundColor: themeColors[3] }}
                    />

                    <div className="flex items-center gap-7">
                        {/* Profile Image */}
                        <div
                            className="w-[135px] h-[135px] shrink-0 rounded-2xl p-1.5"
                            style={{
                                backgroundColor: themeColors[1],
                            }}
                        >
                            <div className="w-full h-full rounded-xl overflow-hidden bg-white flex items-center justify-center">
                                {profile.profilePreviewUrl ? (
                                    <img
                                        src={profile.profilePreviewUrl}
                                        alt="Profile"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                ) : (
                                    <User
                                        size={55}
                                        style={{ color: themeColors[3] }}
                                    />
                                )}
                            </div>
                        </div>

                        {/* Profile Information */}
                        <div className="flex-1 min-w-0">
                            <p
                                className="text-[10px] font-bold uppercase tracking-[3px] mb-2"
                                style={{ color: themeColors[3] }}
                            >
                                Professional Profile
                            </p>

                            <h1 className="text-[29px] leading-tight font-extrabold text-slate-900 break-words">
                                {profile.fullName}
                            </h1>

                            <p className="text-[15px] font-semibold text-slate-500 mt-2">
                                {profile.designation}
                            </p>

                            {contact.location && (
                                <div className="mt-4">
                                    <ContactInfo
                                        icon={<MapPin size={16} />}
                                        iconBG={themeColors[2]}
                                        value={contact.location}
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Contact Information */}
                    <div
                        className="grid grid-cols-2 gap-x-8 gap-y-4 mt-8 p-5 rounded-xl"
                        style={{
                            backgroundColor: themeColors[0],
                        }}
                    >
                        {contact.email && (
                            <ContactInfo
                                icon={<Mail size={16} />}
                                iconBG={themeColors[2]}
                                value={contact.email}
                            />
                        )}

                        {contact.phone && (
                            <ContactInfo
                                icon={<Phone size={16} />}
                                iconBG={themeColors[2]}
                                value={contact.phone}
                            />
                        )}

                        {contact.linkedin && (
                            <ContactInfo
                                icon={<Linkedin size={16} />}
                                iconBG={themeColors[2]}
                                value={contact.linkedin}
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
                </header>

                {/* Main Content */}
                <main className="px-10 pb-10">
                    {/* Professional Summary */}
                    {profile.summary && (
                        <section className="mb-7">
                            <Title
                                text="Professional Summary"
                                color={themeColors[3]}
                            />

                            <p className="text-[12px] leading-[1.9] font-medium text-slate-600 whitespace-pre-line">
                                {profile.summary}
                            </p>
                        </section>
                    )}

                    {/* Work Experience */}
                    {workExperience.length > 0 && (
                        <section className="mb-7">
                            <Title
                                text="Work Experience"
                                color={themeColors[3]}
                            />

                            <div className="flex flex-col gap-5">
                                {workExperience.map((data, index) => (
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

                    {/* Education */}
                    {education.length > 0 && (
                        <section className="mb-7">
                            <Title
                                text="Education"
                                color={themeColors[3]}
                            />

                            <div className="grid grid-cols-2 gap-4">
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

                    {/* Certifications */}
                    {certifications.length > 0 && (
                        <section className="mb-7">
                            <Title
                                text="Certifications"
                                color={themeColors[3]}
                            />

                            <div className="grid grid-cols-2 gap-4">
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

                    {/* Languages and Interests */}
                    {(languages.length > 0 ||
                        interests.some((interest) => interest)) && (
                        <section className="grid grid-cols-2 gap-8 mt-8">
                            {/* Languages */}
                            {languages.length > 0 && (
                                <div>
                                    <Title
                                        text="Languages"
                                        color={themeColors[3]}
                                    />

                                    <LanguageSection
                                        languages={languages}
                                        accentColor={themeColors[3]}
                                        bgColor={themeColors[2]}
                                    />
                                </div>
                            )}

                            {/* Interests */}
                            {interests.some((interest) => interest) && (
                                <div>
                                    <Title
                                        text="Interests"
                                        color={themeColors[3]}
                                    />

                                    <div className="flex flex-wrap gap-2 mt-4">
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
                                </div>
                            )}
                        </section>
                    )}
                </main>

                {/* Footer Accent */}
                <div
                    className="h-2 w-full"
                    style={{ backgroundColor: themeColors[3] }}
                />
            </div>
        </div>
    );
};

export default TemplateTwo;
