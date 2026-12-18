import { siteConfig } from "@/config";

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-zinc-950/60 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <div className="flex items-center gap-2 font-mono">
          <span className="text-zinc-300 font-semibold">{siteConfig.name}</span>
          <span>•</span>
          <span>Developer &amp; Visual Storyteller</span>
        </div>

        <div className="flex items-center gap-5 font-mono">
          <a href="#top" className="hover:text-zinc-200 transition-colors">
            Back to top
          </a>
          <span>© 2026 {siteConfig.name}</span>
        </div>
      </div>
    </footer>
  );
}
