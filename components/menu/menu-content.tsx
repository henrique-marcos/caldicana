"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { useCopy } from "@/lib/use-copy";
import { CATEGORY_ORDER, PRODUCTS, type CategoryKey, type Product } from "@/lib/menu-data";
import OrderButton from "@/components/order-button";

function Row({ p, popular }: { p: Product; popular: string }) {
  const img = p.cut ?? p.photo;
  return (
    <li className="flex items-center gap-4 border-b border-tinta/12 py-4">
      {img && (
        <span className={`relative flex size-16 shrink-0 items-center justify-center sm:size-[72px] ${p.photo ? "overflow-hidden rounded-2xl" : ""}`}>
          <Image src={img} alt="" width={140} height={140} className={p.photo ? "size-full object-cover" : "max-h-full w-auto max-w-full object-contain drop-shadow-[0_6px_6px_rgba(10,36,24,0.25)]"} />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <h3 className="text-[17px] font-semibold leading-snug">
          {p.name}
          {p.popular && <span className="ml-2 inline-flex translate-y-[-1px] items-center gap-1 rounded-full bg-mel/25 px-2 py-0.5 align-middle text-xs font-bold text-[#7a5600]">{popular}</span>}
        </h3>
        {p.description && <p className="mt-0.5 text-[15px] leading-snug text-tinta/70">{p.description}</p>}
      </div>
      <p className="shrink-0 text-[17px] font-bold tabular-nums text-folha">{p.price}</p>
    </li>
  );
}

export default function MenuContent() {
  const c = useCopy();
  const [active, setActive] = useState<CategoryKey>("pasteis");

  useEffect(() => {
    const els = CATEGORY_ORDER.map((k) => document.getElementById(k)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (vis) setActive(vis.target.id as CategoryKey);
      },
      { rootMargin: "-130px 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    // Mantém o chip ativo visível na barra horizontal (telemóvel).
    document.getElementById(`chip-${active}`)?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  return (
    <>
      <PageHeader title={c.menu.title} subtitle={c.menu.subtitle}>
        <OrderButton dot wrapperClassName="mt-7" label={c.menu.order} className="inline-flex h-12 items-center gap-2 rounded-full bg-seiva px-6 text-[15px] font-semibold text-white transition-colors hover:bg-folha" />
      </PageHeader>

      <div className="sticky top-[68px] z-30 border-y border-tinta/10 bg-bagaco/90 backdrop-blur-xl sm:top-[76px]">
        <nav className="wrap scrollbar-hide flex gap-2 overflow-x-auto py-3" aria-label={c.menu.nav}>
          {CATEGORY_ORDER.map((k) => (
            <a
              key={k}
              id={`chip-${k}`}
              href={`#${k}`}
              aria-current={active === k ? "true" : undefined}
              className={`inline-flex h-10 shrink-0 items-center rounded-full px-4 text-[15px] font-semibold transition-colors ${
                active === k ? "bg-seiva text-white" : "text-tinta/75 hover:bg-tinta/8"
              }`}
            >
              {c.menu.categories[k]}
            </a>
          ))}
        </nav>
      </div>

      <div className="wrap space-y-16 pb-24 pt-12 sm:space-y-20 sm:pt-16">
        {CATEGORY_ORDER.map((k) => (
          <section key={k} id={k} aria-labelledby={`${k}-t`} className="scroll-mt-40">
            <h2 id={`${k}-t`} className="font-display text-[clamp(1.7rem,4.2vw,2.6rem)] font-extrabold leading-none tracking-[-0.045em] text-folha">
              {c.menu.categories[k]}
            </h2>
            <ul className="mt-5 grid gap-x-14 border-t-2 border-tinta lg:grid-cols-2">
              {PRODUCTS[k].map((p) => (
                <Row key={p.name} p={p} popular={c.menu.popular} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
