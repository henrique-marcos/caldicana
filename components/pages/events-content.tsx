"use client";

import { PageHeader } from "@/components/page-header";
import RequestForm from "@/components/forms/request-form";
import { useCopy } from "@/lib/use-copy";

export default function EventsContent() {
  const c = useCopy();
  const e = c.events;
  return (
    <>
      <PageHeader title={e.title} subtitle={e.body} />
      <div className="wrap grid gap-12 pb-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="font-display text-[clamp(1.4rem,3vw,1.9rem)] font-extrabold tracking-[-0.04em] text-folha">{e.bringTitle}</h2>
          <ul className="mt-4 border-t-2 border-tinta">
            {e.bring.map((b) => (
              <li key={b} className="border-b border-tinta/12 py-4 text-lg font-medium">{b}</li>
            ))}
          </ul>
        </div>
        <RequestForm kind="event" labels={{ ...e, title: e.formTitle }} />
      </div>
    </>
  );
}
