import { useState } from "react";
import { initialResume, initialSections } from "../utils/resumeDefaults.js";

const useResumeEditor = () => {
    const [resume, setResume] = useState(initialResume);
    const [sections, setSections] = useState(initialSections);
    const [activeSection, setActiveSection] = useState("personal");

    // Update personal information
    const updatePersonalInfo = (field, value) => {
        setResume((prev) => ({
            ...prev,
            personalInfo: {
                ...prev.personalInfo,
                [field]: value,
            },
        }));
    };

    // update personal information
    const updateSummary = (value) => {
        sections((prev) => ({
            ...prev,
            summary: value,
        }));
    };

    // add skill
    const addSkills = (skill) => {
        const trimmedSkill = skill.trim();

        if (!trimmedSkill) return;

        setResume((prev) => ({
            ...prev,
            skills: [...prev.skills, trimmedSkill],
        }));
    };


    // Remove a skill
    const removeSkill = (index) => {
        setResume((prev) => ({
            ...prev,
            skills: prev.skills.filter((_, i) => i !== index),
        }));
    };

    // add a project
    const addProject = () => {
        setResume((prev) => ({
            ...prev,
            projects: [
                ...prev.projects,
                {
                    id: crypto.randomUUID(),
                    title: "",
                    description: "",
                    technologies: [],
                    link: "",
                },
            ],
        }));
    };

    // update a project
    const updateProject = (id, field, value) => {
        setResume((prev) => ({
            ...prev,
            projects: prev.projects.map((project) =>
                project.id === id ? { ...project, [field]: value } : project
            ),
        }));
    };

    // remove a project
    const removeProject = (id) => {
        setResume((prev) => ({
            ...prev,
            projects: prev.projects.filter((project) => project.id !== id),
        }));
    };

    // add education
    const addEducation = () => {
        setResume((prev) => ({
            ...prev,
            education: [
                ...prev.education,
                {
                    id: crypto.randomUUID(),
                    degree: "",
                    institution: "",
                    location: "",
                    startDate: "",
                    endDate: "",
                    grade: "",
                },
            ],
        }));
    };

    // Update education
    const updateEducation = (id, field, value) => {
        setResume((prev) => ({
            ...prev,
            education: prev.education.map((item) =>
                item.id === id ? { ...item, [field]: value } : item
            ),
        }));
    };

    // Remove education
    const removeEducation = (id) => {
        setResume((prev) => ({
            ...prev,
            education: prev.education.filter((item) => item.id !== id),
        }));
    };

    // Toggle section visibility
    const toggleSectionVisibility = (id) => {
        setSections((prev) =>
            prev.map((section) =>
                section.id === id
                    ? { ...section, visible: !section.visible }
                    : section
            )
        );
    };

    // Add a new section
    const addSection = (section) => {
        setSections((prev) => {
            if (prev.some((item) => item.id === section.id)) {
                return prev;
            }

            return [...prev, { ...section, visible: true }];
        });
    };

    // Remove a section
    const removeSection = (id) => {
        setSections((prev) =>
            prev.filter((section) => section.id !== id)
        );
    };

    return {
        resume,
        sections,
        activeSection,
        setActiveSection,
        updatePersonalInfo,
        updateSummary,
        addSkills,
        removeSkill,
        addProject,
        updateProject,
        removeProject,
        addEducation,
        updateEducation,
        removeEducation,
        toggleSectionVisibility,
        addSection,
        removeSection,
    };
};

export default useResumeEditor;