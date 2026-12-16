// Single source of truth for the portfolio content.
// Edit text here; the layout lives in Portfolio.js.

export const profile = {
    name: "Stavriana Kraniti",
    firstName: "Stavriana",
    role: "Software Engineer and MSc Computer Science student",
    location: "Amsterdam, NL",
    focus: ["Distributed systems", "Cloud infrastructure", "Backend engineering"],
    // Plain strings and {text, href} links, rendered in order.
    summary: [
        "I build backend and distributed systems, and I like making them measurable. MSc student at the ",
        { text: "University of Amsterdam", href: "https://www.uva.nl/en" },
        " & ",
        { text: "VU", href: "https://vu.nl/en" },
        " on the Computer Systems and Infrastructure track, research assistant at VU's ",
        { text: "S2 Group", href: "https://s2group.cs.vu.nl/" },
        ", and student developer at ",
        { text: "Bit", href: "https://wearebit.com/" },
        ", where I ship client prototypes and run Azure DevOps processes.",
    ],
    photo: "/personal-page/assets/me.png",
    email: "stavkraniti01@gmail.com",
    github: "https://github.com/stavkran",
    linkedin: "https://www.linkedin.com/in/stavriana-kraniti/",
};

// Headline numbers shown as stat tiles under the hero.
export const stats = [
    { value: 8.7, decimals: 1, suffix: "/10", label: "MSc average", note: "UvA & VU, so far" },
    { value: 1, decimals: 0, suffix: "", label: "Peer-reviewed paper", note: "ACM/SPEC ICPE 2026" },
    { value: 10, decimals: 0, suffix: "/10", label: "BSc thesis grade", note: "Road network hotspot discovery" },
    { value: 5, decimals: 0, suffix: "", label: "Roles", note: "Industry, research and teaching" },
];

export const experience = [
    {
        company: "Bit",
        link: "https://wearebit.com/",
        location: "Amsterdam",
        title: "CS Student Developer",
        period: "Nov 2026 – Present",
        current: true,
        tags: ["Prototyping", "Product decisions", "Azure DevOps"],
        points: [
            "Build prototypes for client products, taking ideas from first sketch to a working demo.",
            "Take part in product and project decisions on what we build for clients and how we scope it.",
            "Shape and maintain DevOps processes on Azure: pipelines, environments and release flow.",
        ],
    },
    {
        company: "VU S2 Group",
        link: "https://s2group.cs.vu.nl/",
        location: "Amsterdam",
        title: "Research Assistant",
        period: "Nov 2026 – Present",
        current: true,
        tags: ["Research", "Experiments"],
        points: [
            "Work on Phoenix, a research project of the S2 Group at VU Amsterdam.",
            "Integrate the SAF Toolkit with SIIA and run experiments to evaluate the combined approach.",
        ],
    },
    {
        company: "VU Amsterdam",
        link: "https://vu.nl/en",
        location: "Amsterdam",
        title: "Teaching Assistant",
        period: "Sep 2026 – Oct 2026",
        tags: ["Teaching", "Sustainability"],
        points: [
            "Ran the weekly tutorials for the MSc course Digitalisation and Sustainability, guiding student teams through the sustainability trade-offs of digitalising a sector.",
            "Met the professor weekly to stay aligned on team progress, feedback and grading.",
            "Graded individual and group assignments with feedback on analysis and scientific writing.",
        ],
    },
    {
        company: "Cognity",
        location: "Athens",
        title: "Software Engineer",
        period: "Mar 2024 – Aug 2025",
        tags: ["Java", "Microservices", "Telecom"],
        points: [
            "Managed and optimized legacy order management flows for a major telecom company, keeping them correct and scalable as business requirements changed.",
            "Worked with the CRM team to design and improve core microservice operations, automating and simplifying workflows.",
            "Resolved production incidents across high-volume workflows with root-cause analysis across services, working with QA and operations to prevent recurrence.",
        ],
    },
    {
        company: "Cyber Noesis",
        location: "Athens",
        title: "Software Engineer",
        period: "Apr 2023 – Oct 2023",
        tags: ["Django", "Docker", "CI/CD"],
        points: [
            "Designed and built cybersecurity applications, including a Django platform for phishing simulations and risk assessments, with CI/CD pipelines and Docker deployments.",
            "Improved reliability by managing network and server configurations and fixing defects.",
            "Wrote technical documentation (user manuals, API references) and mentored new hires.",
        ],
    },
];

