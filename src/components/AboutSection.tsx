"use client";

import { GraduationCap, Cpu, Clapperboard, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config";
import { SectionHeader } from "./SectionHeader";
import { FadeReveal } from "./MotionProvider";

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32 border-t border-white/8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Two disciplines,"
          accentWord="one creative mindset."
          description={siteConfig.aboutLead}
          accentTone="cinema"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Narrative Bio */}
          <FadeReveal className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-surface p-6 sm:p-8 space-y-5">
              {siteConfig.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg text-zinc-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              {/* Dual Craft Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/8">
                <div className="rounded-xl border border-code/15 bg-code/[0.04] p-4">
                  <div className="flex items-center gap-2 text-code font-mono text-xs uppercase tracking-wider mb-2">
                    <Cpu className="h-4 w-4" />
                    <span>Engineering Mind</span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Structured problem solving across software engineering, backend
                    architecture, and applied AI/ML systems.
                  </p>
                </div>

                <div className="rounded-xl border border-cinema/15 bg-cinema/[0.04] p-4">
                  <div className="flex items-center gap-2 text-cinema font-mono text-xs uppercase tracking-wider mb-2">
                    <Clapperboard className="h-4 w-4" />
                    <span>Storyteller Eye</span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Pacing, color grading, sound design, and visual narrative
                    designed to hold attention and evoke feeling.
                  </p>
                </div>
              </div>
            </div>

            {/* Interests */}
            <div className="rounded-2xl border border-white/10 bg-surface/60 p-6">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3.5">
                Core Interests &amp; Explorations
              </p>
              <div className="flex flex-wrap gap-2">
                {siteConfig.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-cinema/40 hover:text-white"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </FadeReveal>

          {/* Education Cards */}
          <div className="lg:col-span-5 space-y-4">
            {siteConfig.education.map((edu, index) => (
              <FadeReveal key={edu.id} delay={index * 0.1}>
                <div className="group relative rounded-2xl border border-white/10 bg-surface p-6 transition-all duration-300 hover:border-white/20 hover:bg-surface-elevated">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200 group-hover:border-code/40 group-hover:text-code transition-colors">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      {edu.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-300">
                    {edu.program}
                  </p>
                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                    {edu.focus}
                  </p>
                </div>
              </FadeReveal>
            ))}

            <FadeReveal delay={0.2}>
              <a
                href="#showreel"
                className="group flex items-center justify-between rounded-2xl border border-cinema/25 bg-gradient-to-r from-cinema/10 via-surface to-surface p-5 transition-all hover:border-cinema/50"
              >
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-cinema">
                    Creative Practice
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-200">
                    Watch the Showreel &amp; Editing Gallery
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-cinema transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </FadeReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
