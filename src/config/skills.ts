export interface SkillGroup {
  title: string;
  items: string[];
}

export interface CreativeCapability {
  title: string;
  description: string;
  tag: string;
}

export interface CreativeTool {
  name: string;
  role: string;
}

/**
 * Editable Technical & Creative Skills configuration.
 */
export const technicalSkills = {
  focusAreas: [
    {
      title: "AI / ML & Data Science",
      description:
        "Exploring applied machine learning pipelines, data modeling, and intelligent software workflows.",
    },
    {
      title: "Backend & Full-Stack Engineering",
      description:
        "Designing structured APIs, relational and document data models, and responsive web applications.",
    },
  ],
  groups: [
    {
      title: "Languages",
      items: ["Python", "Java", "JavaScript", "TypeScript", "SQL"],
    },
    {
      title: "Frontend & Web",
      items: ["React", "HTML", "CSS"],
    },
    {
      title: "Backend & Databases",
      items: ["Node.js", "MongoDB", "SQL"],
    },
    {
      title: "Tooling & Version Control",
      items: ["Git"],
    },
  ] satisfies SkillGroup[],
  allCoreSkills: [
    "Python",
    "Java",
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "HTML",
    "CSS",
    "SQL",
    "MongoDB",
    "Git",
  ],
};

export const creativeSkills: {
  capabilities: CreativeCapability[];
  tools: CreativeTool[];
} = {
  capabilities: [
    {
      title: "Short-Form Video Editing",
      description:
        "High-retention pacing, kinetic captions, and punchy visual hooks tailored for Reels and YouTube Shorts.",
      tag: "Reels / Shorts",
    },
    {
      title: "Long-Form YouTube Editing",
      description:
        "Structured narrative arcs, B-roll layering, seamless transitions, and visual chapters that sustain watch time.",
      tag: "YouTube",
    },
    {
      title: "Podcast Editing",
      description:
        "Multi-cam switching, tight conversational flow, episode highlights, and clean broadcast-ready mixes.",
      tag: "Long-Form Audio/Video",
    },
    {
      title: "Color Grading & Correction",
      description:
        "Balanced exposure, skin-tone accuracy, and cohesive cinematic LUT/node workflows for distinct visual moods.",
      tag: "Look & Tone",
    },
    {
      title: "Sound Design & Audio Cleanup",
      description:
        "Dialogue clarity, noise reduction, subtle risers, foley accents, and balanced loudness across platforms.",
      tag: "Sonic Polish",
    },
    {
      title: "Storytelling & Audience Retention",
      description:
        "Intentional rhythm, pattern interrupts, and emotional framing built to keep viewers engaged from first frame to outro.",
      tag: "Narrative Craft",
    },
  ],
  tools: [
    {
      name: "DaVinci Resolve",
      role: "Color Grading, Editing, Fairlight Audio & Finishing",
    },
    {
      name: "CapCut",
      role: "Rapid Short-Form Cuts, Dynamic Captions & Social Edits",
    },
  ],
};
