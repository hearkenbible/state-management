import { browser } from "$app/environment";
import { PersistentState } from "$lib/state/persistence/classes/PersistentState.svelte";
import { Translations } from "$lib/state/persistence/classes/Translations.svelte";
import { defaultTheme, defaultZoom, defaultTranslations, defaultOptions, defaultSwitches, defaultMemorizationSettings, defaultClientWidthSettings, defaultTabPanelSettings, defaultBibleChapter, defaultReferenceChapter, defaultPassage, defaultPassageLS } from "$lib/state/domain/defaults";
import type { Cookies } from "@sveltejs/kit";
import type { AppStateSnapshot } from "$lib/state/domain/types";
import type { AdapterConstructorMap, DebugHooks, PersistenceAdapterConstructor } from "$lib/state/persistence/types";
import type { PersistenceAdapter } from "$lib/state/persistence/adapters/PersistenceAdapter.svelte";

export function createAppState(options: { cookies?: Cookies; snapshot?: AppStateSnapshot; adapters?: Partial<AdapterConstructorMap>; debugHooks?: DebugHooks<any> }) {
  const { cookies, snapshot, adapters, debugHooks } = options;

  // Example function that accepts a concrete constructor
  function createInstance<T>(ctor: PersistenceAdapterConstructor, ...args: any[]): PersistenceAdapter<T> {
    return new ctor(...args);
  }

  const getAdapter = <T>(name: string) => {
    let adapter;

    if (cookies && adapters?.CookieServerAdapter) {
      adapter = new adapters.CookieServerAdapter<T>(name, cookies);
      // adapter = createInstance<T>(adapters.CookieServerAdapter, name, cookies);
    } else if (browser && adapters?.CookieClientAdapter) {
      adapter = new adapters.CookieClientAdapter<T>(name);
    } else {
      adapter = undefined;
    }

    return adapter;
  };

  return {
    theme: new PersistentState("theme", snapshot?.theme ?? defaultTheme, getAdapter("theme"), {}, debugHooks),
    zoom: new PersistentState("zoom", snapshot?.zoom ?? defaultZoom, getAdapter("zoom"), {}, debugHooks),
    translations: new Translations("translations", snapshot?.translations ?? defaultTranslations, getAdapter("translations"), { ignorePaths: ["translations.enabledTranslations", "translations.selectedTranslations"] }, debugHooks),
    options: new PersistentState("options", snapshot?.options ?? defaultOptions, getAdapter("options"), {}, debugHooks),
    switches: new PersistentState("switches", snapshot?.switches ?? defaultSwitches, getAdapter("switches"), {}, debugHooks),
    memorizationSettings: new PersistentState("memorizationSettings", snapshot?.memorizationSettings ?? defaultMemorizationSettings, getAdapter("memorizationSettings"), {}, debugHooks),
    clientWidthSettings: new PersistentState("clientWidthSettings", snapshot?.clientWidthSettings ?? defaultClientWidthSettings, getAdapter("clientWidthSettings"), {}, debugHooks),
    tabPanelSettings: new PersistentState("tabPanelSettings", snapshot?.tabPanelSettings ?? defaultTabPanelSettings, getAdapter("tabPanelSettings"), {}, debugHooks),
    bibleChapter: new PersistentState("bibleChapter", snapshot?.bibleChapter ?? defaultBibleChapter, getAdapter("bibleChapter"), {}, debugHooks),
    referenceChapter: new PersistentState("referenceChapter", snapshot?.referenceChapter ?? defaultReferenceChapter, getAdapter("referenceChapter"), {}, debugHooks),
    passage: new PersistentState("passage", snapshot?.passage ?? defaultPassage, getAdapter("passage"), {}, debugHooks),
    passageLS: new PersistentState("passageLS", snapshot?.passageLS ?? defaultPassageLS, cookies ? undefined : browser && adapters.LocalStorageAdapter ? new adapters.LocalStorageAdapter("passageLS") : undefined, { ignorePaths: ["passageLS.item.translations", "passageLS.text"] }, debugHooks),
  };
}

export type AppState = ReturnType<typeof createAppState>;
