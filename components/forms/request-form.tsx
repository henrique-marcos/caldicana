"use client";

import { useRef, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";

type Status = "idle" | "sending" | "success" | "error";

export type FormLabels = {
  title: string;
  name: string; email: string; phone: string; message: string;
  date?: string; place?: string; guests?: string;
  send: string; sending: string; success: string; error: string; required: string; invalidEmail: string; optional: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX = { name: 100, email: 150, phone: 30, short: 120, message: 2000 };
// Travão no cliente contra reenvios acidentais. Não substitui rate limiting no servidor.
const MIN_INTERVAL_MS = 15_000;

const field =
  "h-12 w-full rounded-xl border border-tinta/20 bg-white/70 px-4 text-[16px] text-tinta placeholder:text-tinta/40 transition-colors focus:border-folha focus:bg-white focus:outline-none focus:ring-2 focus:ring-folha/25";

export default function RequestForm({ labels: L, kind }: { labels: FormLabels; kind: "contact" | "event" }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const last = useRef(0);
  const ref = useRef<HTMLFormElement>(null);
  const isEvent = kind === "event";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if ((fd.get("company") as string)?.length) return; // honeypot

    const g = (k: string) => ((fd.get(k) as string) ?? "").trim();
    const next: Record<string, string> = {};
    if (!g("name")) next.name = L.required;
    if (!g("email")) next.email = L.required;
    else if (!EMAIL_REGEX.test(g("email"))) next.email = L.invalidEmail;
    if (!g("message") && !isEvent) next.message = L.required;
    if (isEvent && !g("date")) next.date = L.required;
    setErrors(next);
    if (Object.keys(next).length) return;

    const now = Date.now();
    if (now - last.current < MIN_INTERVAL_MS) { setStatus("error"); return; }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) { setStatus("error"); return; }

    const body = isEvent
      ? [
          "[Pedido de orçamento — Trailer]",
          `${L.date}: ${g("date").slice(0, MAX.short)}`,
          `${L.place}: ${g("place").slice(0, MAX.short)}`,
          `${L.guests}: ${g("guests").slice(0, 20)}`,
          "",
          g("message"),
        ].join("\n")
      : g("message");

    setStatus("sending");
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: g("name").slice(0, MAX.name),
          from_email: g("email").slice(0, MAX.email),
          phone: g("phone").slice(0, MAX.phone),
          message: body.slice(0, MAX.message),
        },
        { publicKey },
      );
      last.current = now;
      setStatus("success");
      ref.current?.reset();
    } catch {
      setStatus("error");
    }
  }

  const Err = ({ id }: { id: string }) =>
    errors[id] ? <p id={`${id}-err`} className="text-sm font-medium text-red-700">{errors[id]}</p> : null;
  const lab = "text-sm font-semibold text-tinta/80";

  return (
    <form ref={ref} onSubmit={onSubmit} noValidate className="relative flex flex-col gap-5 rounded-[2rem] bg-white/55 p-6 ring-1 ring-tinta/10 sm:p-9">
      <h2 className="font-display text-[1.6rem] font-extrabold leading-tight tracking-[-0.04em] text-folha">{L.title}</h2>

      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className={lab}>{L.name}</label>
          <input id="name" name="name" type="text" autoComplete="name" maxLength={MAX.name} className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
          <Err id="name" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className={lab}>{L.email}</label>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={MAX.email} className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
          <Err id="email" />
        </div>
      </div>

      <div className={`grid gap-5 ${isEvent ? "sm:grid-cols-2" : ""}`}>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className={lab}>{L.phone} <span className="font-normal text-tinta/70">({L.optional})</span></label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={MAX.phone} className={field} />
        </div>
        {isEvent && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="date" className={lab}>{L.date}</label>
            <input id="date" name="date" type="date" className={field} aria-invalid={!!errors.date} aria-describedby={errors.date ? "date-err" : undefined} />
            <Err id="date" />
          </div>
        )}
      </div>

      {isEvent && (
        <div className="grid gap-5 sm:grid-cols-[1.6fr_1fr]">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="place" className={lab}>{L.place}</label>
            <input id="place" name="place" type="text" maxLength={MAX.short} className={field} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="guests" className={lab}>{L.guests}</label>
            <input id="guests" name="guests" type="number" inputMode="numeric" min={1} max={5000} className={field} />
          </div>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className={lab}>{L.message}{isEvent && <span className="font-normal text-tinta/70"> ({L.optional})</span>}</label>
        <textarea id="message" name="message" rows={isEvent ? 4 : 5} maxLength={MAX.message} className={`${field} h-auto resize-none py-3`} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
        <Err id="message" />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-seiva px-7 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-folha disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? (<><Loader2 className="size-4 animate-spin" aria-hidden="true" />{L.sending}</>) : L.send}
      </button>

      {status === "success" && <p role="status" className="rounded-xl bg-caldo/60 px-4 py-3 text-[15px] font-semibold text-seiva">{L.success}</p>}
      {status === "error" && <p role="alert" className="rounded-xl bg-red-100 px-4 py-3 text-[15px] font-semibold text-red-800">{L.error}</p>}
    </form>
  );
}
