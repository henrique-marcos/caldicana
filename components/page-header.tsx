export function PageHeader({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <header className="wrap pb-10 pt-[calc(68px+3.5rem)] sm:pb-14 sm:pt-[calc(76px+5rem)]">
      <h1 className="font-display text-[clamp(2.6rem,10vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-folha">{title}</h1>
      {subtitle && <p className="mt-5 max-w-xl text-lg leading-relaxed text-tinta/75 text-pretty sm:text-xl">{subtitle}</p>}
      {children}
    </header>
  );
}
