"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { useCopy } from "@/lib/use-copy";
import { REVIEWS } from "@/lib/copy";

const AUTOPLAY_MS = 6500;

function Stars() {
  return (
    <div className="flex gap-1" role="img" aria-label="5 / 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-[18px] fill-mel text-mel" aria-hidden="true" />
      ))}
    </div>
  );
}

/**
 * Carrossel com scroll-snap nativo (gestos de toque e roda do rato de graça),
 * setas, pontos clicáveis e avanço automático que pausa ao interagir.
 */
export default function Voices() {
  const c = useCopy();
  const reduce = useReducedMotion();
  const track = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(REVIEWS.length);
  const paused = useRef(false);
  const holdUntil = useRef(0);   // depois de interação manual, o avanço automático fica em pausa
  const hold = useCallback((ms = 15000) => { holdUntil.current = Date.now() + ms; }, []);
  const visible = useRef(true);

  const step = useCallback(() => {
    const el = track.current;
    if (!el || !el.children[1]) return el ? el.clientWidth : 1;
    return (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
  }, []);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const s = step();
    const max = el.scrollWidth - el.clientWidth;
    setPages(Math.max(1, Math.round(max / s) + 1));
    setPage(Math.min(Math.round(el.scrollLeft / s), Math.round(max / s)));
  }, [step]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => { ro.disconnect(); el.removeEventListener("scroll", measure); };
  }, [measure]);

  const goTo = useCallback((i: number) => {
    hold();
    track.current?.scrollTo({ left: i * step(), behavior: reduce ? "auto" : "smooth" });
  }, [step, reduce, hold]);

  // Avanço automático (não corre com movimento reduzido, fora do ecrã ou durante a interação)
  useEffect(() => {
    if (reduce) return;
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; }, { threshold: 0.3 });
    if (track.current) io.observe(track.current);
    const id = setInterval(() => {
      if (paused.current || !visible.current || Date.now() < holdUntil.current) return;
      const el = track.current;
      if (!el) return;
      const s = step();
      const max = Math.round((el.scrollWidth - el.clientWidth) / s);
      const cur = Math.round(el.scrollLeft / s);
      el.scrollTo({ left: (cur >= max ? 0 : cur + 1) * s, behavior: "smooth" });
    }, AUTOPLAY_MS);
    return () => { clearInterval(id); io.disconnect(); };
  }, [reduce, step]);

  const pause = () => { paused.current = true; };
  const resume = () => { paused.current = false; };

  return (
    <section className="py-20 sm:py-28" aria-labelledby="voices-title" aria-roledescription="carousel">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <h2 id="voices-title" className="font-display text-[clamp(2rem,5.4vw,3.6rem)] font-extrabold leading-none tracking-[-0.045em] text-folha">
              {c.voices.title}
            </h2>
            <p className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold">
              <Star className="size-4 fill-mel text-mel" aria-hidden="true" />
              {c.voices.rating}
            </p>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button type="button" onClick={() => goTo(Math.max(0, page - 1))} disabled={page === 0} aria-label={c.voices.prev}
              className="flex size-12 items-center justify-center rounded-full border border-tinta/25 transition-colors hover:border-tinta hover:bg-tinta/5 disabled:opacity-35 disabled:hover:border-tinta/25 disabled:hover:bg-transparent">
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => goTo(Math.min(pages - 1, page + 1))} disabled={page >= pages - 1} aria-label={c.voices.next}
              className="flex size-12 items-center justify-center rounded-full border border-tinta/25 transition-colors hover:border-tinta hover:bg-tinta/5 disabled:opacity-35 disabled:hover:border-tinta/25 disabled:hover:bg-transparent">
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* A pista fica dentro da largura da página: 1 cartão (telemóvel) · 2 (tablet) · 3 (desktop), sem "espreitar" o seguinte */}
      <div className="wrap mt-10 lg:mt-14">
      <ul
        ref={track}
        onPointerEnter={(e) => e.pointerType === "mouse" && pause()}
        onPointerLeave={resume}
        onTouchStart={() => { pause(); hold(); }}
        onPointerDown={() => hold()}
        onWheel={() => hold()}
        onTouchEnd={() => setTimeout(resume, 4000)}
        onFocus={pause}
        onBlur={resume}
        tabIndex={0}
        aria-label={c.voices.title}
        className="scrollbar-hide -mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 py-1 [scroll-padding-inline:0.25rem]"
      >
        {REVIEWS.map((r, i) => (
          <li
            key={r.author}
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${REVIEWS.length}`}
            className="flex shrink-0 basis-full snap-start sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"
          >
            <figure className="flex w-full flex-col rounded-[2rem] bg-white/55 p-6 ring-1 ring-tinta/10 sm:p-8">
              <span className="font-display text-[3.5rem] font-extrabold leading-[0.6] text-caldo" aria-hidden="true">“</span>
              <div className="mt-4"><Stars /></div>
              <blockquote className="mt-5 flex-1 text-[17px] leading-relaxed text-pretty">{r.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-tinta/12 pt-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-folha font-display text-base font-bold text-caldo" aria-hidden="true">
                  {r.author[0]}
                </span>
                <span>
                  <span className="block font-semibold leading-tight">{r.author}</span>
                  <span className="block text-sm text-tinta/70">{r.place}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      </div>

      <div className="mt-6 flex justify-center gap-2" role="group" aria-label={c.voices.title}>
        {Array.from({ length: pages }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`${c.voices.page} ${i + 1}`}
            aria-current={i === page ? "true" : undefined}
            className="group flex h-6 items-center px-1"
          >
            <span className={`block h-2 rounded-full transition-all duration-300 ${i === page ? "w-7 bg-folha" : "w-2 bg-tinta/25 group-hover:bg-tinta/45"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
