<script lang="ts">
  import { page } from "$app/state";
  import { setContext, onMount, type Snippet } from "svelte";
  import type { PageData } from "./$types";

  import "../../style/app.scss";

  import { useTheme, useZoom, useOptions, useSwitches } from "$lib/state/app/context";
  import { CookieClientAdapter } from "$lib/state/persistence/adapters/CookieClientAdapter.client.svelte";
  import { LocalStorageAdapter } from "$lib/state/persistence/adapters/LocalStorageAdapter.client.svelte";
  import { createAppState } from "$lib/state/app/createAppState.svelte";

  import type { AppState } from "$lib/state/app/createAppState.svelte";
  import type { SwitchKey } from "$lib/state/domain/types";
  import type { DebugHooks } from "$lib/state/persistence/types";

  interface Props {
    data: PageData;
    children: Snippet;
  }

  let { data, children }: Props = $props();
  let activeUrl = page.url.pathname;
  let debugHooks: DebugHooks<any> = {};

  if (activeUrl === "/topics/state_management_in_sveltekit" && page.url.searchParams.size === 0) {
    debugHooks = {
      onSet: (name, key, value, prev) => console.debug(`[AppState] set ${String(name)}.${String(key)}: `, value, `\n\t\t   previous value: `, prev),
      onSetAll: (name, key, value, prev) => console.debug(`[AppState] setAll ${String(name)}.${String(key)}: `, value, `\n\t\t   previous value: `, prev),
      onSetAttrs: (name, value, prev) => console.debug(`[AppState] setAttrs ${String(name)}: `, value, `\n\t\t   previous value: `, prev),
      onGet: (name, key, value) => console.debug(`[AppState] get: ${String(name)}.${String(key)} =`, value),
      onHydrate: (snapshot, name) => console.debug(`[AppState] hydrate, ${String(name)}:`, snapshot),
      onPersist: (snapshot, name, type) => console.debug(`[AppState] persist ${type}: ${name}`, snapshot),
    };
  }

  const appState: AppState = createAppState({ snapshot: (() => data.state)(), adapters: { CookieClientAdapter, LocalStorageAdapter }, debugHooks });
  setContext("appState", appState);

  const theme = useTheme();
  const zoom = useZoom();
  const zoomSettings = $derived(zoom.attrs);
  const switches = useSwitches();
  const options = useOptions();
</script>
