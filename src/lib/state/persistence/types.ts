import type { Cookies } from "@sveltejs/kit";
import type { PersistenceAdapter } from "./adapters/PersistenceAdapter.svelte";
import type { CookieServerAdapter } from "./adapters/CookieServerAdapter.server";
import type { CookieClientAdapter } from "./adapters/CookieClientAdapter.client.svelte";
import type { LocalStorageAdapter } from "./adapters/LocalStorageAdapter.client.svelte";

export type PersistenceAdapterConstructor = new <T>(...args: any[]) => PersistenceAdapter<T>;
export type CookieServerAdapterConstructor = new <T>(key: string, cookies: Cookies) => CookieServerAdapter<T>;
export type CookieClientAdapterConstructor = new <T>(key: string) => CookieClientAdapter<T>;
export type LocalStorageAdapterConstructor = new <T>(key: string) => LocalStorageAdapter<T>;

export const adapterKeys = ["CookieServerAdapter", "CookieClientAdapter", "LocalStorageAdapter"] as const;
export type AdapterKey = (typeof adapterKeys)[number];

export type AdapterConstructorMap = {
  CookieServerAdapter: CookieServerAdapterConstructor;
  CookieClientAdapter: CookieClientAdapterConstructor;
  LocalStorageAdapter: LocalStorageAdapterConstructor;
};

export type ReconcileOptions = {
  ignorePaths?: string[];
};

export interface DebugHooks<T> {
  onSet?: (name: string, key: keyof T, value: any, prev: any) => void;
  onSetAll?: (name: string, key: keyof T, value: any, prev: any) => void;
  onSetAttrs?: (name: string, value: any, prev: any) => void;
  onGet?: (name: string, key: keyof T, value: any) => void;
  onSnapshot?: (snapshot: T) => void;
  onHydrate?: (snapshot: T, name: string) => void;
  onPersist?: (snapshot: T, name: string, type?: string) => void;
  adapter?: boolean;
}
