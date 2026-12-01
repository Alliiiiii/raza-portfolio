"use client";

import { motion } from "framer-motion";
import { Shield, Globe, Radar, Network, Code2, Database } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const groups = [
  {
    title: "Offensive Security",
    icon: Shield,
    items: ["Burp Suite", "OWASP ZAP", "Metasploit", "Nmap", "Nikto", "SQLmap", "ffuf", "Gobuster", "Hydra", "John the Ripper", "Hashcat", "Aircrack-ng", "Searchsploit", "SET"],
  },
  {
    title: "Web App Security",
    icon: Globe,
    items: ["OWASP Top 10", "XSS", "SQL Injection", "CSRF", "SSRF", "IDOR", "Broken Access Control", "Auth & Session Flaws"],
  },
  {
    title: "SOC & Defensive",
    icon: Radar,
    items: ["Wazuh SIEM", "Splunk", "Shuffle SOAR", "MITRE ATT&CK", "Log Analysis", "Incident Response", "Threat Detection", "Security Automation"],
  },
  {
    title: "Network & Forensics",
    icon: Network,
    items: ["Wireshark", "tcpdump", "Netcat", "TCP/IP", "DNS", "TLS", "Autopsy", "Volatility", "Ghidra", "Binwalk"],
  },
  {
    title: "Programming & Systems",
    icon: Code2,
    items: ["Python", "Bash", "C++", "Java", "JavaScript", "PHP", "Linux (Kali/Ubuntu)", "Docker", "Git & GitHub"],
  },
  {
    title: "Data & Cloud",
    icon: Database,
    items: ["MySQL", "SQL", "SQLite", "Pandas", "NumPy", "Cloud Computing", "REST APIs"],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeading index="02" label="stack" title="Technical Arsenal" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            whileHover={{ y: -4 }}
            className="glass group relative overflow-hidden rounded-2xl p-6 transition hover:border-accent/40"
          >
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/5 blur-2xl transition group-hover:bg-accent/15" />
            <div className="relative">
              <div className="mb-4 flex items-center gap-3">
                <g.icon className="text-accent" size={22} />
                <h3 className="font-semibold text-white">{g.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted transition hover:-translate-y-0.5 hover:border-accent/50 hover:text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
