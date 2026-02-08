import type { ReconcileOptions } from "../types";

// This prevents an error from occuring in the browser when addtional settings are added, causing a cookie to become out of sync
export const persistedOutOfSyncWithDefault = (path: string, defaults: any, persisted: any, options: ReconcileOptions = {}): boolean => {
  const persistedKeys = Object.keys(persisted);
  const defaultKeys = Object.keys(defaults);

  if (options.ignorePaths?.includes(path)) {
    return false;
  }

  const persistedKeysIncludedInDefaults = persistedKeys.every((key) => {
    const defaultHasKey = defaultKeys.includes(key);
    if (!defaultHasKey) {
      console.log(`defaults is missing ${path}.${key}`);
      console.log(`persistedKeys for ${path}: ${persistedKeys}`);
      console.log(`defaultKeys for ${path}: ${defaultKeys}`);
      console.log("persisted: ", persisted);
    }
    return defaultHasKey;
  });
  const defaultKeysIncludedInPersisted = defaultKeys.every((key) => {
    const persistedHasKey = persistedKeys.includes(key);
    if (!persistedHasKey) {
      console.log(`persisted is missing ${path}.${key}`);
      console.log(`persistedKeys for ${path}: ${persistedKeys}`);
      console.log(`defaultKeys for ${path}: ${defaultKeys}`);
      console.log("persisted: ", persisted);
    }
    return persistedHasKey;
  });

  if (!(persistedKeysIncludedInDefaults && defaultKeysIncludedInPersisted)) {
    return true; // mismatch at this level
  }

  // Recursively check nested objects
  return persistedKeys.some((key) => {
    return typeof persisted[key] === "object" && persisted[key] !== null && typeof defaults[key] === "object" && defaults[key] !== null && persistedOutOfSyncWithDefault(`${path}.${key}`, defaults[key], persisted[key], options);
  });

  // Alternative recursive check that is slightly easier to understand (but also not as efficient, because it checks all keys)
  // // Now recursively check nested objects
  // for (const key of persistedKeys) {
  //   if (typeof persisted[key] === "object" && persisted[key] !== null && typeof defaults[key] === "object" && defaults[key] !== null) {
  //     if (persistedOutOfSyncWithDefault(`${path}.${key}`, defaults[key], persisted[key], options)) {
  //       return true; // mismatch found in nested object
  //     }
  //   }
  // }

  // return false; // everything matched
};
