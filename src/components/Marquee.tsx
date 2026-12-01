"use client";

const tools = [
  "Burp Suite",
  "Nmap",
  "Metasploit",
  "Wireshark",
  "SQLmap",
  "Wazuh",
  "Splunk",
  "Shuffle SOAR",
  "Kali Linux",
  "OWASP ZAP",
  "Nessus",
  "Ghidra",
  "Python",
  "Docker",
  "TryHackMe",
  "Hack The Box",
];

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/5 bg-white/[0.02] py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />
      <div className="flex w-max animate-marquee gap-10">
        {[...tools, ...tools].map((t, i) => (
          <span key={`${t}-${i}`} className="flex items-center gap-10 font-mono text-sm text-muted">
            {t}
            <span className="text-accent/40">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
