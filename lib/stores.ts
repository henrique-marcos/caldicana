export type StoreId = "agueda" | "aveiro";

export type Store = {
  id: StoreId;
  city: string;
  place?: string;
  street: string;
  postal: string;
  /** Horário diário em minutos desde a meia-noite (igual todos os dias). */
  open: number;
  close: number;
  mapsUrl: string;
  embed?: string;
};

const hm = (h: number, m = 0) => h * 60 + m;

// ⚠ Águeda: horário e morada vêm da página do Uber Eats (14:00–22:45).
//   A segunda-feira aparece sem horário no Uber Eats — confirmar se abre.
export const STORES: Store[] = [
  {
    id: "agueda",
    city: "Águeda",
    street: "Rua Tenente Coronel Albano de Mello, 157",
    postal: "3750-123 Águeda",
    open: hm(14),
    close: hm(22, 45),
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua+Tenente+Coronel+Albano+de+Mello+157+3750-123+%C3%81gueda",
  },
  {
    id: "aveiro",
    city: "Aveiro",
    place: "Centro Comercial OITA · 2.º andar, loja 406",
    street: "Av. Dr. Lourenço Peixinho, 146",
    postal: "3800-160 Aveiro",
    open: hm(11),
    close: hm(21),
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Caldicana+Av.+Dr.+Louren%C3%A7o+Peixinho+146+3800-160+Aveiro",
  },
];

export const fmt = (mins: number) =>
  `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;

export const hoursLabel = (s: Store) => `${fmt(s.open)} – ${fmt(s.close)}`;

/** Minutos desde a meia-noite, hora de Portugal continental, independente do fuso do visitante. */
export function lisbonMinutes(now = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Lisbon",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return h * 60 + m;
}

export function isOpenNow(s: Store, now = new Date()): boolean {
  const t = lisbonMinutes(now);
  return t >= s.open && t < s.close;
}
