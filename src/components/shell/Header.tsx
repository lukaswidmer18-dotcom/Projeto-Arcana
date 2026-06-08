"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Marketing" },
  { href: "/produto", label: "Produto" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-50 flex-shrink-0"
      style={{ background: "var(--arc-bg-1)", borderBottom: "1px solid var(--arc-line)" }}
    >
      <div className="h-0.5 w-full" style={{ background: "var(--arc-accent)" }} />
      <div className="flex items-center h-13 px-6 gap-4">
        <div className="relative flex items-center gap-2.5">
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
              inset: "-12px -20px",
              background: "var(--arc-accent-glow)",
              filter: "blur(20px)",
            }}
            animate={{ opacity: [0.4, 0.75, 0.4], scale: [0.9, 1.08, 0.9] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <span
            className="relative text-lg leading-none"
            style={{ color: "var(--arc-accent)" }}
          >
            ◈
          </span>
          <span
            className="relative text-sm font-semibold tracking-[0.22em] uppercase"
            style={{ color: "var(--arc-ink)" }}
          >
            Arcana
          </span>
        </div>

        <nav className="flex items-center gap-1 ml-4">
          {NAV_LINKS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="text-[11px] font-medium uppercase tracking-[0.16em] px-3 py-1.5 rounded-sm"
                style={{
                  color: active ? "var(--arc-ink)" : "var(--arc-muted)",
                  background: active ? "var(--arc-bg-3)" : "transparent",
                  borderBottom: active ? "1px solid var(--arc-accent)" : "1px solid transparent",
                  transition: "color 130ms ease, background 130ms ease",
                }}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <span
          className="ml-auto text-[10px] font-medium uppercase tracking-[0.18em] px-2 py-0.5 rounded-sm border"
          style={{ color: "var(--arc-body)", borderColor: "var(--arc-line-hi)" }}
        >
          Multi-Agent AI
        </span>
      </div>
    </header>
  );
}
