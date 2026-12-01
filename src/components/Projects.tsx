"use client";

import { motion } from "framer-motion";
import { ExternalLink, Shield, Radar, Workflow, Activity, Sparkles, Layout } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import SectionHeading from "@/components/SectionHeading";
import TiltCard from "@/components/TiltCard";

type Project = {
  title: string;
  desc: string;
  tags: string[];
  icon: typeof Shield;
  github: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    title: "SOAR Workflow Automation",
    desc: "Automated incident-response pipeline wiring Wazuh SIEM to custom Python playbooks and Wazuh Active Response — blocks malicious IPs, disables compromised accounts, and alerts via Slack/email with guardrails and audit logging.",
    tags: ["Python", "Wazuh", "Shuffle SOAR", "Splunk", "Linux"],
    icon: Workflow,
    github: "https://github.com/Alliiiiii/soar-workflow-automation",
    featured: true,
  },
  {
    title: "ReconSentinel",
    desc: "Modular async Python CLI for authorized web attack-surface reconnaissance — DNS/SPF/DMARC checks, TLS analysis, security headers, CORS misconfig and sensitive-path discovery with strict scope enforcement.",
    tags: ["Python", "asyncio", "DNS", "TLS", "CORS"],
    icon: Radar,
    github: "https://github.com/Alliiiiii/ReconSentinel",
  },
  {
    title: "PhishLens",
    desc: "Explainable, offline phishing-URL detector combining machine learning with heuristics. Ships a CLI + Python API, human-readable verdicts, Docker, CI and a 13-test suite — no data leaves the host.",
    tags: ["Python", "scikit-learn", "NumPy", "Docker", "CI"],
    icon: Shield,
    github: "https://github.com/Alliiiiii/phishlens",
    featured: true,
  },
  {
    title: "SentinelLog AI",
    desc: "Lightweight SIEM dashboard that ingests server logs, visualizes attack attempts and generates AI threat summaries. FastAPI backend, Next.js frontend, SQLite storage, one-command Docker Compose.",
    tags: ["FastAPI", "Next.js", "TypeScript", "SQLite", "Docker"],
    icon: Activity,
    github: "https://github.com/Alliiiiii/sentinellog-ai",
  },
  {
    title: "Python Data Cleaner",
    desc: "Utility that cleans CSV and Excel files, removes duplicates, standardizes records and generates reports — used to prepare datasets for analysis and detection work.",
    tags: ["Python", "Pandas", "OpenPyXL"],
    icon: Sparkles,
    github: "https://github.com/Alliiiiii/python-data-cleaner",
  },
  {
    title: "Raza Portfolio",
    desc: "This site — a modern, responsive 3D developer portfolio built with Next.js, Tailwind CSS and Framer Motion, showcasing cybersecurity projects.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    icon: Layout,
    github: "https://github.com/Alliiiiii/raza-portfolio",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeading index="03" label="projects" title="Featured Work" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className={p.featured ? "md:col-span-2" : ""}
          >
            <TiltCard className="h-full">
              <article className="glass group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/10 blur-2xl transition group-hover:bg-accent/20" />
                <div className="card-shine pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100" />
                <div className="relative flex flex-1 flex-col">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <p.icon className="text-accent" size={26} />
                      {p.featured && (
                        <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                          Flagship
                        </span>
                      )}
                    </div>
                    <div className="flex gap-3">
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${p.title} on GitHub`}
                        className="text-muted transition hover:scale-110 hover:text-white"
                      >
                        <GithubIcon size={18} />
                      </a>
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${p.title}`}
                        className="text-muted transition hover:scale-110 hover:text-white"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-white transition group-hover:text-accent">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-md bg-accent/10 px-2 py-1 font-mono text-xs text-accent">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
