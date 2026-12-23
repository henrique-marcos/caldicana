"use client";

import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { useI18n } from "@/lib/i18n/context";

export default function NotFound() {
  const { t } = useI18n();
  const nf = t.notFound;
  return (
    <>
      <Navbar />
      <main id="main" className="wrap flex min-h-[80svh] flex-col justify-center pb-16 pt-32">
        <p className="font-display text-[clamp(5rem,26vw,14rem)] font-extrabold leading-[0.85] tracking-[-0.06em] text-folha">404</p>
        <h1 className="mt-6 text-2xl font-semibold">{nf.title}</h1>
        <Link href="/" className="mt-8 inline-flex h-12 w-fit items-center rounded-full bg-seiva px-7 text-[15px] font-semibold text-white transition-colors hover:bg-folha">
          {nf.back}
        </Link>
      </main>
      <Footer />
    </>
  );
}
