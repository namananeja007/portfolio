"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Film,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./SocialIcons";
import { siteConfig } from "@/config";

export function HeroSection() {
  const socialItems = [
    {
      label: "GitHub",
      href: siteConfig.social.githubUrl,
      icon: GitHubIcon,
    },
    {
      label: "LinkedIn",
      href: siteConfig.social.linkedinUrl,
      icon: LinkedInIcon,
    },
    {
      label: "Instagram",
      href: siteConfig.social.instagramUrl,
      icon: InstagramIcon,
    },
  ];

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Ambient Editorial Studio Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-studio-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-code/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-24 h-[440px] w-[440px] rounded-full bg-cinema/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl w-full px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Editorial Copy */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.03] px-4 py-1.5 text-xs text-zinc-300 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cinema opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cinema" />
              </span>
              <span className="font-mono tracking-wide text-[11px] uppercase text-zinc-300">
                {siteConfig.name} • {siteConfig.roleTitle}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-semibold tracking-tight text-foreground leading-[1.06]"
            >
              Building Digital{" "}
              <span className="text-code font-serif italic font-normal">
                Experiences.
              </span>
              <br />
              Creating Stories{" "}
              <span className="text-cinema font-serif italic font-normal">
                That Matter.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed"
            >
              {siteConfig.intro}
            </motion.p>

            {/* Dual Identity Pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="mt-6 flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-code/25 bg-code/10 px-3 py-1 text-xs font-mono text-sky-200">
                <Code2 className="h-3.5 w-3.5 text-code" />
                CS Student &amp; Software Dev
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-cinema/25 bg-cinema/10 px-3 py-1 text-xs font-mono text-amber-200">
                <Film className="h-3.5 w-3.5 text-cinema" />
                Video Editor &amp; Creator
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-mono text-zinc-300">
                <Sparkles className="h-3.5 w-3.5 text-zinc-400" />
                Scaler × IIT Madras
              </span>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-all duration-200 hover:bg-cinema hover:text-zinc-950 shadow-[0_0_30px_rgba(255,255,255,0.08)]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-foreground transition-all duration-200 hover:border-white/30 hover:bg-white/[0.07]"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </a>
            </motion.div>

            {/* Social Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-10 flex flex-wrap items-center gap-2.5 sm:gap-3 pt-6 border-t border-white/8 w-full max-w-md"
            >
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 mr-1 sm:mr-2">
                Connect
              </span>
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-all hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5 text-zinc-400 transition-colors group-hover:text-cinema" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column — Camera Viewfinder Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md">
              {/* Subtle dual-tone backdrop glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-[28px] bg-gradient-to-tr from-code/25 via-white/10 to-cinema/30 opacity-60 blur-xl"
              />

              <div className="relative rounded-[24px] border border-white/12 bg-surface p-3 shadow-2xl">
                {/* Cinema Viewfinder Top Bar */}
                <div className="mb-2.5 flex items-center justify-between px-2 font-mono text-[10px] tracking-widest uppercase text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                    REC • 24FPS
                  </span>
                  <span>DEV // CREATOR</span>
                </div>

                {/* Portrait Image Container */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-zinc-900">
                  <Image
                    src={siteConfig.portraitImage}
                    alt={siteConfig.portraitAlt}
                    fill
                    priority
                    sizes="(max-width: 768px) 92vw, 420px"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />

                  {/* Subtle Dark Editorial Vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/15 to-transparent"
                  />

                  {/* Viewfinder Corner Reticles */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4"
                  >
                    <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-white/40" />
                    <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-white/40" />
                    <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-white/40" />
                    <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-white/40" />
                  </div>

                  {/* Bottom Caption inside Frame */}
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-cinema">
                        Naman Aneja
                      </p>
                      <p className="text-sm font-medium text-zinc-100">
                        Code in one hand. Camera in the other.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Viewfinder Telemetry Bar */}
                <div className="mt-2.5 flex items-center justify-between px-2 font-mono text-[10px] text-zinc-500">
                  <span>ISO 400 • f/1.8</span>
                  <span className="text-zinc-400">SCALER × IITM</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
