import type { Cookies } from "@sveltejs/kit";
import { PersistenceAdapter } from "./PersistenceAdapter.svelte";

const expiresAt = new Date(Date.now() + 31536000 * 1000); // 31536000 = 1 year in seconds

export class CookieServerAdapter<T> extends PersistenceAdapter<T> {
  private cookies;
  constructor(key: string, cookies: Cookies) {
    super("cookie", key);
    this.cookies = cookies;
  }
  load() {
    const raw = this.cookies.get(this.key);
    return raw ? JSON.parse(raw) : null;
  }
  save(state: T) {
    // console.log("Server: setting cookie: ", key, ", state: ", state);
    this.cookies.set(this.key, JSON.stringify(state), {
      encode: (value) => value, // This function prevents URL encoding
      expires: expiresAt,
      path: "/",
      httpOnly: false,
      sameSite: "lax",
      secure: true, // process.env.NODE_ENV === 'production',
    });
  }
  clear() {
    this.cookies.delete(this.key, { path: "/" });
  }
}
