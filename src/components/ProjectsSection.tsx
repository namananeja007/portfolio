"use client";

import Image from "next/image";
import { ArrowUpRight, FolderGit2, Globe, SlidersHorizontal } from "lucide-react";
import { projects } from "@/config";
import { SectionHeader } from "./SectionHeader";
import { FadeReveal } from "./MotionProvider";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 border-t border-white/8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <SectionHeader
            index="03"
            eyebrow="Featured Projects"
            title="Products & systems"
            accentWord="built with intent."
            description="Selected software engineering and AI/ML projects. All project cards are driven by an editable configuration file—no fabricated work."
            accentTone="code"
          />

          <FadeReveal className="md:mb-16">
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-surface px-3.5 py-2 text-xs font-mono text-zinc-400">
              <SlidersHorizontal className="h-3.5 w-3.5 text-code" />
              <span>Edit in src/config/projects.ts</span>
            </div>
          </FadeReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <FadeReveal key={project.id} delay={index * 0.1}>
              <article className="group h-full flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface transition-all duration-300 hover:border-white/20 hover:bg-surface-elevated">
                {/* Project Screenshot */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/8 bg-zinc-900">
                  <Image
                    src={project.screenshot}
                    alt={project.screenshotAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-zinc-950/80 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-200 backdrop-blur-md">
                      {project.category}
                    </span>

                    {project.isTemplateSlot ? (
                      <span className="rounded-full border border-code/35 bg-zinc-950/85 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-sky-300 backdrop-blur-md">
                        Editable Slot
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Project Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-mono text-zinc-500">
                      {project.tagline}
                    </p>
                    <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={`${project.id}-${tech}`}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="mt-7 pt-5 border-t border-white/8 flex flex-wrap items-center gap-3">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 text-code" />
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.02] px-4 py-2 text-xs font-mono text-zinc-500">
                        <FolderGit2 className="h-3.5 w-3.5" />
                        <span>GitHub URL Pending</span>
                      </span>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background transition-colors hover:bg-code hover:text-zinc-950"
                      >
                        <Globe className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.02] px-4 py-2 text-xs font-mono text-zinc-500">
                        <Globe className="h-3.5 w-3.5" />
                        <span>Live Demo Pending</span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </FadeReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
