"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const courses = [
  "Cybersecurity Principles", "Ethical Hacking", "Cryptography", "Digital Forensics",
  "Information Security Management", "Computer Networks", "Operating Systems",
  "Database Management Systems", "Cloud Computing", "Linux System Administration",
  "Data Structures & Algorithms", "Web Development",
];

export default function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeading index="05" label="education" title="Education" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="glass relative overflow-hidden rounded-2xl p-6 transition hover:border-accent/40"
      >
        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent2/10 blur-3xl" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="rounded-xl border border-accent/20 bg-accent/5 p-3">
              <GraduationCap className="text-accent" size={28} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">BSc Information Technology</h3>
              <p className="text-sm text-accent2">University of Sindh, Jamshoro</p>
              <p className="mt-1 font-mono text-xs text-muted">Jan 2024 – Present</p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-400">
            In progress
          </span>
        </div>
        <div className="relative mt-6">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
            <BookOpen size={16} className="text-accent" /> Relevant Coursework
          </div>
          <div className="flex flex-wrap gap-2">
            {courses.map((c) => (
              <span
                key={c}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted transition hover:border-accent/50 hover:text-white"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
