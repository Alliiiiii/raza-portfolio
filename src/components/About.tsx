"use client";

import { motion } from "framer-motion";
import { Shield, Radar, Workflow, Terminal } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import CountUp from "@/components/CountUp";

const stats = [
  { label: "Projects Built", value: 6 },
  { label: "Certifications", value: 8 },
  { label: "Core Languages", value: 3 },
  { label: "Practice Platforms", value: 3 },
];

const pillars = [
  {
    icon: Shield,
    title: "Penetration Testing",
    desc: "Web app testing with Burp Suite & OWASP ZAP — OWASP Top 10, XSS, SQLi, SSRF, IDOR and broken access control.",
  },
  {
    icon: Radar,
    title: "SOC & Threat Detection",
    desc: "Wazuh SIEM and Splunk for log analysis, incident response, threat hunting and MITRE ATT&CK mapping.",
  },
  {
    icon: Workflow,
    title: "Security Automation",
    desc: "Python playbooks and SOAR workflows that block malicious IPs, disable compromised accounts and log every action.",
  },
  {
    icon: Terminal,
    title: "Linux & Tooling",
    desc: "Kali Linux power user across recon, exploitation, forensics and hardening — Nmap, Metasploit, Ghidra and more.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeading index="01" label="about" title="Who I Am" />
      <div className="grid gap-10 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="space-y-5 leading-relaxed text-muted"
        >
          <p>
            Cybersecurity-focused BSc Information Technology student at the{" "}
            <span className="text-white">University of Sindh</span> with hands-on experience in penetration testing,
            SOC operations and security automation. I work across the offensive and defensive stack — from recon and
            exploitation to detection engineering and incident response.
          </p>
          <p>
            Currently completing a cybersecurity internship under the{" "}
            <span className="font-semibold text-white">SEDF</span> program in Hyderabad, testing web applications for
            OWASP Top 10 vulnerabilities and documenting findings with remediation guidance. I&apos;m equally at home
            in a Kali terminal and a SIEM dashboard.
          </p>
          <p>
            Passionate about vulnerability research, threat detection and building practical security tooling — from
            explainable phishing detectors to SOAR pipelines that respond to live incidents.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
            {stats.map((s) => (
              <motion.div
                key={s.label}
                whileHover={{ y: -4 }}
                className="glass rounded-xl p-4 text-center transition hover:border-accent/40"
              >
                <div className="text-2xl font-bold text-white">
                  <CountUp to={s.value} />
                  <span className="text-accent">+</span>
                </div>
                <div className="mt-1 text-xs text-muted">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass group relative overflow-hidden rounded-2xl p-5 transition hover:border-accent/40"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/10 blur-2xl transition group-hover:bg-accent/20" />
              <p.icon className="mb-3 text-accent" size={24} />
              <h3 className="font-semibold text-white">{p.title}</h3>
              <p className="mt-1 text-sm text-muted">{p.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