export const publications = [
    {
        title: "OpenDT: Exploring Datacenter Performance and Sustainability with a Self-Calibrating Digital Twin",
        authors: ["Radu Nicolae", "Jules van der Toorn", "Stavriana Kraniti", "Houcen Liu", "Alexandru Iosup"],
        venue: "Companion of the 17th ACM/SPEC International Conference on Performance Engineering (ICPE 2026), Florence, Italy",
        venueShort: "ICPE '26",
        publisher: "ACM/SPEC",
        date: "May 2026",
        links: [
            { label: "DOI", href: "https://doi.org/10.1145/3777911.3800634" },
            { label: "arXiv", href: "https://arxiv.org/abs/2604.11445" },
        ],
    },
];

export const education = [
    {
        degree: "MSc Computer Science",
        institution: "University of Amsterdam & Vrije Universiteit (joint degree)",
        link: "https://www.uva.nl/en",
        logo: "/personal-page/assets/uva_logo.png",
        period: "Sep 2025 – Aug 2027",
        grade: { value: 8.7, max: 10, label: "Average so far" },
        details: [
            "Track: Computer Systems and Infrastructure",
            "Coursework: Programming Large-Scale Parallel Systems, Distributed Systems, Multi-core Processor Systems",
        ],
    },
    {
        degree: "BSc Digital Systems",
        institution: "University of Piraeus",
        link: "https://www.ds.unipi.gr/",
        logo: "/personal-page/assets/unipi_logo.png",
        period: "Sep 2019 – Feb 2025",
        grade: { value: 10, max: 10, label: "Thesis grade" },
        details: [
            "Major: Software and Data Systems",
            "Thesis: Analysis of Road Network Data and Hotspot Discovery",
        ],
    },
];

export const skills = [
    { group: "Systems", items: ["Distributed systems", "Parallel computing", "Operating systems", "C / C++"] },
    { group: "Backend", items: ["Java", "Spring Boot", "Python", "Django", "Microservices"] },
    { group: "Data", items: ["SQL", "MongoDB", "Pandas", "scikit-learn"] },
    { group: "Cloud & DevOps", items: ["Azure", "Azure DevOps", "Docker", "Kubernetes", "Jenkins", "CI/CD"] },
    { group: "Frontend", items: ["JavaScript", "React"] },
];

export const projects = [
    {
        title: "Library Reservation System",
        desc: "Web service for University of Piraeus students and staff to manage book reservations.",
        tech: ["Python", "Flask", "MongoDB"],
        link: "https://github.com/stavkran/Unipi-Library-Reservation-System",
    },
    {
        title: "Crimson Coffee e-shop",
        desc: "E-shop for a sustainable coffee brand, with a customer storefront and an admin panel for products, prices, users and orders.",
        tech: ["PHP", "JavaScript", "MongoDB"],
        link: "https://github.com/stavkran/CrimsonCoffee-eshop",
    },
    {
        title: "Seed dataset classification & clustering",
        desc: "Classifies seeds into categories and clusters similar seeds by their features.",
        tech: ["Python", "NumPy", "Pandas", "scikit-learn"],
        link: "https://github.com/stavkran/Seed-Dataset-Classification-and-Clustering",
    },
    {
        title: "IMDb sentiment analysis",
        desc: "Neural network with an embedding layer that predicts whether a movie review is positive or negative.",
        tech: ["Python", "NumPy", "scikit-learn"],
        link: "https://github.com/stavkran/IMDbReviews-Sentiment-Analysis/tree/main",
    },
    {
        title: "CSV file uploader",
        desc: "Django web app that takes CSV files with duplicates and returns the cleaned file.",
        tech: ["Django"],
        link: "https://github.com/stavkran/file-uploader",
    },
    {
        title: "Car rental",
        desc: "Java app to search, book and manage car rentals.",
        tech: ["Java"],
        link: "https://github.com/stavkran/car-rental",
    },
];
