"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const AGENTS = [
  {
    num: "01",
    name: "Analista",
    desc: "Lê o briefing e mapeia público-alvo, três maiores dores e proposta de valor.",
  },
  {
    num: "02",
    name: "Estrategista",
    desc: "Define tom de voz, canais prioritários, ângulos de campanha e mensagem central.",
  },
  {
    num: "03",
    name: "Copywriter",
    desc: "Gera posicionamento, três slogans e roteiro de vídeo com gancho, corpo e CTA.",
  },
  {
    num: "04",
    name: "Crítico",
    desc: "Avalia a cópia contra o briefing. Aprova ou solicita revisão — até 3 tentativas.",
  },
  {
    num: "05",
    name: "Social Media",
    desc: "Cria posts prontos para Instagram, LinkedIn e TikTok com base no copy aprovado.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const cardVariant = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

const labelVariant = {
  hidden: { opacity: 0, y: -6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
};

export default function PipelineIdle() {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-center justify-center h-full py-16 px-4">
      <div className="w-full max-w-xl">
        <motion.p
          variants={reduced ? undefined : labelVariant}
          initial={reduced ? false : "hidden"}
          animate="show"
          className="text-[10px] font-medium uppercase tracking-[0.22em] mb-6"
          style={{ color: "var(--arc-body)" }}
        >
          Pipeline de 5 agentes
        </motion.p>

        <motion.div
          variants={reduced ? undefined : container}
          initial={reduced ? false : "hidden"}
          animate="show"
          className="flex flex-col gap-2.5"
        >
          {AGENTS.map((agent) => (
            <motion.div
              key={agent.num}
              variants={reduced ? undefined : cardVariant}
              onMouseEnter={() => setHovered(agent.num)}
              onMouseLeave={() => setHovered(null)}
              className="relative flex gap-5 p-5 rounded-sm overflow-hidden"
              style={{
                background: hovered === agent.num ? "var(--arc-bg-2)" : "var(--arc-bg-1)",
                border: "1px solid var(--arc-line)",
                borderLeft: `2px solid ${hovered === agent.num ? "var(--arc-accent)" : "var(--arc-bg-3)"}`,
                transition: "background 130ms ease, border-left-color 130ms ease",
              }}
            >
              <span
                className="absolute right-3 bottom-[-8px] font-black leading-none tabular-nums select-none pointer-events-none"
                style={{
                  color: "var(--arc-ink)",
                  opacity: hovered === agent.num ? 0.07 : 0.04,
                  fontSize: 88,
                  transition: "opacity 130ms ease",
                }}
              >
                {agent.num}
              </span>

              <div className="flex flex-col gap-2 relative z-10">
                <div className="flex items-center gap-3">
                  <span
                    className="text-[10px] font-bold tabular-nums tracking-[0.2em]"
                    style={{
                      color: hovered === agent.num ? "var(--arc-accent)" : "var(--arc-muted)",
                      transition: "color 130ms ease",
                    }}
                  >
                    {agent.num}
                  </span>
                  <span
                    className="text-sm font-semibold tracking-wide"
                    style={{ color: "var(--arc-ink)" }}
                  >
                    {agent.name}
                  </span>
                </div>
                <span
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--arc-body)" }}
                >
                  {agent.desc}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          variants={reduced ? undefined : {
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { delay: 0.35, duration: 0.4, ease: EASE } },
          }}
          initial={reduced ? false : "hidden"}
          animate="show"
          className="text-xs mt-8 text-center"
          style={{ color: "var(--arc-muted)" }}
        >
          Preencha o briefing ao lado e clique em{" "}
          <span style={{ color: "var(--arc-accent)" }}>◈ Iniciar Análise</span>
        </motion.p>
      </div>
    </div>
  );
}
