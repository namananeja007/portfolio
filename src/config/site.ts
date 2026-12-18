export interface SocialLinks {
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  email: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  focus: string;
  badge: string;
}

export interface SiteConfig {
  name: string;
  firstName: string;
  lastName: string;
  roleTitle: string;
  headline: string;
  subheadline: string;
  intro: string;
  portraitImage: string;
  portraitAlt: string;
  aboutLead: string;
  aboutParagraphs: string[];
  interests: string[];
  availabilityLabel: string;
  locationLabel: string;
  siteUrl: string;
  social: SocialLinks;
  education: EducationItem[];
  navigation: { label: string; href: string }[];
}

/**
 * Editable personal portfolio configuration.
 * Update your social handles, email, and GitHub username here.
 */
export const siteConfig: SiteConfig = {
  name: "Naman Aneja",
  firstName: "Naman",
  lastName: "Aneja",
  roleTitle: "Developer, Video Editor & Content Creator",
  headline: "Building Digital Experiences. Creating Stories That Matter.",
  subheadline:
    "CS Student • Software & AI/ML Developer • Video Editor & Visual Storyteller",
  intro:
    "Computer Science undergraduate bridging engineering and cinema—architecting reliable software products while crafting narrative-driven video edits with intention, rhythm, and visual polish.",
  portraitImage: "/images/naman-portrait.jpg",
  portraitAlt: "Naman Aneja holding a camera",
  aboutLead:
    "Equally fluent in clean systems architecture and frame-accurate storytelling.",
  aboutParagraphs: [
    "I am an undergraduate at Scaler School of Technology and a BS Data Science student at IIT Madras, exploring the intersection of software engineering, artificial intelligence, and digital media.",
    "Whether I am designing backend services and AI/ML workflows or shaping pacing, color, and sound in a timeline, my goal stays consistent: build things that work seamlessly and tell stories people actually remember.",
  ],
  interests: [
    "Software Development",
    "AI / ML",
    "Filmmaking",
    "Video Editing",
    "Digital Storytelling",
  ],
  availabilityLabel: "Open to Software Roles, Freelance Edits & Creative Collaborations",
  locationLabel: "India",
  siteUrl: "https://namananeja.dev",
  social: {
    githubUsername: "namananeja007",
    githubUrl: "https://github.com/namananeja007",
    linkedinUrl: "https://www.linkedin.com/in/naman-aneja-758b06365/",
    instagramUrl: "https://www.instagram.com/aneja.007/",
    email: "namananeja0786@gmail.com",
  },
  education: [
    {
      id: "scaler",
      institution: "Scaler School of Technology",
      program: "Undergraduate in Computer Science",
      focus: "Software Engineering, System Design & Applied AI/ML",
      badge: "CS Undergraduate",
    },
    {
      id: "iitm",
      institution: "IIT Madras",
      program: "BS in Data Science and Applications",
      focus: "Statistical Modeling, Machine Learning & Data Systems",
      badge: "BS Data Science",
    },
  ],
  navigation: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Showreel", href: "#showreel" },
    { label: "Experience", href: "#experience" },
    { label: "GitHub", href: "#github" },
    { label: "Contact", href: "#contact" },
  ],
};
