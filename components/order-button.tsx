"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import { ORDER_PLATFORMS, EXTERNAL_LINK_PROPS } from "@/lib/links";

/** Botão "Pedir online": abre uma pequena lista com as plataformas de entrega (Uber Eats, Bolt Food). */
export default function OrderButton({
  label, className, wrapperClassName = "", align = "left", direction = "down", dot = false,
}: {
  label: string; className: string; wrapperClassName?: string; align?: "left" | "right"; direction?: "down" | "up"; dot?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div ref={wrap} className={`relative inline-block ${wrapperClassName}`}>
      <button ref={btn} type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls={id} className={className}>
        {dot && <span className="size-2 rounded-full bg-mel" aria-hidden="true" />}
        {label}
        <ChevronDown className={`size-4 transition-transform ${open !== (direction === "up") ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <ul id={id} className={`absolute z-50 min-w-[210px] ${direction === "up" ? "bottom-full mb-2" : "top-full mt-2"} overflow-hidden rounded-2xl bg-seiva p-1.5 text-white shadow-2xl ring-1 ring-white/10 ${align === "right" ? "right-0" : "left-0"}`}>
          {ORDER_PLATFORMS.map((p) => (
            <li key={p.id}>
              <a
                href={p.url}
                {...EXTERNAL_LINK_PROPS}
                onClick={() => setOpen(false)}
                className="flex h-12 items-center justify-between gap-6 rounded-xl px-4 text-[15px] font-semibold transition-colors hover:bg-white/10"
              >
                {p.name}
                <ExternalLink className="size-4 text-caldo" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
