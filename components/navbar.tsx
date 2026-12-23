"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";
import { useCopy } from "@/lib/use-copy";
import { locales } from "@/lib/i18n/translations";
import OrderButton from "@/components/order-button";
import MobileMenu from "@/components/mobile-menu";

const LINKS = [
  { key: "menu", href: "/menu" },
  { key: "stores", href: "/localizacoes" },
  { key: "events", href: "/eventos" },
  { key: "contact", href: "/contactos" },
] as const;

export default function Navbar() {
  const { locale, setLocale } = useI18n();
  const c = useCopy();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) menuBtn.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  // Sobre o hero escuro: texto claro e fundo transparente. Depois: vidro claro.
  const onDark = isHome && !scrolled;
  const current = locales.find((l) => l.code === locale);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
          onDark ? "bg-transparent text-white" : "bg-bagaco/85 text-tinta shadow-[0_1px_0_rgba(10,36,24,0.08)] backdrop-blur-xl"
        }`}
      >
        <div className="wrap flex h-[68px] items-center justify-between gap-2 sm:h-[76px] sm:gap-4">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Caldicana — Início">
            <Image src="/assets/logo_round.png" alt="" width={40} height={40} className="size-9 rounded-full sm:size-10" preload />
            <span className="font-display text-[15px] font-bold tracking-[-0.03em] min-[380px]:text-[17px] sm:text-lg">Caldicana</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
            {LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.key}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                    onDark ? "hover:bg-white/10" : "hover:bg-tinta/5"
                  }`}
                >
                  {c.nav[l.key]}
                  {active && <span className="absolute inset-x-0 -bottom-0.5 mx-auto size-1.5 rounded-full bg-mel" aria-hidden="true" />}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div ref={langRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                aria-label="Idioma"
                className={`flex h-10 items-center gap-1 rounded-full px-3 text-sm font-semibold transition-colors ${
                  onDark ? "hover:bg-white/10" : "hover:bg-tinta/5"
                }`}
              >
                {current?.label}
                <ChevronDown className={`size-3.5 transition-transform ${langOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {langOpen && (
                <ul role="listbox" className="absolute right-0 top-12 z-50 min-w-44 overflow-hidden rounded-2xl bg-seiva p-1.5 text-white shadow-2xl ring-1 ring-white/10">
                  {locales.map((l) => (
                    <li key={l.code} role="option" aria-selected={l.code === locale}>
                      <button
                        type="button"
                        onClick={() => { setLocale(l.code); setLangOpen(false); }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-white/10 ${
                          l.code === locale ? "font-semibold text-caldo" : ""
                        }`}
                      >
                        {l.name}
                        <span aria-hidden="true">{l.flag}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <OrderButton align="right" label={c.nav.order} className="inline-flex h-10 items-center gap-1 rounded-full bg-mel px-3 text-sm font-bold text-seiva transition-colors hover:bg-mel-2 min-[380px]:px-4 sm:px-5" />

            <button
              ref={menuBtn}
              type="button"
              onClick={() => setOpen(true)}
              aria-label={c.nav.menuLabel}
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={`flex size-11 items-center justify-center rounded-full lg:hidden ${onDark ? "hover:bg-white/10" : "hover:bg-tinta/5"}`}
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={closeMenu} pathname={pathname} links={LINKS} />
    </>
  );
}
