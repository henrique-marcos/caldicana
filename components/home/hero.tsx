"use client";

import { useEffect, useState } from "react";
import {
  motion, useMotionValue, useReducedMotion, useSpring, useTransform,
  type MotionValue, type TargetAndTransition,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCopy } from "@/lib/use-copy";
import OrderButton from "@/components/order-button";

type Mode = "play" | "skip" | null;

const WORD = "Caldicana".split("");

/**
 * Os pastéis da "nuvem". Posições relativas ao topo do caldo (bottom negativo = mergulhado no caldo).
 * `depth` controla o parallax com o rato (negativo = move-se ao contrário, dá profundidade).
 */
const ITEMS = [
  { src: "carne-seca", w: 458, h: 282, alt: "Pastel de carne seca Caldicana", rot: -3, depth: 26, z: 40, bob: 7, strong: true,
    cls: "right-[-5%] bottom-[-16%] w-[60vw] sm:right-[5%] sm:bottom-[-14%] sm:w-[36vw] lg:w-[min(30vw,450px)]" },
  { src: "calabresa", w: 481, h: 343, alt: "", rot: 5, depth: 44, z: 30, bob: 8.5, strong: true,
    cls: "left-[-7%] bottom-[0%] w-[46vw] sm:left-[3%] sm:bottom-[-4%] sm:w-[27vw] lg:w-[min(22vw,330px)]" },
  { src: "caldo-copo", w: 360, h: 720, alt: "Copo de caldo de cana Caldicana", rot: 4, depth: 34, z: 35, bob: 8, strong: true,
    cls: "left-[34%] bottom-[-2%] w-[28vw] sm:left-[41%] sm:bottom-[-14%] sm:w-[13vw] lg:w-[min(12vw,190px)]" },
  { src: "tapioca-frango", w: 640, h: 265, alt: "Tapioca de frango", rot: -6, depth: 14, z: 20, bob: 6.5, strong: true,
    cls: "left-[4%] bottom-[68%] w-[38vw] sm:left-[25%] sm:bottom-[28%] sm:w-[24vw] lg:w-[min(20vw,310px)] [@media(min-width:640px)_and_(max-height:520px)]:left-[17%] [@media(min-width:640px)_and_(max-height:520px)]:bottom-[64%] [@media(min-width:640px)_and_(max-height:520px)]:w-[17vw]" },
  { src: "tapioca-morango-nutella", w: 640, h: 307, alt: "Tapioca de morango com Nutella", rot: 6, depth: -18, z: 10, bob: 9, strong: true,
    cls: "right-[3%] bottom-[56%] w-[38vw] sm:right-[22%] sm:bottom-[46%] sm:w-[22vw] lg:w-[min(19vw,290px)]" },
  { src: "romeu-e-julieta", w: 427, h: 279, alt: "", rot: -5, depth: 20, z: 10, bob: 7.5, strong: false,
    cls: "hidden sm:block sm:right-[1%] sm:bottom-[46%] sm:w-[14vw] lg:w-[min(12vw,185px)]" },
] as const;

/** Onda: 4 períodos em 2880 unidades; deslizar -50% fecha o ciclo sem emenda. */
function Wave({ className, fill }: { className: string; fill: string }) {
  return (
    <svg viewBox="0 0 2880 30" preserveAspectRatio="none" className={`absolute bottom-0 left-0 h-full w-[200%] ${className}`} aria-hidden="true" focusable="false">
      <path d="M0 15Q180 -2 360 15T720 15T1080 15T1440 15T1800 15T2160 15T2520 15T2880 15V30H0Z" fill={fill} />
    </svg>
  );
}

