"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  X,
  Film,
  SlidersHorizontal,
  ExternalLink,
  Video,
} from "lucide-react";
import {
  showreelVideos,
  VIDEO_CATEGORIES,
  type VideoFilterCategory,
  type VideoItem,
} from "@/config";
import { SectionHeader } from "./SectionHeader";
import { FadeReveal } from "./MotionProvider";

function getEmbedUrl(url: string): { type: "iframe" | "video" | "none"; src: string } {
  const trimmed = url.trim();
  if (!trimmed) return { type: "none", src: "" };

  // YouTube standard or shortened URL
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch?.[1]) {
    return {
      type: "iframe",
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  // Vimeo URL
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return {
      type: "iframe",
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  // Direct video file or relative public path
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed) || trimmed.startsWith("/")) {
    return { type: "video", src: trimmed };
  }

  // Generic embeddable URL fallback
  return { type: "iframe", src: trimmed };
}

export function ShowreelSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<VideoFilterCategory>("All");
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const filteredVideos = useMemo(() => {
    if (selectedCategory === "All") return showreelVideos;
    return showreelVideos.filter((v) => v.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  const activeMedia = activeVideo ? getEmbedUrl(activeVideo.videoUrl) : null;

  return (
    <section
      id="showreel"
      className="relative py-24 sm:py-32 border-t border-white/8 overflow-hidden"
    >
      {/* Subtle Warm Cinema Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 h-[320px] w-[720px] rounded-full bg-cinema/[0.06] blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            index="04"
            eyebrow="Creative Portfolio / Showreel"
            title="Cinematic edits &"
            accentWord="visual storytelling."
            description="A curated showcase across short-form reels, long-form YouTube edits, promotional campaigns, event films, and experimental cuts."
            accentTone="cinema"
          />

          <FadeReveal className="md:mb-16">
            <div className="inline-flex items-center gap-2 rounded-xl border border-cinema/20 bg-cinema/[0.05] px-3.5 py-2 text-xs font-mono text-amber-200/90">
              <SlidersHorizontal className="h-3.5 w-3.5 text-cinema" />
              <span>Add video URLs in src/config/videos.ts</span>
            </div>
          </FadeReveal>
        </div>

        {/* Category Filter Bar */}
        <FadeReveal className="mb-10">
          <div
            role="tablist"
            aria-label="Filter editing work by category"
            className="flex flex-wrap gap-2"
          >
            {VIDEO_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    isSelected
                      ? "text-zinc-950"
                      : "border border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="showreel-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-cinema"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </FadeReveal>

        {/* Video Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredVideos.map((video) => (
              <motion.article
                key={video.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface transition-colors duration-300 hover:border-cinema/35"
              >
                {/* Thumbnail & Play Trigger */}
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`Preview ${video.title}`}
                  className="relative aspect-video w-full overflow-hidden bg-zinc-950 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cinema"
                >
                  <Image
                    src={video.thumbnail}
                    alt={video.thumbnailAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/30 to-zinc-950/20 transition-opacity group-hover:opacity-90"
                  />

                  {/* Top Cinema Metadata */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-zinc-950/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-amber-200 backdrop-blur-md">
                      {video.category}
                    </span>
                    <span className="rounded-md border border-white/15 bg-zinc-950/80 px-2 py-0.5 font-mono text-[10px] text-zinc-300 backdrop-blur-md">
                      {video.aspectRatio}
                    </span>
                  </div>

                  {/* Center Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-zinc-950/75 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-cinema group-hover:bg-cinema group-hover:text-zinc-950">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </span>
                  </div>

                  {/* Bottom Status */}
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between font-mono text-[10px] text-zinc-400">
                    <span>{video.role}</span>
                    <span>
                      {video.videoUrl ? "READY TO PLAY" : "URL PLACEHOLDER"}
                    </span>
                  </div>
                </button>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-amber-100 transition-colors">
                      {video.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                      {video.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/8 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {video.tools.map((tool) => (
                        <span
                          key={`${video.id}-${tool}`}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveVideo(video)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-cinema hover:text-amber-200 transition-colors"
                    >
                      <span>{video.videoUrl ? "Watch" : "Inspect"}</span>
                      <Film className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Cinema Playback Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-md"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-surface shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-cinema/30 bg-cinema/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-cinema">
                    {activeVideo.category}
                  </span>
                  <h3
                    id="video-modal-title"
                    className="text-base sm:text-lg font-semibold text-foreground"
                  >
                    {activeVideo.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Player Stage */}
              <div className="relative aspect-video w-full bg-zinc-950">
                {activeMedia?.type === "iframe" ? (
                  <iframe
                    src={activeMedia.src}
                    title={activeVideo.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : activeMedia?.type === "video" ? (
                  <video
                    src={activeMedia.src}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <Image
                      src={activeVideo.thumbnail}
                      alt={activeVideo.thumbnailAlt}
                      fill
                      className="object-cover opacity-25"
                    />
                    <div className="relative z-10 max-w-md rounded-2xl border border-white/12 bg-zinc-950/85 p-6 backdrop-blur-md">
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-cinema/30 bg-cinema/10 text-cinema">
                        <Video className="h-5 w-5" />
                      </div>
                      <p className="text-sm font-semibold text-foreground">
                        Video URL Placeholder
                      </p>
                      <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                        Paste a YouTube, Vimeo, or direct MP4 URL into{" "}
                        <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-amber-200">
                          videoUrl
                        </code>{" "}
                        for{" "}
                        <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-zinc-200">
                          {activeVideo.id}
                        </code>{" "}
                        inside{" "}
                        <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-zinc-200">
                          src/config/videos.ts
                        </code>{" "}
                        to enable live playback here.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5 border-t border-white/10">
                <div>
                  <p className="text-sm text-zinc-300">
                    {activeVideo.description}
                  </p>
                  <p className="mt-1.5 text-xs font-mono text-zinc-500">
                    Role: {activeVideo.role} • Tools:{" "}
                    {activeVideo.tools.join(", ")}
                  </p>
                </div>

                {activeVideo.videoUrl ? (
                  <a
                    href={activeVideo.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-200 hover:bg-white/10"
                  >
                    <span>Open Source</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
