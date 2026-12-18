export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  techStack: string[];
  screenshot: string;
  screenshotAlt: string;
  githubUrl: string;
  liveUrl: string;
  category: "Software" | "AI / ML" | "Full-Stack" | "Systems";
  /**
   * Set to false once you replace the template details with your real project.
   */
  isTemplateSlot?: boolean;
}

/**
 * Editable Featured Projects configuration.
 *
 * To add your real projects:
 * 1. Replace or append entries in the `projects` array below.
 * 2. Place project screenshots in `public/images/` and reference them as `/images/your-screenshot.png`.
 * 3. Add your `githubUrl` and `liveUrl` (leave empty string "" if private/unavailable).
 * 4. Set `isTemplateSlot: false` so the live card badge switches cleanly to your project category.
 */
export const projects: ProjectItem[] = [
  {
    id: "project-slot-01",
    title: "Software / Full-Stack Project Slot",
    tagline: "Configurable project card — edit in src/config/projects.ts",
    description:
      "Replace this template slot with your software engineering or full-stack project. Add a real screenshot, concise problem-and-solution summary, tech stack tags, and verified GitHub or live demo URLs.",
    techStack: ["TypeScript", "React", "Node.js", "SQL"],
    screenshot: "/images/project-slot.jpg",
    screenshotAlt: "Minimal dark editorial software project preview placeholder",
    githubUrl: "",
    liveUrl: "",
    category: "Full-Stack",
    isTemplateSlot: true,
  },
  {
    id: "project-slot-02",
    title: "AI / ML & Backend Project Slot",
    tagline: "Configurable project card — edit in src/config/projects.ts",
    description:
      "Use this slot to showcase a Python, data science, or AI/ML system you have built. Keep descriptions focused on architecture, core capabilities, and verifiable repositories.",
    techStack: ["Python", "MongoDB", "Node.js", "Git"],
    screenshot: "/images/project-slot.jpg",
    screenshotAlt: "Dark editorial AI and backend architecture preview placeholder",
    githubUrl: "",
    liveUrl: "",
    category: "AI / ML",
    isTemplateSlot: true,
  },
];
