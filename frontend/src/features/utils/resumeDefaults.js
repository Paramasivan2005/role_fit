export const initialResume = {
    personalInfo: {
        fullName: "",
        professionalTitle: "",
        email: "",
        phone: "",
        location: "",
        linkedin: "",
        portfolio: "",
        github: "",
    },
    summary: "",

    skills: "",

    projects: [],

    education: [],

    workExperience: [],

    certifications: [],

    achievements: [],

    languages: [],

    customSections: [],
};

export const initialSections = [
    { id: "summary", title: "Professional Summary", visible: true },
    { id: "skills", title: "Technical Skills", visible: true },
    { id: "projects", title: "Projects", visible: true },
    { id: "education", title: "Education", visible: true },
    { id: "experience", title: "Work Experience", visible: true },
];