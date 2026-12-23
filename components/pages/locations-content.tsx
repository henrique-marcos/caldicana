"use client";

import { Phone } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { StoreBlock } from "@/components/home/stores";
import { WhatsAppIcon } from "@/components/icons";
import OrderButton from "@/components/order-button";
import { useCopy } from "@/lib/use-copy";
import { PHONE_LABEL, PHONE_URL, WHATSAPP_URL, EXTERNAL_LINK_PROPS } from "@/lib/links";

export default function LocationsContent() {
  const c = useCopy();
  return (
    <>
      <PageHeader title={c.locations.title} subtitle={c.locations.subtitle} />
      <div className="wrap grid gap-14 pb-16 md:grid-cols-2 md:gap-14">
        <StoreBlock index={0} large as="h2" />
        <StoreBlock index={1} large as="h2" />
      </div>
      <div className="wrap flex flex-wrap gap-3 pb-24">
        <a href={PHONE_URL} className="inline-flex h-12 items-center gap-2 rounded-full border border-tinta/25 px-5 text-[15px] font-semibold transition-colors hover:border-tinta hover:bg-tinta/5">
          <Phone className="size-4" aria-hidden="true" />
          {PHONE_LABEL}
        </a>
        <a href={WHATSAPP_URL} {...EXTERNAL_LINK_PROPS} className="inline-flex h-12 items-center gap-2 rounded-full border border-tinta/25 px-5 text-[15px] font-semibold transition-colors hover:border-tinta hover:bg-tinta/5">
          <WhatsAppIcon className="size-4" />
          WhatsApp
        </a>
        <OrderButton dot label={c.nav.order} className="inline-flex h-12 items-center gap-2 rounded-full bg-seiva px-6 text-[15px] font-semibold text-white transition-colors hover:bg-folha" />
      </div>
    </>
  );
}
