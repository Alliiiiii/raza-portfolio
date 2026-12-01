import { Mail, Download, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";

const nav = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <a href="#top" className="font-mono text-sm font-semibold text-accent">
            raza.ali<span className="text-accent2">()</span>
          </a>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Cybersecurity student &amp; offensive-security practitioner. Building safer systems through testing,
            detection and automation.
          </p>
          <p className="mt-3 flex items-center gap-2 font-mono text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Hyderabad, Pakistan · Open to remote
          </p>
        </div>
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">Navigate</p>
          <ul className="space-y-2">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-muted transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">Connect</p>
          <div className="flex gap-3">
            <a href="https://github.com/Alliiiiii" target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-white/10 p-2.5 text-muted transition hover:border-accent/50 hover:text-white">
              <GithubIcon size={16} />
            </a>
            <a href="https://www.linkedin.com/in/raza-ali-a33135266" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-white/10 p-2.5 text-muted transition hover:border-accent/50 hover:text-white">
              <LinkedinIcon size={16} />
            </a>
            <a href="mailto:razaalilashari12@gmail.com" aria-label="Email" className="rounded-full border border-white/10 p-2.5 text-muted transition hover:border-accent/50 hover:text-white">
              <Mail size={16} />
            </a>
            <a href="/Raza_Ali_Resume.pdf" download="Raza_Ali_Resume.pdf" aria-label="Download resume" className="rounded-full border border-white/10 p-2.5 text-muted transition hover:border-accent/50 hover:text-white">
              <Download size={16} />
            </a>
          </div>
          <a href="#top" className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted transition hover:text-accent">
            Back to top <ArrowUp size={13} />
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-white/5 px-6 pt-6 text-center text-xs text-muted">
        © 2026 Raza Ali · Built with Next.js, Tailwind &amp; Framer Motion
      </div>
    </footer>
  );
}
