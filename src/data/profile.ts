// Single source of truth for the portfolio's content.
// public/CV.pdf is generated from this file: run `npm run cv` after editing it.

export const profile = {
  name: "Muhammad Rizki Syahputra",
  role: "FullStack Web Developer, Cyber Security",
  location: "Pekanbaru, Indonesia",
  email: "madriztra@gmail.com",
  siteUrl: "https://madriztra.my.id/",
  cvUrl: "/",
  availability: "Open to new opportunities",
  headline:
    // Wrap a phrase in *asterisks* to set it in italics.
    "I build *complete products*, from the data layer to the interface, and make sure they stay reliable as they grow.",
  summary:
    "Full stack engineer with 4+ years of experience shipping web applications, APIs and AI-powered features. I currently work at Skygenic on a bioinformatics analytics platform. Before that, I spent three years as a Top Rated freelancer on Upwork, where clients came back for reliable delivery and clear communication.",
  // Used only in the generated CV (npm run cv), not on the site.
  phone: { display: "(+62) 823-6448-7844", href: "tel:+6282364487833" },
  cvSummary:
    "Full stack engineer with 5+ years of experience shipping web applications, APIs and AI-powered features, building complete products from the data layer to the interface. Currently building a bioinformatics analytics and knowledge-graph platform at Skygenic; previously a Top Rated freelancer on Upwork, where clients came back for reliable delivery and clear communication.",
  socials: {
    github: "https://github.com/madriztra",
    linkedin: "https://www.linkedin.com/in/madriztra/",
    upwork: "/",
  },
};

export const stats = [
  { value: "5+ years", label: "Building production software" },
  { value: "5+ projects", label: "Delivered for clients" },
  { value: "Top Rated", label: "On Upwork" },
];

export type HighlightGroup = { title: string; items: string[] };

export type Role = {
  title: string;
  company: string;
  companyUrl?: string;
  period: string;
  context: string;
  highlights?: string[];
  groups?: HighlightGroup[];
  tech?: string[];
};

export const experience: Role[] = [
  {
    title: "FullStack Web Developer",
    company: "MAN 1 INHIL",
    period: "2022",
    context: "Developed and provided technical support for the school website's domain and subdomains at MAN 1 INHIL, including troubleshooting and debugging.",
    groups: [
      {
        title: "Website Security & Vulnerability Assessment",
items: [
  "Assisted in securing the institution's websites by identifying potential security vulnerabilities across the main domain and its associated subdomains.",
  "Performed automated security scanning using Linux-based tools to detect potential vulnerabilities and security misconfigurations.",
  "Conducted manual reconnaissance (recon) to identify exposed services, information disclosure, and potential attack surfaces.",
  "Supported security assessment and debugging efforts to help improve the overall security posture of the institution's web infrastructure.",
],
      },
    ],
    tech: ["Laravel", "PHP", "Kali Linux", "Python", "MySQL", "SQLMap", "BurpSuite", "Bootstrap"],
  },

{
  title: "Full Stack Developer & Cybersecurity Researcher",
  company: "Freelance",
  period: "2021 — 2026",
  context: "Freelance software development, cybersecurity research, web application development, and cross-platform application engineering.",
  highlights: [
    "Developed various web-based applications, including Point of Sale (POS) systems, cashier management platforms, dashboards, and custom business solutions.",
    "Designed and developed an anime streaming platform using React, featuring content discovery, streaming interfaces, user authentication, and subscription-based features.",
    "Extended the anime streaming platform into a desktop application, bringing its web-based experience to desktop environments.",
    "Conducted penetration testing and vulnerability assessments on school, university, and government website infrastructures, including main domains and associated subdomains.",
    "Participated in vulnerability research and bug hunting programs from 2021 to 2024, reporting identified security vulnerabilities to Indonesia's National Cyber and Crypto Agency (BSSN).",
    "Performed automated vulnerability scanning using Linux-based tools such as Nuclei, combined with manual reconnaissance and security testing.",
    "Identified and reported potential security issues, including SQL Injection, Local File Inclusion (LFI), Remote Code Execution (RCE), and security misconfigurations.",
    "Provided freelance web development services, delivering customized and affordable solutions for students, individuals, and small businesses."
  ],
  tech: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Tailwind CSS",
    "Shadcn UI",
    "Material UI",
    "Nuclei",
    "Linux",
    "Penetration Testing",
    "Manual Reconnaissance",
    "Vulnerability Assessment",
    "Desktop Application Development"
  ]
}
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "HTML", "CSS"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Redux Toolkit", "Vite", "Tailwind", "Material UI", "Frramer Motion", "Aceternity"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "MySQL", "MongoDB", "Firebase", "Prisma", "Postman", "Midtrans", "JavaScript"],
  },
  {
    group: "AI / LLM",
    items: ["OpenAI API", "Vercel AI SDK"],
  },
{
  group: "Cyber Security",
  items: [
    "Kali Linux",
    "Nmap",
    "Nuclei",
    "Burp Suite",
    "OWASP ZAP",
    "Metasploit",
    "SQLmap",
    "Nikto",
    "Gobuster",
    "ffuf",
    "Subfinder",
    "httpx",
    "Amass",
    "WhatWeb",
    "Wireshark",
    "John the Ripper",
    "Hydra",
    "Git"
  ],
},
];

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
};

