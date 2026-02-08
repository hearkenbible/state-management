import type { ReconcileOptions } from "../types";

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function reconcile<T>(path = "", defaults: T, persisted: unknown, options: ReconcileOptions = {}): T {
  if (options.ignorePaths?.includes(path)) {
    return (persisted ?? defaults) as T;
  }
  if (typeof defaults !== typeof persisted) {
    return defaults;
  }
  if (typeof defaults !== "object" || defaults === null) {
    return persisted as T;
  }
  if (Array.isArray(defaults)) {
    return Array.isArray(persisted) ? (persisted as T) : defaults;
  }
  if (!isPlainObject(persisted)) {
    return defaults;
  }

  // typeof persisted is plain object
  const result = {} as T;
  for (const key of Object.keys(defaults) as (keyof T)[]) {
    const nextPath = path ? `${path}.${String(key)}` : String(key);
    result[key] = reconcile(nextPath, defaults[key], (persisted as any)[key], options);
  }
  return result;
}
