"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";

const Scene3D = dynamic(() => import("@/components/Scene3D"), { ssr: false, loading: () => null });

const roles = ["Penetration Tester", "SOC Analyst", "Security Automation", "Cybersecurity Student"];

const terminal = [
  { prompt: "$ whoami", out: "raza.ali — cybersecurity student @ uos" },
  { prompt: "$ nmap -sV --script vuln target", out: "3 hosts up · 12 services · 2 vulns found" },
  { prompt: "$ wazuh active-response --block 185.x", out: "threat contained ✓ audit logged" },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = deleting ? 35 : 75;
    const timer = setTimeout(() => {
      if (!deleting) {
        if (text.length < current.length) setText(current.slice(0, text.length + 1));
        else setTimeout(() => setDeleting(true), 1400);
      } else {
        if (text.length > 0) setText(current.slice(0, text.length - 1));
        else {
          setDeleting(false);
          setRoleIndex((i) => (i + 1) % roles.length);
        }
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 bg-grid-glow" />
      <div className="aurora absolute -left-40 top-1/4 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
      <div className="aurora absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-accent2/20 blur-3xl" />
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 font-mono text-xs text-accent"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Open to cybersecurity roles
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mb-3 font-mono text-sm text-accent"
          >
            &gt; hello, world. I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl"
          >
            Raza <span className="glow-text">Ali</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 flex flex-wrap items-center gap-2 text-xl text-muted sm:text-2xl"
          >
            <span className="text-white">I&apos;m a</span>
            <span className="font-mono text-accent">{text}</span>
            <span className="h-6 w-0.5 animate-pulse bg-accent" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted"
          >
            Cybersecurity student at the <span className="text-white">University of Sindh</span>, currently interning
            under the <span className="font-semibold text-white">SEDF</span> program. I test web applications for
            OWASP Top 10 flaws, hunt threats with Wazuh &amp; Splunk, and build automation that contains incidents.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent2 px-6 py-3 text-sm font-semibold text-black transition hover:shadow-lg hover:shadow-accent/30"
            >
              View Projects <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </a>
            <a
              href="/Raza_Ali_Resume.pdf"
              download="Raza_Ali_Resume.pdf"
              className="group inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/5 px-6 py-3 text-sm font-semibold text-accent transition hover:bg-accent/10 hover:shadow-lg hover:shadow-accent/20"
            >
              <Download size={16} className="transition group-hover:translate-y-0.5" /> Download Resume
            </a>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/Alliiiiii"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-white/10 p-3 text-muted transition hover:border-accent/50 hover:text-white"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/raza-ali-a33135266"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-white/10 p-3 text-muted transition hover:border-accent/50 hover:text-white"
              >
                <LinkedinIcon size={16} />
              </a>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-6 flex items-center gap-2 font-mono text-xs text-muted"
          >
            <MapPin size={13} className="text-accent" /> Hyderabad, Pakistan · Remote-friendly
          </motion.p>
        </div>

        <div className="relative hidden lg:block">
          <div className="absolute inset-0 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative h-[380px] w-full">
            <Scene3D />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="scanline relative mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#070b12]/90 p-4 font-mono text-[11px] shadow-2xl shadow-accent/5 backdrop-blur"
          >
            <div className="mb-3 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
              <span className="ml-2 text-muted">raza@kali:~</span>
            </div>
            <div className="space-y-1.5">
              {terminal.map((line, i) => (
                <motion.div
                  key={line.prompt}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + i * 0.35 }}
                >
                  <p className="text-accent">{line.prompt}</p>
                  <p className="pl-3 text-emerald-400/80">{line.out}</p>
                </motion.div>
              ))}
              <p className="text-accent">
                $ <span className="blink">▊</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
}
