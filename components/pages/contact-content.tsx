"use client";

import { Phone, Mail } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import RequestForm from "@/components/forms/request-form";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { useCopy } from "@/lib/use-copy";
import { useI18n } from "@/lib/i18n/context";
import { INSTAGRAM_URL, INSTAGRAM_HANDLE, PHONE_LABEL, PHONE_URL, WHATSAPP_URL, EXTERNAL_LINK_PROPS } from "@/lib/links";

export default function ContactContent() {
  const c = useCopy();
  const { t } = useI18n();
  const f = t.contact.form;
  const channels = [
    { href: WHATSAPP_URL, label: "WhatsApp", value: PHONE_LABEL, icon: <WhatsAppIcon className="size-5" />, ext: true },
    { href: PHONE_URL, label: c.locations.call, value: PHONE_LABEL, icon: <Phone className="size-5" aria-hidden="true" />, ext: false },
    { href: INSTAGRAM_URL, label: "Instagram", value: INSTAGRAM_HANDLE, icon: <InstagramIcon className="size-5" />, ext: true },
  ];
  return (
    <>
      <PageHeader title={c.contact.title} subtitle={c.contact.subtitle} />
      <div className="wrap grid gap-12 pb-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <ul className="border-t-2 border-tinta self-start">
          {channels.map((ch) => (
            <li key={ch.label} className="border-b border-tinta/12">
              <a href={ch.href} {...(ch.ext ? EXTERNAL_LINK_PROPS : {})} className="group flex min-h-[72px] items-center gap-4 py-4 transition-colors hover:text-folha">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-caldo text-seiva">{ch.icon}</span>
                <span>
                  <span className="block text-sm text-tinta/70">{ch.label}</span>
                  <span className="block text-lg font-semibold">{ch.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <RequestForm
          kind="contact"
          labels={{
            title: f.title, name: f.name, email: f.email, phone: f.phone.replace(/\s*\(.*\)/, ""), message: f.message,
            send: f.send, sending: f.sending, success: f.success, error: f.error, required: f.requiredField, invalidEmail: f.invalidEmail,
            optional: c.events.optional,
          }}
        />
      </div>
    </>
  );
}
