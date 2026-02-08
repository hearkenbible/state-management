import { getCookie, setCookie } from "$lib/shared/cookies";
import { browser } from "$app/environment";
import { PersistenceAdapter } from "$lib/state/persistence/adapters/PersistenceAdapter.svelte";

export class CookieClientAdapter<T> extends PersistenceAdapter<T> {
  constructor(key: string) {
    super("cookie", key);
  }
  load() {
    // const match = document.cookie.match(new RegExp(`(^| )${this.key}=([^;]+)`));
    // return match ? JSON.parse(decodeURIComponent(match[2])) : null;

    if (browser && getCookie(this.key)) {
      const cookie = JSON.parse(getCookie(this.key));
      return cookie;
    }
  }
  save(state: T) {
    // document.cookie = `${this.key}=${encodeURIComponent(JSON.stringify(state))}; path=/`;

    if (!browser) return;
    setCookie(this.key, JSON.stringify(state));
  }
  clear() {
    document.cookie = `${this.key}=; Max-Age=0; path=/`;
  }
}
