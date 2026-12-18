"use client";

import { Code2, Film, Layers, Terminal, Wand2 } from "lucide-react";
import { technicalSkills, creativeSkills } from "@/config";
import { SectionHeader } from "./SectionHeader";
import { FadeReveal } from "./MotionProvider";

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 border-t border-white/8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="02"
          eyebrow="Capabilities"
          title="Technical craft &"
          accentWord="creative precision."
          description="Balanced fluency across software engineering fundamentals, AI/ML workflows, and post-production storytelling."
          accentTone="code"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Technical Skills Column */}
          <FadeReveal className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-code/25 bg-code/10 text-code">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      Technical Skills
                    </h3>
                    <p className="text-xs font-mono text-zinc-400">
                      Engineering, AI/ML &amp; Backend
                    </p>
                  </div>
                </div>
                <Terminal className="h-4 w-4 text-zinc-600" />
              </div>

              {/* Focus Areas */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {technicalSkills.focusAreas.map((area) => (
                  <div
                    key={area.title}
                    className="rounded-2xl border border-white/8 bg-white/[0.02] p-4"
                  >
                    <p className="text-sm font-semibold text-zinc-100">
                      {area.title}
                    </p>
                    <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Categorized Tech Stack */}
              <div className="mt-6 space-y-5">
                {technicalSkills.groups.map((group) => (
                  <div key={group.title}>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-2.5">
                      {group.title}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={`${group.title}-${skill}`}
                          className="rounded-lg border border-white/10 bg-zinc-900/90 px-3 py-1.5 text-xs font-mono text-zinc-200 transition-all hover:border-code/45 hover:text-sky-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/8 flex items-center justify-between text-xs font-mono text-zinc-500">
              <span>Core Stack ({technicalSkills.allCoreSkills.length} technologies)</span>
              <span className="text-code">SYSTEMS // AI-ML</span>
            </div>
          </FadeReveal>

          {/* Creative Skills Column */}
          <FadeReveal
            delay={0.1}
            className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cinema/25 bg-cinema/10 text-cinema">
                    <Film className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      Creative Skills
                    </h3>
                    <p className="text-xs font-mono text-zinc-400">
                      Post-Production, Color &amp; Storytelling
                    </p>
                  </div>
                </div>
                <Wand2 className="h-4 w-4 text-zinc-600" />
              </div>

              {/* Creative Capabilities Grid */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {creativeSkills.capabilities.map((cap) => (
                  <div
                    key={cap.title}
                    className="group rounded-2xl border border-white/8 bg-white/[0.02] p-4 transition-colors hover:border-cinema/30 hover:bg-cinema/[0.03]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <p className="text-sm font-semibold text-zinc-100">
                        {cap.title}
                      </p>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {cap.description}
                    </p>
                    <span className="mt-2.5 inline-block font-mono text-[10px] uppercase tracking-wider text-cinema/80">
                      {cap.tag}
                    </span>
                  </div>
                ))}
              </div>

              {/* Editing Tools */}
              <div className="mt-6 pt-5 border-t border-white/8">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-3">
                  <Layers className="h-3.5 w-3.5 text-cinema" />
                  <span>Primary Editing &amp; Grading Suite</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {creativeSkills.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="rounded-xl border border-cinema/20 bg-cinema/[0.05] px-4 py-3"
                    >
                      <p className="text-sm font-semibold text-amber-100">
                        {tool.name}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-400">{tool.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/8 flex items-center justify-between text-xs font-mono text-zinc-500">
              <span>Reels • YouTube • Podcasts • Film</span>
              <span className="text-cinema">COLOR // SOUND // PACE</span>
            </div>
          </FadeReveal>
        </div>
      </div>
    </section>
  );
}
