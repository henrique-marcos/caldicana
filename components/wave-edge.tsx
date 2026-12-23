/** Borda ondulada estática (a mesma onda do hero) para ligar secções. Posiciona-se acima do pai. */
export function WaveEdge({ color, flip = false, className = "" }: { color: string; flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 bottom-full h-[clamp(14px,2.4vw,34px)] w-full ${flip ? "-scale-y-100" : ""} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 40V20Q90 0 180 20T360 20T540 20T720 20T900 20T1080 20T1260 20T1440 20V40Z" fill={color} />
    </svg>
  );
}
