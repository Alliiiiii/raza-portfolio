"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mail, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";

const links = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certs", href: "#certs" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl"
      >
        <a href="#top" className="font-mono text-sm font-semibold text-accent">
          raza.ali<span className="text-accent2">()</span>
        </a>
        <ul className="hidden items-center gap-5 md:flex">
          {links.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative text-[13px] transition hover:text-white ${isActive ? "text-white" : "text-muted"}`}
                >
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1.5 left-0 right-0 h-px bg-accent"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="hidden items-center gap-3 md:flex">
          <a href="https://github.com/Alliiiiii" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted transition hover:text-white">
            <GithubIcon size={18} />
          </a>
          <a href="https://www.linkedin.com/in/raza-ali-a33135266" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted transition hover:text-white">
            <LinkedinIcon size={18} />
          </a>
          <a href="mailto:razaalilashari12@gmail.com" aria-label="Email" className="text-muted transition hover:text-white">
            <Mail size={18} />
          </a>
          <a
            href="/Raza_Ali_Resume.pdf"
            download="Raza_Ali_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent to-accent2 px-4 py-2 text-xs font-semibold text-black transition hover:shadow-lg hover:shadow-accent/30"
          >
            <Download size={14} /> Resume
          </a>
        </div>
        <button onClick={() => setOpen((v) => !v)} className="text-white md:hidden" aria-label="Menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-surface/90 p-4 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a onClick={() => setOpen(false)} href={l.href} className="block text-sm text-muted transition hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  onClick={() => setOpen(false)}
                  href="/Raza_Ali_Resume.pdf"
                  download="Raza_Ali_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent2 px-4 py-2 text-xs font-semibold text-black"
                >
                  <Download size={14} /> Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
