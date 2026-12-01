"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const certs = [
  { name: "Foundations of Cybersecurity", issuer: "Google", date: "Jan 2025", id: "UI0ZRDSVLSK1" },
  { name: "Play It Safe: Manage Security Risks", issuer: "Google", date: "Jan 2025", id: "SBUCE6762TA3" },
  { name: "Connect and Protect: Networks and Network Security", issuer: "Google", date: "Jan 2025", id: "X560B2F5K" },
  { name: "Tools of the Trade: Linux and SQL", issuer: "Google", date: "Feb 2025", id: "A6OLWMFRGM7J" },
  { name: "AI For Everyone", issuer: "DeepLearning.AI", date: "Dec 2024", id: "FRMSL2G15GAP" },
  { name: "People and Soft Skills for Professional and Personal Success", issuer: "IBM", date: "Feb 2025", id: "9VN10BGQEEI7" },
  { name: "Build a Free Website with WordPress", issuer: "Coursera Project Network", date: "Apr 2025", id: "KAHO4196LRW0" },
  { name: "Use WordPress to Create a Blog for Your Business", issuer: "Coursera Project Network", date: "Mar 2025", id: "K26V8GRUXSRB" },
];

const platforms = ["PortSwigger Web Security Academy", "TryHackMe", "Hack The Box", "Kali Linux"];

export default function Certifications() {
  return (
    <section id="certs" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeading index="06" label="certifications" title="Certifications & Learning" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="glass group relative overflow-hidden rounded-xl p-5 transition hover:border-accent/40"
          >
            <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-accent/5 blur-2xl transition group-hover:bg-accent/15" />
            <Award className="mb-2 text-accent" size={20} />
            <h3 className="text-sm font-semibold text-white">{c.name}</h3>
            <p className="mt-1 text-xs text-accent2">{c.issuer}</p>
            <p className="mt-1 font-mono text-xs text-muted">{c.date} · {c.id}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glass mt-6 flex flex-wrap items-center gap-3 rounded-2xl p-5"
      >
        <BadgeCheck className="text-accent" size={20} />
        <span className="text-sm font-semibold text-white">Platforms &amp; Practice</span>
        <div className="flex flex-wrap gap-2">
          {platforms.map((p) => (
            <span key={p} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted">
              {p}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
