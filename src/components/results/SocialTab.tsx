"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { SocialPostsResult } from "@/lib/types";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: EASE } } };

interface Props {
  social: SocialPostsResult;
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <motion.div
      variants={item}
      className="flex flex-col gap-3 p-4 rounded-sm"
      style={{ background: "var(--arc-bg-2)", border: "1px solid var(--arc-line)" }}
    >
      <p
        className="text-[10px] font-bold uppercase tracking-[0.2em]"
        style={{ color: "var(--arc-accent)" }}
      >
        {label}
      </p>
      {children}
    </motion.div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span
        className="text-[10px] uppercase tracking-wider"
        style={{ color: "var(--arc-muted)", letterSpacing: "0.14em" }}
      >
        {label}
      </span>
      <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "var(--arc-body)" }}>
        {value}
      </p>
    </div>
  );
}

export default function SocialTab({ social }: Props) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="flex flex-col gap-4 pt-4"
      variants={container}
      initial={reduced ? false : "hidden"}
      animate="show"
    >
      <Section label="Instagram">
        <Field label="Caption" value={social.instagram.caption} />
        {social.instagram.hashtags.length > 0 && (
          <div className="flex flex-col gap-1">
            <span
              className="text-[10px] uppercase tracking-wider"
              style={{ color: "var(--arc-muted)", letterSpacing: "0.14em" }}
            >
              Hashtags
            </span>
            <div className="flex flex-wrap gap-1.5">
              {social.instagram.hashtags.map((tag) => (
                <motion.span
                  key={tag}
                  variants={item}
                  className="text-[11px] px-2 py-0.5 rounded-sm"
                  style={{
                    background: "var(--arc-bg-3)",
                    color: "var(--arc-body)",
                    border: "1px solid var(--arc-line)",
                  }}
                >
                  #{tag}
                </motion.span>
              ))}
            </div>
          </div>
        )}
      </Section>

      <Section label="LinkedIn">
        <Field label="Post" value={social.linkedin} />
      </Section>

      <Section label="TikTok">
        <Field label="Gancho (3 seg)" value={social.tiktok.gancho} />
        <Field label="Roteiro" value={social.tiktok.roteiro} />
      </Section>
    </motion.div>
  );
}
