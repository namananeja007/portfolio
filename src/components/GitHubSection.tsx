"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  Activity,
  ArrowUpRight,
  GitBranch,
  GitCommitHorizontal,
  Loader2,
  Search,
  Star,
} from "lucide-react";
import { GitHubIcon } from "./SocialIcons";
import { siteConfig } from "@/config";
import { SectionHeader } from "./SectionHeader";
import { FadeReveal } from "./MotionProvider";

interface GitHubUser {
  login: string;
  name: string | null;
  avatarUrl: string;
  url: string;
  bio: string | null;
  publicRepos: number;
  followers: number;
  location: string | null;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
}

interface GitHubEvent {
  id: string;
  type: string;
  repo: string;
  createdAt: string;
}

interface GitHubPayload {
  user: GitHubUser;
  repos: GitHubRepo[];
  events: GitHubEvent[];
}

function formatEventLabel(type: string): string {
  switch (type) {
    case "PushEvent":
      return "Pushed commits to";
    case "CreateEvent":
      return "Created branch or repo in";
    case "PullRequestEvent":
      return "Opened/updated PR in";
    case "IssuesEvent":
      return "Updated issue in";
    case "WatchEvent":
      return "Starred";
    case "ForkEvent":
      return "Forked";
    default:
      return "Activity in";
  }
}

function formatRelativeDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function GitHubSection() {
  const configuredHandle = siteConfig.social.githubUsername.trim();
  const [inputHandle, setInputHandle] = useState(configuredHandle);
  const [activeHandle, setActiveHandle] = useState(configuredHandle);
  const [data, setData] = useState<GitHubPayload | null>(null);
  const [loading, setLoading] = useState(Boolean(configuredHandle));
  const [error, setError] = useState<string | null>(null);

  const loadGitHub = useCallback(async (handle: string) => {
    const clean = handle.trim();
    if (!clean) {
      setData(null);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `/api/github?username=${encodeURIComponent(clean)}`
      );
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Could not load GitHub profile.");
        setData(null);
      } else {
        setData(json as GitHubPayload);
        setActiveHandle(clean);
      }
    } catch {
      setError("Network error while contacting GitHub.");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!configuredHandle) return;
    let cancelled = false;

    fetch(`/api/github?username=${encodeURIComponent(configuredHandle)}`)
      .then(async (res) => {
        const json = await res.json();
        if (cancelled) return;
        if (!res.ok) {
          setError(json.error || "Could not load GitHub profile.");
          setData(null);
        } else {
          setData(json as GitHubPayload);
          setActiveHandle(configuredHandle);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Network error while contacting GitHub.");
          setData(null);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [configuredHandle]);

  const handlePreviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadGitHub(inputHandle);
  };

  return (
    <section
      id="github"
      className="relative py-24 sm:py-32 border-t border-white/8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            index="06"
            eyebrow="GitHub & Open Source"
            title="Public code &"
            accentWord="live activity."
            description="Direct GitHub integration fetching real public repositories and recent activity—zero mocked metrics."
            accentTone="code"
          />

          <FadeReveal className="md:mb-16">
            <a
              href={data?.user.url || siteConfig.social.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-code/50 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4 text-code" />
              <span>
                {data ? `@${data.user.login}` : "GitHub Profile"}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
            </a>
          </FadeReveal>
        </div>

        {/* Interactive Handle Loader if not yet set in config */}
        {!configuredHandle && (
          <FadeReveal className="mb-8">
            <form
              onSubmit={handlePreviewSubmit}
              className="rounded-2xl border border-code/20 bg-code/[0.04] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Connect Your GitHub Username
                </p>
                <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                  Set{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sky-200">
                    githubUsername
                  </code>{" "}
                  in{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-zinc-200">
                    src/config/site.ts
                  </code>{" "}
                  for automatic loading, or preview any public handle live right
                  here:
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500" />
                  <input
                    type="text"
                    value={inputHandle}
                    onChange={(e) => setInputHandle(e.target.value)}
                    placeholder="github-username"
                    aria-label="GitHub username"
                    className="w-48 sm:w-56 rounded-full border border-white/15 bg-zinc-950 pl-9 pr-4 py-2 text-xs font-mono text-foreground placeholder:text-zinc-600 focus:border-code focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading || !inputHandle.trim()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-code px-4 py-2 text-xs font-semibold text-zinc-950 transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : null}
                  <span>Load</span>
                </button>
              </div>
            </form>
          </FadeReveal>
        )}

        {/* Loading State */}
        {loading && (
          <div className="rounded-3xl border border-white/10 bg-surface p-12 flex flex-col items-center justify-center text-center">
            <Loader2 className="h-7 w-7 animate-spin text-code mb-3" />
            <p className="text-sm font-mono text-zinc-400">
              Fetching live GitHub repositories for @{inputHandle || activeHandle}...
            </p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-3xl border border-red-500/25 bg-red-500/[0.04] p-6 text-sm text-red-200">
            {error}
          </div>
        )}

        {/* Empty Unconfigured State */}
        {!loading && !error && !data && (
          <FadeReveal>
            <div className="rounded-3xl border border-white/10 bg-surface p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2 space-y-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-code">
                  <Activity className="h-3.5 w-3.5" />
                  Ready for Live Sync
                </span>
                <h3 className="text-xl font-semibold text-foreground">
                  Public Repositories &amp; Contribution Feed
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-xl">
                  Once your GitHub handle is configured in{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
                    src/config/site.ts
                  </code>
                  , this section automatically displays your profile bio, public
                  repository cards, primary languages, star counts, and recent
                  commit activity.
                </p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-5 font-mono text-xs text-zinc-400 space-y-2">
                <p className="text-zinc-300">{"// src/config/site.ts"}</p>
                <p>
                  githubUsername:{" "}
                  <span className="text-sky-300">&quot;your-handle&quot;</span>
                </p>
                <p>
                  githubUrl:{" "}
                  <span className="text-sky-300">
                    &quot;https://github.com/your-handle&quot;
                  </span>
                </p>
              </div>
            </div>
          </FadeReveal>
        )}

        {/* Live GitHub Data */}
        {!loading && data && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Profile & Recent Activity */}
            <div className="lg:col-span-4 space-y-6">
              <FadeReveal className="rounded-3xl border border-white/10 bg-surface p-6">
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full border border-white/15">
                    <Image
                      src={data.user.avatarUrl}
                      alt={`${data.user.login} GitHub avatar`}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {data.user.name || data.user.login}
                    </h3>
                    <p className="text-xs font-mono text-code">
                      @{data.user.login}
                    </p>
                  </div>
                </div>

                {data.user.bio ? (
                  <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                    {data.user.bio}
                  </p>
                ) : null}

                <div className="mt-5 grid grid-cols-2 gap-3 pt-5 border-t border-white/8">
                  <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                      Public Repos
                    </p>
                    <p className="mt-1 text-xl font-semibold text-foreground">
                      {data.user.publicRepos}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                      Followers
                    </p>
                    <p className="mt-1 text-xl font-semibold text-foreground">
                      {data.user.followers}
                    </p>
                  </div>
                </div>
              </FadeReveal>

              {/* Recent Public Events */}
              <FadeReveal
                delay={0.08}
                className="rounded-3xl border border-white/10 bg-surface p-6"
              >
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 mb-4">
                  <GitCommitHorizontal className="h-4 w-4 text-code" />
                  <span>Recent Public Activity</span>
                </div>

                {data.events.length === 0 ? (
                  <p className="text-xs text-zinc-500">
                    No recent public events found.
                  </p>
                ) : (
                  <ul className="space-y-3">
                    {data.events.map((ev) => (
                      <li
                        key={ev.id}
                        className="border-l border-white/10 pl-3 text-xs"
                      >
                        <p className="text-zinc-300">
                          {formatEventLabel(ev.type)}{" "}
                          <span className="font-mono text-sky-300">
                            {ev.repo}
                          </span>
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-zinc-500">
                          {formatRelativeDate(ev.createdAt)}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </FadeReveal>
            </div>

            {/* Repository Grid */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.repos.map((repo, idx) => (
                  <FadeReveal key={repo.id} delay={idx * 0.05}>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group h-full flex flex-col justify-between rounded-2xl border border-white/10 bg-surface p-5 transition-all hover:border-code/40 hover:bg-surface-elevated"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-base font-semibold text-foreground group-hover:text-sky-200 transition-colors break-all">
                            {repo.name}
                          </h4>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 group-hover:text-code" />
                        </div>
                        <p className="mt-2 text-xs text-zinc-400 leading-relaxed line-clamp-3">
                          {repo.description || "No repository description provided."}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-white/8 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                        <span>{repo.language || "Code"}</span>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3 text-cinema" />
                            {repo.stars}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitBranch className="h-3 w-3" />
                            {repo.forks}
                          </span>
                        </div>
                      </div>
                    </a>
                  </FadeReveal>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
