import { page } from "$app/state";
import { PersistentState } from "./PersistentState.svelte";
import type { ReconcileOptions, DebugHooks } from "$lib/state/persistence/types";
import type { PersistenceAdapter } from "$lib/state/persistence/adapters/PersistenceAdapter.svelte";
import type { TranslationKey, TranslationSet, TranslationState } from "$lib/state/domain/types";

export class Translations extends PersistentState<TranslationState> {
  // Logically, nonState is state, just not Svelte $state(). This special case for translations prevents the following error:
  // client.js:373 Uncaught (in promise) Svelte error: state_unsafe_mutation
  // Updating state inside `$derived(...)`, `$inspect(...)` or a template expression is forbidden. If the value should not be reactive, declare it without `$state`
  private readonly nonState: Partial<TranslationState> = new Object();

  constructor(name: string, defaultState: TranslationState, adapter?: PersistenceAdapter<TranslationState>, options: ReconcileOptions = {}, debug: DebugHooks<any> = {}) {
    super(name, defaultState, adapter, options, debug);

    // special 1-off case where we are purposefully excluding enabledTranslations from this.state to get around an otherwise error resulting from use of Svelte's $state()
    this.nonState = { enabledTranslations: this.state.enabledTranslations };
  }

  /* ------------------ persistence ------------------ */
  protected persist() {
    this.adapter?.save({ ...this.state, enabledTranslations: this.nonState.enabledTranslations } as TranslationState);
  }

  updateEnabledTranslations() {
    let filterTranslations = true; // filter or disable translations
    let translationsObj = $state.snapshot(this.attrs.translations);
    let enabledTranslations;

    let path = page.url.pathname;
    if (path) {
      if (path.includes("books") || path.includes("topics") || path.includes("/b/")) {
        let openTranslations = ["ASV", "BSB", "KJV", "WEB"];
        const limitTranslations = path !== "/topics/about";

        for (const key in translationsObj) {
          if (limitTranslations && !openTranslations.includes(key)) {
            translationsObj[key as TranslationKey].enabled = false;
          } else {
            translationsObj[key as TranslationKey].enabled = true;
          }
        }
      }
    }

    if (filterTranslations) {
      // The code below filters the translations out of the list rather than simply disabling them
      enabledTranslations = Object.keys(translationsObj).reduce((result: TranslationSet, key) => {
        let k = key as TranslationKey;
        if (translationsObj[k].enabled) {
          result[k] = translationsObj[k];
        }
        return result;
      }, {} as TranslationSet);
    } else {
      enabledTranslations = translationsObj;
    }

    this.nonState.enabledTranslations = enabledTranslations;
    this.persist();
  }

  get enabledTranslations(): Partial<TranslationSet> {
    this.updateEnabledTranslations();
    return this.nonState.enabledTranslations!;
  }
}
