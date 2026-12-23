export const UBER_EATS_URL =
  "https://www.ubereats.com/pt/store/caldicana/9162SuPrXZCeLVYhvYw7dA?diningMode=DELIVERY&ps=1&surfaceName=";

export const INSTAGRAM_URL = "https://instagram.com/caldicana.pt";

export const INSTAGRAM_HANDLE = "@caldicana.pt";

export const EXTERNAL_LINK_PROPS = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

export const WHATSAPP_URL = "https://wa.me/351926981049";
export const PHONE_URL = "tel:+351926981049";
export const PHONE_LABEL = "+351 926 981 049";
export const BUILDER_NAME = "WebSkale";

// Sem o "?utm_source=google_integration" do link original: é só rastreio e atribuiria as visitas ao Google.
export const BOLT_FOOD_URL = "https://food.bolt.eu/en/839-aveiro/p/5662989-caldicana/";

export const ORDER_PLATFORMS = [
  { id: "uber", name: "Uber Eats", url: UBER_EATS_URL },
  { id: "bolt", name: "Bolt Food", url: BOLT_FOOD_URL },
] as const;
