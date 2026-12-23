"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCopy } from "@/lib/use-copy";
import { BEST_SELLERS } from "@/lib/menu-data";

export default function BestSellers() {
  const c = useCopy();
  const [active, setActive] = useState(0);
  const item = BEST_SELLERS[active];

  return (
    <section className="py-20 sm:py-28" aria-labelledby="best-title">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 id="best-title" className="font-display text-[clamp(2rem,5.4vw,3.6rem)] font-extrabold leading-none tracking-[-0.045em] text-folha">
            {c.best.title}
          </h2>
          <Link href="/menu" className="inline-flex h-11 items-center rounded-full border border-tinta/25 px-5 text-[15px] font-semibold transition-colors hover:border-tinta hover:bg-tinta/5">
            {c.best.all}
          </Link>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          {/* Palco: o pastel escolhido, sobre o fundo escuro da prensa */}
          <div className="relative order-first aspect-[5/4] overflow-hidden rounded-[2rem] bg-seiva sm:rounded-[2.5rem] lg:order-last lg:aspect-auto lg:min-h-[480px]">
            <div className="grid-faint absolute inset-0" aria-hidden="true" />
            <div className="absolute inset-0" aria-hidden="true" style={{ background: "radial-gradient(55% 55% at 50% 52%, rgba(45,122,69,0.55), transparent 72%)" }} />
            <AnimatePresence mode="wait">
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 24, scale: 0.94, rotate: -3 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, y: -16, scale: 0.97 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                className="absolute inset-0 flex items-center justify-center p-[9%]"
              >
                {item.cut && (
                  <Image
                    src={item.cut}
                    alt={item.name}
                    width={480}
                    height={380}
                    className="h-auto max-h-full w-full max-w-[460px] object-contain drop-shadow-[0_28px_26px_rgba(0,0,0,0.5)]"
                  />
                )}
              </motion.div>
            </AnimatePresence>
            <p className="absolute inset-x-5 bottom-4 text-sm text-white/75 sm:inset-x-8 sm:bottom-6" aria-live="polite">
              {item.description}
            </p>
          </div>

          <ul className="flex flex-col">
            {BEST_SELLERS.map((p, i) => (
              <li key={p.name} className="border-t border-tinta/15 last:border-b">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-pressed={active === i}
                  className="group flex min-h-[64px] w-full items-center justify-between gap-4 py-4 text-left transition-colors sm:py-5"
                >
                  <span className={`font-display text-[clamp(1.15rem,2.6vw,1.7rem)] font-bold leading-tight tracking-[-0.035em] transition-colors ${active === i ? "text-folha" : "text-tinta/70 group-hover:text-tinta"}`}>
                    {p.name.replace(/^Pastel de /, "").replace(/^Pastel /, "")}
                  </span>
                  <span className={`shrink-0 text-[15px] font-semibold transition-colors ${active === i ? "text-tinta" : "text-tinta/70"}`}>{p.price}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
