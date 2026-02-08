import { getPersistedData } from "$lib/state/persistence/helpers/getPersistedData";
import type { ReconcileOptions, DebugHooks } from "$lib/state/persistence/types";
import type { PersistenceAdapter } from "$lib/state/persistence/adapters/PersistenceAdapter.svelte";

type BooleanKeys<T> = {
  [K in keyof T]: T[K] extends boolean ? K : never;
}[keyof T];

export class PersistentState<T extends object> {
  protected name: string;
  protected state = $state<T>(null as unknown as T);
  protected adapter?: PersistenceAdapter<T>;
  protected debug: DebugHooks<any>;

  constructor(name: string, defaultState: T, adapter?: PersistenceAdapter<T>, options: ReconcileOptions = {}, debug: DebugHooks<any> = {}) {
    this.name = name;
    this.adapter = adapter;
    this.debug = debug;

    this.debug.onHydrate?.(defaultState, name);

    const initialState = adapter ? getPersistedData(name, defaultState, adapter, options) : defaultState;
    this.state = initialState;
  }

  /* ------------------ persistence ------------------ */
  protected persist() {
    this.adapter?.save(this.state as T);
    this.debug.onPersist?.($state.snapshot(this.state), this.name, this.adapter?.type);
  }

  get<K extends keyof T>(key: K): T[K] {
    let value = this.state[key];
    this.debug.onGet?.(this.name, key, $state.snapshot(value));
    return this.state[key]!;
  }

  set<K extends keyof T>(key: K, value: T[K]): void {
    const prev = $state.snapshot(this.state[key]);
    this.state[key] = value;
    this.debug.onSet?.(this.name, key, $state.snapshot(value), prev);
    this.persist();
  }

  toggle<K extends BooleanKeys<T>>(key: K): void {
    this.set(key, !this.state[key] as T[K]); // Widen back to T[K]. The cast as T[K] is safe because K is drawn only from BooleanKeys<T>, hence T[K] is exactly boolean.
  }

  get attrs(): T {
    return this.state;
  }

  toJSON(): T {
    return this.state;
  }

  snapshot(): T {
    return this.state;
  }

  set attrs(state: T) {
    const prev = $state.snapshot(this.state);
    this.state = state;
    this.debug.onSetAttrs?.(this.name, $state.snapshot(this.state), prev);
    this.persist();
  }

  setAll(partial: Partial<T>) {
    let value, prev;
    const stateKeys = Object.keys(this.state) as Array<keyof T>;
    for (const key of stateKeys) {
      if (key in partial) {
        prev = $state.snapshot(this.state[key]);
        value = partial[key]!; // as T[typeof key];
        this.state[key] = value;
        this.debug.onSetAll?.(this.name, key, $state.snapshot(value), prev);
      }
    }
    // Object.assign(this.state, partial); // This also works, but doesn't accomodate the fine-grained level of debugging
    // this.state = { ...this.state, ...partial };
    this.persist();
  }
}
