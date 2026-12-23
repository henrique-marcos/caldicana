"use client";

import { InstagramIcon } from "@/components/icons";
import { useCopy } from "@/lib/use-copy";
import { INSTAGRAM_URL, EXTERNAL_LINK_PROPS } from "@/lib/links";

export default function Insta() {
  const c = useCopy();
  return (
    <section className="pb-24 sm:pb-32">
      <div className="wrap">
        <a
          href={INSTAGRAM_URL}
          {...EXTERNAL_LINK_PROPS}
          className="group flex flex-col gap-4 rounded-[2rem] bg-caldo px-7 py-9 transition-colors hover:bg-[#cde677] sm:flex-row sm:items-center sm:justify-between sm:px-12 sm:py-12"
        >
          <span className="font-display text-[clamp(1.7rem,4.6vw,3rem)] font-extrabold leading-none tracking-[-0.045em] text-seiva">{c.insta.title}</span>
          <span className="inline-flex items-center gap-3 text-lg font-bold text-seiva">
            <InstagramIcon className="size-6" />
            {c.insta.cta}
          </span>
        </a>
      </div>
    </section>
  );
}
