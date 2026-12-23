"use client";

import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import OrderButton from "@/components/order-button";
import { useCopy } from "@/lib/use-copy";
import { STORES, hoursLabel } from "@/lib/stores";
import { INSTAGRAM_URL, INSTAGRAM_HANDLE, EXTERNAL_LINK_PROPS, PHONE_URL, PHONE_LABEL, BUILDER_NAME } from "@/lib/links";

export default function Footer() {
  const c = useCopy();
  const year = new Date().getFullYear();
  const links = [
    { href: "/menu", label: c.nav.menu },
    { href: "/localizacoes", label: c.nav.stores },
    { href: "/eventos", label: c.nav.events },
    { href: "/contactos", label: c.nav.contact },
  ];

  return (
    <footer className="relative bg-seiva text-white">
      {/* a onda do caldo, ao contrário, a fechar a página */}
      <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute inset-x-0 bottom-full h-[clamp(14px,2.4vw,34px)] w-full" aria-hidden="true" focusable="false">
        <path d="M0 40V20Q90 0 180 20T360 20T540 20T720 20T900 20T1080 20T1260 20T1440 20V40Z" fill="#04271b" />
      </svg>

      <div className="wrap py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_1.3fr]">
          <div>
            <p className="font-display text-[clamp(2.4rem,9vw,4.2rem)] font-extrabold leading-none tracking-[-0.05em] text-caldo">Caldicana</p>
            <p className="mt-4 max-w-xs text-white/70">{c.footer.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={INSTAGRAM_URL} {...EXTERNAL_LINK_PROPS} className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold ring-1 ring-white/25 transition-colors hover:bg-white/10">
                <InstagramIcon className="size-4" />
                {INSTAGRAM_HANDLE}
              </a>
              <OrderButton label={c.nav.order} className="inline-flex h-11 items-center gap-1.5 rounded-full bg-mel px-5 text-sm font-bold text-seiva transition-colors hover:bg-mel-2" />
            </div>
          </div>

          <nav aria-label={c.footer.explore}>
            <p className="mb-4 text-sm font-semibold text-white/50">{c.footer.explore}</p>
            <ul className="space-y-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block py-1.5 text-lg font-medium transition-colors hover:text-caldo">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-4 text-sm font-semibold text-white/50">{c.footer.hours}</p>
            <ul className="space-y-5">
              {STORES.map((s) => (
                <li key={s.id} className="flex gap-3">
                  <MapPin className="mt-1 size-4 shrink-0 text-caldo" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">{s.city} <span className="font-normal text-white/60">· {hoursLabel(s)}</span></p>
                    <p className="text-sm text-white/65">{s.street}{s.place ? `, ${s.place}` : ""}</p>
                  </div>
                </li>
              ))}
              <li>
                <a href={PHONE_URL} className="inline-flex items-center gap-3 text-sm text-white/80 transition-colors hover:text-caldo">
                  <Phone className="size-4 text-caldo" aria-hidden="true" />
                  {PHONE_LABEL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/12 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Caldicana. {c.footer.rights}</p>
          <p>
            {c.footer.built} <span className="font-semibold text-white/85">{BUILDER_NAME}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
