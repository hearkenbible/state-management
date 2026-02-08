import { getRequestEvent } from "$app/server";
import type { LayoutServerLoad, RequestEvent } from "./$types";

import { defaultTheme, defaultZoom, defaultTranslations, defaultOptions, defaultSwitches, defaultMemorizationSettings, defaultClientWidthSettings, defaultTabPanelSettings, defaultBibleChapter, defaultReferenceChapter, defaultPassage } from "$lib/state/domain/defaults";
import { CookieServerAdapter } from "$lib/state/persistence/adapters/CookieServerAdapter.server";
import { createAppState } from "$lib/state/app/createAppState.svelte";
import type { AppState } from "$lib/state/app/createAppState.svelte";
import type { AppStateSnapshot } from "$lib/state/domain/types";

export const load: LayoutServerLoad = async (event) => {
  const { request, cookies, url } = event as RequestEvent;

  function getAccount() {
    const { locals } = getRequestEvent();
    return locals.account;
  }

  const appState: AppState = createAppState({ cookies, adapters: { CookieServerAdapter }, debugHooks: {} });

  const snapshot: AppStateSnapshot = {
    theme: appState.theme.snapshot(),
    zoom: appState.zoom.snapshot(),
    translations: appState.translations.snapshot(),
    options: appState.options.snapshot(),
    switches: appState.switches.snapshot(),
    memorizationSettings: appState.memorizationSettings.snapshot(),
    clientWidthSettings: appState.clientWidthSettings.snapshot(),
    tabPanelSettings: appState.tabPanelSettings.snapshot(),
    bibleChapter: appState.bibleChapter.snapshot(),
    referenceChapter: appState.referenceChapter.snapshot(),
    passage: appState.passage.snapshot(),
    passageLS: appState.passageLS.snapshot(),
  };

  return {
    account: getAccount(),
    state: snapshot,
  };
};
