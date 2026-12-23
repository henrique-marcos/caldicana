"use client";
import { useI18n } from "./i18n/context";
import { copy } from "./copy";

export function useCopy() {
  const { locale } = useI18n();
  return copy[locale];
}
