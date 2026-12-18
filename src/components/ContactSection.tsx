"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
} from "lucide-react";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./SocialIcons";
import { siteConfig } from "@/config";
import { SectionHeader } from "./SectionHeader";
import { FadeReveal } from "./MotionProvider";

const COLLAB_TYPES = [
  "Software / AI-ML Project",
  "Video Editing / Showreel",
  "Full Creative + Tech Collaboration",
] as const;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [collabType, setCollabType] =
    useState<(typeof COLLAB_TYPES)[number]>("Software / AI-ML Project");
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  const mailtoHref = (() => {
    const subject = encodeURIComponent(
      `[${collabType}] Inquiry${senderName.trim() ? ` from ${senderName.trim()}` : ""}`
    );
    const body = encodeURIComponent(
      message.trim() ||
        `Hi Naman,\n\nI'd love to discuss a ${collabType.toLowerCase()} collaboration with you.`
    );
    return `mailto:${siteConfig.social.email}?subject=${subject}&body=${body}`;
  })();

  const socialChannels = [
    {
      label: "Email",
      value: siteConfig.social.email,
      href: `mailto:${siteConfig.social.email}`,
      icon: Mail,
    },
    {
      label: "LinkedIn",
      value: "Connect professionally",
      href: siteConfig.social.linkedinUrl,
      icon: LinkedInIcon,
    },
    {
      label: "GitHub",
      value: siteConfig.social.githubUsername
        ? `@${siteConfig.social.githubUsername}`
        : "Explore repositories",
      href: siteConfig.social.githubUrl,
      icon: GitHubIcon,
    },
    {
      label: "Instagram",
      value: "Reels & visual stories",
      href: siteConfig.social.instagramUrl,
      icon: InstagramIcon,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 border-t border-white/8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-cinema/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="07"
          eyebrow="Contact & Collaboration"
          title="Let's build or craft"
          accentWord="something memorable."
          description="Available for software engineering opportunities, freelance video editing, content creation, and interdisciplinary collaborations."
          accentTone="cinema"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels */}
          <FadeReveal className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-7">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                Direct Email
              </p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${siteConfig.social.email}`}
                  className="text-lg sm:text-xl font-semibold text-foreground hover:text-cinema transition-colors break-all"
                >
                  {siteConfig.social.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-mono text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-3 text-xs text-zinc-400">
                {siteConfig.availabilityLabel}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {socialChannels.slice(1).map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-surface px-5 py-4 transition-all hover:border-white/25 hover:bg-surface-elevated"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 group-hover:border-cinema/40 group-hover:text-cinema transition-colors">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {channel.label}
                        </p>
                        <p className="text-xs text-zinc-400">{channel.value}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                  </a>
                );
              })}
            </div>
          </FadeReveal>

          {/* Interactive Inquiry Composer */}
          <FadeReveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-foreground">
                Start a Collaboration Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">
                Select what you&apos;re looking to build or edit, draft a quick
                note, and launch your email client pre-filled.
              </p>

              {/* Focus Selector */}
              <div className="mt-6">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                  Project Focus
                </p>
                <div className="flex flex-wrap gap-2">
                  {COLLAB_TYPES.map((type) => {
                    const active = collabType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setCollabType(type)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                          active
                            ? "bg-cinema text-zinc-950 font-semibold"
                            : "border border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/25"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Aarav Sharma / Studio Name"
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-4 py-3 text-sm text-foreground placeholder:text-zinc-600 focus:border-cinema focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Brief or Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick overview of the software product, video edit, timeline, or collaboration idea..."
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-4 py-3 text-sm text-foreground placeholder:text-zinc-600 focus:border-cinema focus:outline-none resize-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/8">
                <p className="text-xs font-mono text-zinc-500">
                  Opens your default email client directly
                </p>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-all hover:bg-cinema hover:text-zinc-950"
                >
                  <Send className="h-4 w-4" />
                  <span>Compose Email</span>
                </a>
              </div>
            </div>
          </FadeReveal>
        </div>
      </div>
    </section>
  );
}
