"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const jobs = [
  {
    title: "Cybersecurity Intern",
    org: "SEDF Program",
    location: "Hyderabad, Pakistan",
    period: "Ongoing",
    current: true,
    points: [
      "Undergoing structured training in offensive and defensive cybersecurity — web application security, network security and incident response.",
      "Performing web application security testing with Burp Suite Professional and OWASP ZAP, identifying and validating OWASP Top 10 vulnerabilities.",
      "Completing hands-on labs on PortSwigger Web Security Academy (SQL injection, XSS, CSRF, SSRF and access control).",
      "Conducting network reconnaissance and vulnerability assessments with Nmap, Nikto and supporting tooling, documenting findings with remediation guidance.",
    ],
  },
  {
    title: "Offensive Security Labs",
    org: "PortSwigger · TryHackMe · Hack The Box",
    location: "Remote",
    period: "2024 – Present",
    current: false,
    points: [
      "Solving hands-on labs across SQL injection, XSS, CSRF, SSRF and broken access control on the PortSwigger Web Security Academy.",
      "Practicing enumeration, exploitation and privilege escalation in TryHackMe and Hack The Box environments.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeading index="04" label="experience" title="Where I've Worked" />
      <div className="relative border-l border-white/10 pl-6">
        {jobs.map((j, i) => (
          <motion.div
            key={j.title}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative mb-10 last:mb-0"
          >
            <span className="absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center">
              <span className="absolute h-4 w-4 animate-ping rounded-full bg-accent/40" />
              <span className="h-3 w-3 rounded-full border-2 border-accent bg-bg" />
            </span>
            <div className="glass group rounded-2xl p-6 transition hover:border-accent/40">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-white">{j.title}</h3>
                  {j.current && (
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                      Now
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs text-muted">{j.period}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-accent2">
                <span className="font-bold">{j.org}</span> <span className="font-normal text-muted">· {j.location}</span>
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {j.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <ChevronRight size={15} className="mt-0.5 shrink-0 text-accent" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
