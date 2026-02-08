import { persistedOutOfSyncWithDefault } from "./persistedOutOfSyncWithDefault";
import { reconcile } from "./reconcile";
import type { ReconcileOptions } from "../types";
import type { PersistenceAdapter } from "$lib/state/persistence/adapters/PersistenceAdapter.svelte";
const DEBUG = false;

export function getPersistedData<T extends object>(name: string, defaults: T, adapter: PersistenceAdapter<T>, options: ReconcileOptions = {}): T {
  const persisted = adapter.load() as T;

  const outOfSync = persisted && persistedOutOfSyncWithDefault(name, defaults, persisted, options);

  if (persisted && outOfSync) {
    const reconciled = reconcile(name, defaults, persisted, options);

    adapter.save(reconciled);

    if (DEBUG) console.log(`${name}: reconciled`);
    return reconciled;
  } else if (persisted) {
    if (DEBUG) console.log(`${name}: persisted`);
    return persisted;
  } else {
    if (DEBUG) console.log(`${name}: defaults`);
    return defaults;
  }
}