function Pastel({
  item, index, mode, fine, still, px, py,
}: {
  item: (typeof ITEMS)[number]; index: number; mode: Mode; fine: boolean; still: boolean;
  px: MotionValue<number>; py: MotionValue<number>;
}) {
  const x = useTransform(px, (v) => v * item.depth);
  const y = useTransform(py, (v) => v * item.depth * 0.7);
  const delay = mode === "play" ? 1.0 + index * 0.11 : 0;
  const entrance: TargetAndTransition | undefined = mode
    ? { y: 0, opacity: 1, scale: 1, rotate: item.rot }
    : undefined;

  return (
    <motion.div
      className={`pointer-events-auto absolute ${item.cls}`}
      style={{ zIndex: item.z }}
      initial={{ y: 150, opacity: 0, scale: 0.7, rotate: item.rot + 16 }}
      animate={entrance}
      transition={mode === "play" ? { type: "spring", stiffness: 70, damping: 11, mass: 0.9, delay } : { duration: 0 }}
    >
      <motion.div style={still ? undefined : { x, y }}>
        <motion.div
          drag={fine}
          dragSnapToOrigin
          dragElastic={0.22}
          dragTransition={{ bounceStiffness: 260, bounceDamping: 16 }}
          whileHover={fine ? { scale: 1.05 } : undefined}
          whileDrag={{ scale: 1.1, zIndex: 60 }}
          whileTap={fine ? undefined : { scale: 0.92, rotate: 7 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className={fine ? "cursor-grab active:cursor-grabbing" : ""}
          style={{ touchAction: fine ? "none" : "pan-y" }}
        >
          <div className="bob-anim" style={{ "--bob-d": `${item.bob}s`, "--bob-delay": `${index * -1.3}s` } as React.CSSProperties}>
            <Image
              src={`/assets/cut/${item.src}.webp`}
              alt={item.alt}
              width={item.w}
              height={item.h}
              preload={index === 0 || item.src === "caldo-copo"}
              loading="eager"
              draggable={false}
              className={`h-auto w-full select-none ${
                item.strong
                  ? "drop-shadow-[0_24px_24px_rgba(0,0,0,0.5)]"
                  : "drop-shadow-[0_14px_14px_rgba(0,0,0,0.45)] brightness-[0.92]"
              }`}
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function HomeHero() {
  const c = useCopy();
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>(null);
  const [fine, setFine] = useState(false);

  // Parallax com o rato: valores suavizados partilhados por todos os pastéis.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 55, damping: 18 });
  const py = useSpring(my, { stiffness: 55, damping: 18 });

  // A entrada completa só toca na 1.ª visita da sessão; depois mostra o estado final.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("caldicana-intro") === "1";
      sessionStorage.setItem("caldicana-intro", "1");
    } catch {}
    setMode(reduce || seen ? "skip" : "play");
    setFine(window.matchMedia("(pointer: fine)").matches);
  }, [reduce]);

  const d = (s: number) => (mode === "play" ? s : 0);
  const go = (v: TargetAndTransition) => (mode ? v : undefined);

  return (
    <section
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-seiva text-white [--stage:clamp(220px,44svh,440px)]"
      aria-label="Caldicana"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
    >
      <div className="grid-faint pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{ background: "radial-gradient(55% 50% at 62% 38%, rgba(45,122,69,0.42), transparent 72%)" }}
      />

      {/* Espaço do palco dos pastéis (por cima do caldo) */}
      <div className="min-h-[calc(var(--stage)+84px)] flex-1" aria-hidden="true" />

      {/* O caldo sobe e vira a página */}
      <motion.div
        className="relative z-20 mt-auto"
        initial={{ y: "140%" }}
        animate={go({ y: 0 })}
        transition={{ delay: d(0.25), duration: d(1.6), ease: [0.6, 0, 0.3, 1] }}
      >
        <div className="pointer-events-none absolute inset-x-0 bottom-full h-[clamp(18px,3vw,34px)] overflow-hidden" aria-hidden="true">
          <Wave className="wave-b translate-y-[-3px] opacity-90" fill="#d6ec86" />
          <Wave className="wave-a" fill="#eef5d6" />
        </div>

        {/* Palco: os pastéis emergem do caldo */}
        <div className="pointer-events-none absolute inset-x-0 bottom-full z-30 h-[var(--stage)]">
          {ITEMS.map((it, i) => (
            <Pastel key={it.src} item={it} index={i} mode={mode} fine={fine} still={!!reduce} px={px} py={py} />
          ))}
        </div>

        <div className="relative bg-bagaco text-tinta">
          <div className="wrap relative pb-14 pt-[clamp(70px,20vw,110px)] sm:pb-20 sm:pt-[clamp(80px,9vw,120px)] lg:pb-24 lg:pt-[clamp(90px,8vw,120px)]">
            <h1 className="font-display text-[clamp(2.35rem,12.6vw,5.9rem)] font-extrabold leading-[1] tracking-[-0.045em] text-folha">
              <span className="sr-only">Caldicana — {c.hero.seo}</span>
              <span className="flex overflow-hidden pb-[0.14em] pt-[0.05em]" aria-hidden="true">
                {WORD.map((ch, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ y: "115%" }}
                    animate={go({ y: 0 })}
                    transition={{ delay: d(1.45 + i * 0.045), duration: d(0.7), ease: [0.22, 1, 0.36, 1] }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.div
              className="mt-5 max-w-[26rem] sm:mt-6"
              initial={{ opacity: 0, y: 14 }}
              animate={go({ opacity: 1, y: 0 })}
              transition={{ delay: d(1.95), duration: d(0.6), ease: "easeOut" }}
            >
              <p className="text-balance text-lg font-medium leading-snug text-tinta/80 sm:text-xl">{c.hero.tagline}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <OrderButton dot direction="up" label={c.hero.order} className="inline-flex h-12 items-center gap-2 rounded-full bg-seiva px-6 text-[15px] font-semibold text-white transition-colors hover:bg-folha" />
                <Link
                  href="/localizacoes"
                  className="inline-flex h-12 items-center rounded-full border border-tinta/25 px-6 text-[15px] font-semibold text-tinta transition-colors hover:border-tinta hover:bg-tinta/5"
                >
                  {c.hero.stores}
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
