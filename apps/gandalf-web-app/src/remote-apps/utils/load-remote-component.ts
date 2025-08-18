import { loadRemoteEntry } from './load-remote-entry';
import remotes from './remote-maps.json';

// Declare webpack module federation globals (may not exist in Vite)
declare const __webpack_init_sharing__:
  | ((scope: string) => Promise<void>)
  | undefined;
declare const __webpack_share_scopes__:
  | { default: Record<string, unknown> }
  | undefined;

interface ModuleFederationContainer {
  init: (scope: Record<string, unknown>) => Promise<void>;
  get: (module: string) => Promise<() => { default: unknown }>;
  __initialized?: boolean;
}

export async function loadRemoteComponent<T = unknown>({
  remoteName,
}: {
  remoteName: string;
}): Promise<{ default: T }> {
  const exposedModule = './Module';
  const remoteEntry = remotes[remoteName];

  // 1. Dynamically load remote entry script
  await loadRemoteEntry(remoteEntry, remoteName);

  // 2. Initialize sharing (only if webpack globals exist)
  if (typeof __webpack_init_sharing__ !== 'undefined') {
    await __webpack_init_sharing__('default');
  }

  const container = (window as unknown as Record<string, unknown>)[
    remoteName
  ] as ModuleFederationContainer;
  if (!container) {
    throw new Error(`Container ${remoteName} not found on window`);
  }

  // 3. Initialize the container (only once)
  if (!container.__initialized) {
    const shareScope = __webpack_share_scopes__?.default || {};
    await container.init(shareScope);
    container.__initialized = true;
  }

  // 4. Load the module
  const factory = await container.get(exposedModule);
  const Module = factory();
  return Module as { default: T };
}
