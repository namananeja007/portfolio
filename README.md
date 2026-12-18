# Naman Aneja — Personal Portfolio

A dark-mode, editorial personal portfolio for **Naman Aneja — Developer, Video Editor & Content Creator**, built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Designed to communicate two identities equally well:
- **Software & AI/ML Developer** (Scaler School of Technology & IIT Madras BS Data Science)
- **Video Editor & Visual Storyteller** (Short-form Reels, Long-form YouTube, Podcasts, Color Grading, Sound Design)

---

## Architecture & Editable Configuration

All personal information, skills, projects, video showreel entries, and experience are centralized in typed configuration files under `src/config/`:

- `src/config/site.ts` — Name, headline, bio, education, email, social links (`githubUsername`, `githubUrl`, `linkedinUrl`, `instagramUrl`), and portrait image path.
- `src/config/skills.ts` — Technical skills (Python, Java, JavaScript, TypeScript, React, Node.js, HTML, CSS, SQL, MongoDB, Git, AI/ML & Backend focus areas) and Creative skills (Reels/Shorts, YouTube, Podcasts, Color Grading, Sound Design, Storytelling, CapCut & DaVinci Resolve).
- `src/config/projects.ts` — Featured software project cards (`title`, `tagline`, `description`, `techStack`, `screenshot`, `githubUrl`, `liveUrl`, `isTemplateSlot`).
- `src/config/videos.ts` — Creative Portfolio / Showreel items across `Reels`, `YouTube Videos`, `Promotional Videos`, `Event Films`, and `Creative Edits` with `videoUrl` support for YouTube, Vimeo, or direct `.mp4` files.
- `src/config/experience.ts` — Genuine experience entries (**Studio 404** and **ASCENT**).

---

## Getting Started

### Prerequisites
- Node.js 20+
- npm 10+

### Installation & Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Optional: Live GitHub Integration

1. Open `src/config/site.ts` and set `social.githubUsername` to your GitHub handle (for example, `"namananeja"`), plus your full `githubUrl`, `linkedinUrl`, `instagramUrl`, and `email`.
2. Optionally set `GITHUB_TOKEN` in `.env.local` if you want higher GitHub REST API rate limits during local development or deployment.

### Production Build & Lint Check

```bash
npm run lint
npm run build
npm run start
```

---

## Deployment (Vercel Recommended)

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/).
3. Framework preset is automatically detected as **Next.js**.
4. (Optional) Add `GITHUB_TOKEN` under **Project Settings → Environment Variables** if you want authenticated GitHub API requests.
5. Click **Deploy**.
