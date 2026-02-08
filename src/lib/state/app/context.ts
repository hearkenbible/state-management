import { getContext } from "svelte";
import type { AppState } from "$lib/state/app/createAppState.svelte";

export function useTheme() {
  const { theme } = getContext<AppState>("appState");
  return theme;
}

export function useZoom() {
  const { zoom } = getContext<AppState>("appState");
  return zoom;
}

export function useTranslations() {
  const { translations } = getContext<AppState>("appState");
  return translations;
}

export function useOptions() {
  const { options } = getContext<AppState>("appState");
  return options;
}

export function useSwitches() {
  const { switches } = getContext<AppState>("appState");
  return switches;
}

export function useMemorizationSettings() {
  const { memorizationSettings } = getContext<AppState>("appState");
  return memorizationSettings;
}

export function useClientWidthSettings() {
  const { clientWidthSettings } = getContext<AppState>("appState");
  return clientWidthSettings;
}

export function useTabPanelSettings() {
  const { tabPanelSettings } = getContext<AppState>("appState");
  return tabPanelSettings;
}

export function useBibleChapter() {
  const { bibleChapter } = getContext<AppState>("appState");
  return bibleChapter;
}

export function useReferenceChapter() {
  const { referenceChapter } = getContext<AppState>("appState");
  return referenceChapter;
}

export function usePassage() {
  const { passage } = getContext<AppState>("appState");
  return passage;
}

export function usePassageLS() {
  const { passageLS } = getContext<AppState>("appState");
  return passageLS;
}
