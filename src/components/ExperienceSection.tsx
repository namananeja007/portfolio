"use client";

import { Briefcase, CheckCircle2, Megaphone, Film } from "lucide-react";
import { experiences } from "@/config";
import { SectionHeader } from "./SectionHeader";
import { FadeReveal } from "./MotionProvider";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 border-t border-white/8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="05"
          eyebrow="Experience & Contributions"
          title="Creative teams &"
          accentWord="real-world production."
          description="Hands-on media production, event promotions, social media strategy, and creative campaigns."
          accentTone="cinema"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {experiences.map((exp, index) => {
            const Icon =
              exp.domain === "Media & Video" ? Film : Megaphone;

            return (
              <FadeReveal key={exp.id} delay={index * 0.1}>
                <article className="group h-full rounded-3xl border border-white/10 bg-surface p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-white/20 hover:bg-surface-elevated">
                  <div>
                    <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/8">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cinema/25 bg-cinema/10 text-cinema">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-foreground">
                            {exp.organization}
                          </h3>
                          <p className="text-sm font-medium text-amber-200/90">
                            {exp.role}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        <Briefcase className="h-3 w-3 text-zinc-500" />
                        {exp.domain}
                      </span>
                    </div>

                    <p className="mt-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {exp.summary}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {exp.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm text-zinc-400 leading-relaxed"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cinema/80" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/8 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={`${exp.id}-${tag}`}
                        className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </FadeReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
