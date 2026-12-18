export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  domain: "Media & Video" | "Marketing & Content" | "Creative Production";
  summary: string;
  highlights: string[];
  tags: string[];
}

/**
 * Editable Experience & Achievements configuration.
 * Strictly grounded in genuine roles and creative contributions.
 */
export const experiences: ExperienceItem[] = [
  {
    id: "studio-404",
    organization: "Studio 404",
    role: "Media Team / Video Editor",
    domain: "Media & Video",
    summary:
      "Core contributor to visual media production—shaping raw footage into cohesive, audience-ready edits across event coverage, creative reels, and digital storytelling.",
    highlights: [
      "Edited short-form and long-form video pieces with a focus on narrative pacing, clean cuts, and visual continuity.",
      "Applied color correction, color grading, and dialogue audio cleanup to deliver polished final exports.",
      "Collaborated within the media team to turn campus moments and creative concepts into cohesive visual stories.",
    ],
    tags: ["Video Editing", "Content Production", "Color & Sound", "DaVinci Resolve"],
  },
  {
    id: "ascent",
    organization: "ASCENT",
    role: "PR & Marketing and Social Media",
    domain: "Marketing & Content",
    summary:
      "Drove public relations, social media presence, and promotional storytelling for student-led initiatives and events.",
    highlights: [
      "Planned and executed promotional campaigns to build visibility and engagement around key events.",
      "Produced and coordinated social media content tailored for digital audiences across platforms.",
      "Bridged creative video production with PR messaging to ensure consistent brand communication.",
    ],
    tags: ["PR & Marketing", "Social Media", "Event Promotions", "Creative Campaigns"],
  },
];
