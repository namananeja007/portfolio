export const VIDEO_CATEGORIES = [
  "All",
  "Reels",
  "YouTube Videos",
  "Promotional Videos",
  "Event Films",
  "Creative Edits",
] as const;

export type VideoCategory = Exclude<(typeof VIDEO_CATEGORIES)[number], "All">;
export type VideoFilterCategory = (typeof VIDEO_CATEGORIES)[number];

export interface VideoItem {
  id: string;
  title: string;
  category: VideoCategory;
  description: string;
  role: string;
  tools: string[];
  aspectRatio: "16:9" | "9:16";
  thumbnail: string;
  thumbnailAlt: string;
  /**
   * Supported URLs:
   * - YouTube: https://www.youtube.com/watch?v=... or https://youtu.be/...
   * - Vimeo: https://vimeo.com/...
   * - Direct video file: /videos/reel-01.mp4 or https://.../video.mp4
   * Leave as "" for placeholder items until you plug in your published link.
   */
  videoUrl: string;
  isPlaceholder?: boolean;
}

/**
 * Editable Creative Portfolio / Showreel configuration.
 * Add your YouTube, Vimeo, or MP4 URLs to `videoUrl` to enable instant playback in the cinema modal.
 */
export const showreelVideos: VideoItem[] = [
  {
    id: "reel-showcase",
    title: "Short-Form Dynamic Reel",
    category: "Reels",
    description:
      "Fast-paced vertical edit crafted for high retention—combining rhythmic cuts, kinetic typography, clean sound risers, and crisp mobile-first framing.",
    role: "Editing, Sound Design & Captions",
    tools: ["CapCut", "DaVinci Resolve"],
    aspectRatio: "9:16",
    thumbnail: "/images/showreel-cinema.jpg",
    thumbnailAlt: "Short-form video reel thumbnail placeholder",
    videoUrl: "",
    isPlaceholder: true,
  },
  {
    id: "youtube-longform",
    title: "Narrative YouTube Edit",
    category: "YouTube Videos",
    description:
      "Long-form storytelling edit structured around clear visual chapters, seamless B-roll transitions, dialogue cleanup, and subtle motion emphasis.",
    role: "Long-Form Edit, Audio Cleanup & Color",
    tools: ["DaVinci Resolve"],
    aspectRatio: "16:9",
    thumbnail: "/images/showreel-cinema.jpg",
    thumbnailAlt: "Long-form YouTube editing thumbnail placeholder",
    videoUrl: "",
    isPlaceholder: true,
  },
  {
    id: "promo-campaign",
    title: "Brand & Campaign Promo",
    category: "Promotional Videos",
    description:
      "High-impact promotional piece designed to communicate a campaign message cleanly with punchy pacing, sound accents, and cohesive color grading.",
    role: "Editing, Color Grading & Pacing",
    tools: ["DaVinci Resolve", "CapCut"],
    aspectRatio: "16:9",
    thumbnail: "/images/showreel-event.jpg",
    thumbnailAlt: "Promotional video campaign thumbnail placeholder",
    videoUrl: "",
    isPlaceholder: true,
  },
  {
    id: "event-aftermovie",
    title: "Campus Event Film",
    category: "Event Films",
    description:
      "Atmospheric event recap capturing stage energy, speaker moments, and crowd reactions—cut to music with anamorphic color treatment.",
    role: "Video Editor & Visual Storyteller",
    tools: ["DaVinci Resolve"],
    aspectRatio: "16:9",
    thumbnail: "/images/showreel-event.jpg",
    thumbnailAlt: "Event film thumbnail placeholder",
    videoUrl: "",
    isPlaceholder: true,
  },
  {
    id: "creative-edit-study",
    title: "Visual Rhythm & Grade Study",
    category: "Creative Edits",
    description:
      "Experimental storytelling cut focused on match-cuts, atmospheric sound design, and moody tonal grading built from scratch.",
    role: "Direction, Edit, Sound & Grade",
    tools: ["DaVinci Resolve"],
    aspectRatio: "16:9",
    thumbnail: "/images/showreel-cinema.jpg",
    thumbnailAlt: "Creative edit and color grading thumbnail placeholder",
    videoUrl: "",
    isPlaceholder: true,
  },
];
