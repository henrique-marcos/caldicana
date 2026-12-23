"use client";

import Image from "next/image";
import Link from "next/link";
import { WaveEdge } from "@/components/wave-edge";
import { useCopy } from "@/lib/use-copy";

export default function CaneBand() {
  const c = useCopy();
  return (
    <section className="relative isolate bg-folha py-20 text-white sm:py-28">
      <WaveEdge color="#1b5e2f" />
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <h2 className="font-display text-[clamp(2.4rem,7vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-caldo">
            {c.cane.title}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/80 text-pretty">{c.cane.body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/menu#caldo" className="inline-flex h-12 items-center rounded-full bg-caldo px-6 text-[15px] font-bold text-seiva transition-colors hover:bg-white">
              {c.cane.cta}
            </Link>
            <span className="font-display text-2xl font-bold tracking-[-0.03em]">5,07 €</span>
          </div>
        </div>
        <div className="relative mx-auto flex h-[clamp(380px,92vw,560px)] w-full max-w-[460px] items-center justify-center">
          {/* o "círculo de caldo" por trás do copo */}
          <div
            className="absolute bottom-[3%] left-1/2 aspect-square w-[94%] -translate-x-1/2 rounded-full ring-1 ring-white/15"
            style={{ background: "radial-gradient(closest-side, rgba(214,236,134,0.30), rgba(214,236,134,0.07) 68%, transparent)" }}
            aria-hidden="true"
          />
          <div className="bob-anim relative h-full" style={{ "--bob-d": "8s" } as React.CSSProperties}>
            <Image
              src="/assets/cut/caldo-copo-lg.webp"
              alt="Copo de caldo de cana Caldicana, com gelo e uma cana como palhinha"
              width={520}
              height={1040}
              className="h-full w-auto drop-shadow-[0_32px_30px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
