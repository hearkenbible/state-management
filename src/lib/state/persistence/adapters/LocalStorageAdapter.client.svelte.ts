import { PersistenceAdapter } from "./PersistenceAdapter.svelte";

export class LocalStorageAdapter<T> extends PersistenceAdapter<T> {
  constructor(key: string) {
    super("local storage", key);
  }

  load() {
    const raw = localStorage.getItem(this.key);
    return raw ? JSON.parse(raw) : null;
  }
  save(state: T) {
    localStorage.setItem(this.key, JSON.stringify(state));
  }
  clear() {
    localStorage.removeItem(this.key);
  }
}
