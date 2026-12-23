"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { X } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { useCopy } from "@/lib/use-copy";
import { locales } from "@/lib/i18n/translations";
import { ORDER_PLATFORMS, EXTERNAL_LINK_PROPS } from "@/lib/links";

type NavLink = { key: "menu" | "stores" | "events" | "contact"; href: string };

const WAVE = "M0 15Q180 -2 360 15T720 15T1080 15T1440 15T1800 15T2160 15T2520 15T2880 15V30H0Z";

function Wave({ fill }: { fill: string }) {
  return (
    <div className="menu-wave" aria-hidden="true">
      <svg viewBox="0 0 2880 30" preserveAspectRatio="none" focusable="false"><path d={WAVE} fill={fill} /></svg>
    </div>
  );
}

const FOCUSABLE = 'a[href], button:not([disabled])';

export default function MobileMenu({
  open, onClose, pathname, links,
}: {
  open: boolean;
  /** `restoreFocus`: true quando foi o utilizador a fechar (X / Escape); false em navegação. */
  onClose: (restoreFocus: boolean) => void;
  pathname: string;
  links: readonly NavLink[];
}) {
  const c = useCopy();
  const { locale, setLocale } = useI18n();
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [live, setLive] = useState(false);   // camadas promovidas (visível)
  const [anim, setAnim] = useState(false);   // direção da transição

  // Ao abrir: 1) promove camadas  2) dois frames depois arranca o movimento.
  // Ao fechar: inverte a transição e só "desliga" as camadas quando já saiu do ecrã.
  useEffect(() => {
    let r1 = 0, r2 = 0, t = 0;
    if (open) {
      setLive(true);
      r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setAnim(true)); });
    } else {
      setAnim(false);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      t = window.setTimeout(() => setLive(false), reduce ? 200 : 800);
    }
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); clearTimeout(t); };
  }, [open]);

  // Bloqueia o scroll da página enquanto aberto
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  // Foco: entra no botão de fechar (já visível); Escape fecha; Tab fica preso dentro do menu
  useEffect(() => {
    if (!open || !live) return;
    const raf = requestAnimationFrame(() => closeBtn.current?.focus({ preventScroll: true }));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(true); return; }
      if (e.key !== "Tab" || !root.current) return;
      const items = Array.from(root.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (!active || !root.current.contains(active)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("keydown", onKey); };
  }, [open, live, onClose]);

  // Se o ecrã passar a "desktop" (rodar o tablet, redimensionar), o menu móvel fecha
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => mq.matches && onClose(false);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [open, onClose]);

  const all = [{ key: "home", href: "/" }, ...links] as const;
  const idx = (n: number) => ({ ["--i" as string]: n }) as React.CSSProperties;

  return (
    <div
      ref={root}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={c.nav.menuLabel}
      data-active={open}
      data-live={live}
      data-open={anim}
      inert={!open}
      className="menu-root lg:hidden"
    >
      <div className="menu-sheet menu-sheet--lime" aria-hidden="true"><Wave fill="#d6ec86" /></div>
      <div className="menu-sheet menu-sheet--dark text-white">
        <Wave fill="#04271b" />
        <div className="flex h-full flex-col overflow-y-auto overscroll-contain">
          <div className="menu-fade wrap flex h-[68px] shrink-0 items-center justify-between sm:h-[76px]" style={idx(0)}>
            <span className="flex items-center gap-2.5">
              <Image src="/assets/logo_round.png" alt="" width={40} height={40} className="size-9 rounded-full" />
              <span className="font-display text-[15px] font-bold tracking-[-0.03em] min-[380px]:text-[17px]">Caldicana</span>
            </span>
            <button ref={closeBtn} type="button" onClick={() => onClose(true)} aria-label={c.nav.close} className="flex size-11 items-center justify-center rounded-full hover:bg-white/10">
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>

          <nav className="wrap flex flex-1 flex-col justify-center gap-0.5 py-4" aria-label="Principal">
            {all.map((l, i) => (
              <span key={l.key} className="menu-mask">
                <span className="menu-item" style={idx(i + 1)}>
                  <Link
                    href={l.href}
                    onClick={() => onClose(false)}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className={`font-display block py-2 text-[clamp(2rem,9vw,3rem)] font-bold leading-tight tracking-[-0.04em] outline-offset-[-3px] transition-colors hover:text-caldo ${pathname === l.href ? "text-caldo" : ""}`}
                  >
                    {c.nav[l.key]}
                  </Link>
                </span>
              </span>
            ))}
          </nav>

          <div className="menu-fade wrap shrink-0 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2" style={idx(all.length + 1)}>
            <div className="grid grid-cols-2 gap-3">
              {ORDER_PLATFORMS.map((p, i) => (
                <a key={p.id} href={p.url} {...EXTERNAL_LINK_PROPS} className={`flex h-14 items-center justify-center rounded-full text-base font-bold ${i === 0 ? "bg-mel text-seiva" : "text-white ring-1 ring-white/30"}`}>
                  {p.name}
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {locales.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLocale(l.code)}
                  aria-pressed={l.code === locale}
                  className={`h-10 rounded-full px-4 text-sm font-semibold ring-1 ring-white/20 ${l.code === locale ? "bg-caldo text-seiva ring-0" : "text-white/80"}`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
