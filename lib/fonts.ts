/**
 * Tipografia da Caldicana (self-hosted via @fontsource-variable — sem pedidos ao Google).
 *  - Unbounded: títulos. Larga e redonda, lê-se "futuro" sem perder o lado simpático.
 *  - Onest: texto corrido e interface.
 * Para trocar, edita só este ficheiro (as variáveis CSS mantêm-se).
 */
import localFont from "next/font/local";

export const fontDisplay = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/unbounded/files/unbounded-latin-wght-normal.woff2",
      style: "normal",
    },
  ],
  variable: "--font-display",
  display: "swap",
  weight: "200 900",
});

export const fontSans = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/onest/files/onest-latin-wght-normal.woff2",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
  weight: "100 900",
});

export const fontVariables = `${fontDisplay.variable} ${fontSans.variable}`;
