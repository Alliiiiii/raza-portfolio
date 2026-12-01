"use client";

import { motion } from "framer-motion";

export default function SectionHeading({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mb-12"
    >
      <p className="font-mono text-sm text-accent">
        {index}. {label}
      </p>
      <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
        {title}
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-3 block h-px w-24 origin-left bg-gradient-to-r from-accent to-transparent"
        />
      </h2>
    </motion.div>
  );
}