export const education = [
  {
    degree: "Informatics Engineering",
    school: "Islamic Univesity of Riau",
    url: "https://www.uir.ac.id/",
    period: "2022 — 2025",
  },
  {
    degree: "Social Sciences",
    school: "MAN 1 INDRAGIRI HILIR",
    url: "https://man1inhil.sch.id/",
    period: "2019 — 2022",
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  platform: string;
  issued: string;
  image?: string;
};

// export const certificates: Certificate[] = [
//   { title: "Databases with SQL (CS50)", issuer: "Harvard", platform: "edX", issued: "May 2025", image: "/certificates/CS50_SQL.png" },
//   { title: "DevOps Essentials", issuer: "IBM", platform: "Coursera", issued: "Nov 2023", image: "/certificates/P67DLWJP2GL7_DEVOPS.png" },
//   { title: "AWS Cloud Technical Essentials", issuer: "AWS", platform: "Coursera", issued: "Feb 2023", image: "/certificates/EXFQ7QMJYUQQ_AWS.png" },
//   { title: "Django Web Framework", issuer: "Meta", platform: "Coursera", issued: "Feb 2023", image: "/certificates/3YRA842UKERB_DJANGO.png" },
//   { title: "Introduction to Databases for Back-End Development", issuer: "Meta", platform: "Coursera", issued: "Feb 2023", image: "/certificates/5FNQEGLH78UD_DATABASES_FOR_BACKEND.png" },
//   { title: "Introduction to Databases", issuer: "Meta", platform: "Coursera", issued: "Feb 2023", image: "/certificates/N9LJFAWZXTMA_DATABASES.png" },
//   { title: "Introduction to Back-End Development", issuer: "Meta", platform: "Coursera", issued: "Jan 2023", image: "/certificates/2Y8NRQC5MP96_INTRO_BE.png" },
//   { title: "Programming in Python", issuer: "Meta", platform: "Coursera", issued: "Jan 2023", image: "/certificates/2AUUVS958L5Y_PYTHON.png" },
//   { title: "Version Control", issuer: "Meta", platform: "Coursera", issued: "Jan 2023", image: "/certificates/BLGJKHN6UTSF_version_control.png" },
//   { title: "Git and GitHub Essentials", issuer: "IBM", platform: "Coursera", issued: "Jan 2023", image: "/certificates/YYQL3U4QAZJF_GIT_GITHUB.png" },
//   { title: "Web Development with HTML, CSS & JavaScript", issuer: "IBM", platform: "Coursera", issued: "Jan 2023", image: "/certificates/3UPD6SABRD3B_INTRO_WEB.png" },
//   { title: "Introduction to Cloud Computing", issuer: "IBM", platform: "Coursera", issued: "Jan 2023" },
//   { title: "Foundations: Data, Data, Everywhere", issuer: "Google", platform: "Coursera", issued: "Nov 2022", image: "/certificates/6RUAYHXFV5XZ_Foundations_data.png" },
// ];

export const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#credentials", label: "Credentials" },
  { href: "#contact", label: "Contact" },
];

// Shown in the scrolling band under the hero.
export const marquee = ["TypeScript", "React", "Next.js", "Node.js", "Python", "FastAPI", "PostgreSQL", "Temporal", "LangChain", "Docker", "AWS", "GCP"];
