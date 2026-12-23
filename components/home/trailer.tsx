"use client";

import Link from "next/link";
import { WaveEdge } from "@/components/wave-edge";
import { useCopy } from "@/lib/use-copy";

function TrailerLine({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 200" className={className} fill="none" stroke="#d6ec86" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M8 172H352" strokeOpacity="0.35" strokeDasharray="3 7" />
      <rect x="52" y="58" width="256" height="96" rx="16" />
      <path d="M52 140H22l-10 12" />
      <circle cx="214" cy="156" r="24" fill="#04271b" />
      <circle cx="214" cy="156" r="9" />
      <path d="M82 92L92 62H236L246 92Z" strokeOpacity="0.9" />
      <path d="M118 62L112 92M144 62L142 92M170 62L172 92M196 62L202 92M222 62L232 92" strokeOpacity="0.6" />
      <rect x="94" y="92" width="136" height="42" rx="6" />
      <path d="M86 134H238" strokeWidth="4" />
      <rect x="258" y="38" width="26" height="20" rx="4" />
      <circle cx="280" cy="108" r="17" strokeOpacity="0.7" />
      <path d="M40 40V20H60M320 20H340V40" strokeOpacity="0.35" />
    </svg>
  );
}

export default function Trailer() {
  const c = useCopy();
  return (
    <section className="relative bg-seiva py-20 text-white sm:py-28">
      <WaveEdge color="#04271b" />
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <h2 className="font-display text-[clamp(2.2rem,6.4vw,4.6rem)] font-extrabold leading-[1] tracking-[-0.05em] text-balance">
            {c.trailer.title}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75 text-pretty">{c.trailer.body}</p>
          <Link href="/eventos" className="mt-8 inline-flex h-12 items-center rounded-full bg-mel px-7 text-[15px] font-bold text-seiva transition-colors hover:bg-mel-2">
            {c.trailer.cta}
          </Link>
        </div>
        <TrailerLine className="mx-auto w-full max-w-[520px]" />
      </div>
    </section>
  );
}
