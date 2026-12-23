"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { useCopy } from "@/lib/use-copy";
import { STORES, hoursLabel, isOpenNow, fmt, lisbonMinutes } from "@/lib/stores";
import { EXTERNAL_LINK_PROPS } from "@/lib/links";

/** Estado "aberto agora" calculado na hora de Portugal; só depois de montar, para não haver mismatch. */
export function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export function StoreBlock({ index, large = false, as: H = "h3" }: { index: number; large?: boolean; as?: "h2" | "h3" }) {
  const c = useCopy();
  const now = useNow();
  const s = STORES[index];
  const open = now ? isOpenNow(s, now) : null;
  const beforeOpen = now ? lisbonMinutes(now) < s.open : false;

  return (
    <article className="border-t-2 border-tinta pt-6">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <H className={`min-w-0 font-display font-extrabold leading-none tracking-[-0.05em] text-folha ${large ? "text-[clamp(2.6rem,7vw,5.2rem)]" : "text-[clamp(2.2rem,6vw,3.6rem)]"}`}>
          {s.city}
        </H>
        {open !== null && (
          <span
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${open ? "bg-folha text-white" : "bg-tinta/10 text-tinta/75"}`}
          >
            <span className={`size-2 rounded-full ${open ? "bg-caldo" : "bg-tinta/40"}`} aria-hidden="true" />
            {open ? c.stores.open : beforeOpen ? `${c.stores.opensAt} ${fmt(s.open)}` : c.stores.closed}
          </span>
        )}
      </div>

      <dl className="mt-6 space-y-3 text-[17px]">
        <div className="flex gap-3">
          <dt className="sr-only">Morada</dt>
          <dd className="flex gap-3">
            <MapPin className="mt-1 size-4 shrink-0 text-folha" aria-hidden="true" />
            <span>
              {s.street}
              {s.place && <><br />{s.place}</>}
              <br />
              <span className="text-tinta/70">{s.postal}</span>
            </span>
          </dd>
        </div>
        <div>
          <dt className="sr-only">Horário</dt>
          <dd className="pl-7">
            <span className="font-semibold">{hoursLabel(s)}</span>
            <span className="text-tinta/70"> · {c.stores.daily}</span>
          </dd>
        </div>
      </dl>

      <a
        href={s.mapsUrl}
        {...EXTERNAL_LINK_PROPS}
        className="mt-6 inline-flex h-11 items-center rounded-full border border-tinta/25 px-5 text-[15px] font-semibold transition-colors hover:border-tinta hover:bg-tinta/5"
      >
        {c.stores.directions}
      </a>
    </article>
  );
}

export default function Stores() {
  const c = useCopy();
  return (
    <section className="pb-20 sm:pb-28" aria-labelledby="stores-title">
      <div className="wrap">
        <h2 id="stores-title" className="font-display text-[clamp(2rem,5.4vw,3.6rem)] font-extrabold leading-none tracking-[-0.045em] text-folha">
          {c.stores.title}
        </h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-14 lg:mt-14">
          <StoreBlock index={0} />
          <StoreBlock index={1} />
        </div>
      </div>
    </section>
  );
}
