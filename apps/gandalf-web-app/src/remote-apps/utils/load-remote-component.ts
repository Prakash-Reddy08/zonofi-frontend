// load-remote-component.ts (Vite host ➜ Webpack remote)
import { loadRemoteEntry } from './load-remote-entry';
import remotes from './remote-maps.json';

// Import host's React so we can share it with the remote
import * as ReactNS from 'react';
import * as ReactDOMNS from 'react-dom';
import jsxRuntime from 'react/jsx-runtime';

// webpack-style container interface
interface ModuleFederationContainer {
  init: (shareScope: Record<string, any>) => Promise<void>;
  get: (exposedModule: string) => Promise<() => any>;
  __initialized?: boolean;
}

// Build a minimal webpack share record from an ESM namespace
function asShareRecord(ns: any, from = 'vite') {
  return {
    // Webpack expects an object with a `get()` that returns a factory
    get: () => () => ns,
    // The rest are hints for the federation runtime
    loaded: 1,
    from,
    eager: false,
  };
}

// Create a default share scope that provides React from the Vite host
function createDefaultShareScope() {
  const reactVersion = (ReactNS as any).version ?? '18.0.0';
  const reactDomVersion = (ReactDOMNS as any).version ?? reactVersion;

  return {
    react: {
      [reactVersion]: asShareRecord(ReactNS),
    },
    'react-dom': {
      [reactDomVersion]: asShareRecord(ReactDOMNS),
    },
    // Many React libraries require this subpath explicitly
    'react/jsx-runtime': {
      [reactVersion]: asShareRecord(jsxRuntime),
    },
  };
}

declare global {
  // Optional globals if you later add a federation plugin
  // eslint-disable-next-line no-var
  var __webpack_share_scopes__: { default?: Record<string, any> } | undefined;
  // eslint-disable-next-line no-var
  var __webpack_init_sharing__: ((scope: string) => Promise<void>) | undefined;
}

export async function loadRemoteComponent<T = unknown>({
  remoteName,
  exposedModule = './Module', // keep your default, override if needed
}: {
  remoteName: string;
  exposedModule?: string;
}): Promise<{ default: T }> {
  const remoteEntry = remotes[remoteName];
  if (!remoteEntry) {
    throw new Error(`Remote "${remoteName}" not found in remote-maps.json`);
  }

  // 1) Inject the remoteEntry script (idempotent)
  await loadRemoteEntry(remoteEntry, remoteName);

  // 2) Get the container from window
  const container = (window as any)[remoteName] as
    | ModuleFederationContainer
    | undefined;
  if (!container) {
    throw new Error(
      `Container "${remoteName}" not found on window after loading ${remoteEntry}`
    );
  }

  // 3) Initialize share scope (plugin path or manual path)
  // If a webpack-compatible init is available, call it first so global share scope exists
  if (typeof globalThis.__webpack_init_sharing__ === 'function') {
    await globalThis.__webpack_init_sharing__('default');
  }

  // Ensure a default share scope exists for our manual init
  const shareScope =
    (globalThis.__webpack_share_scopes__?.default as
      | Record<string, any>
      | undefined) ?? createDefaultShareScope();

  // Also publish it to the global so subsequent remotes can reuse it
  globalThis.__webpack_share_scopes__ =
    globalThis.__webpack_share_scopes__ || {};
  globalThis.__webpack_share_scopes__.default =
    globalThis.__webpack_share_scopes__.default || shareScope;

  // 4) Initialize the container (only once)
  if (!container.__initialized) {
    await container.init(globalThis.__webpack_share_scopes__.default);
    container.__initialized = true;
  }

  // 5) Load the exposed module factory and execute it
  const factory = await container.get(exposedModule);
  const mod = factory();
  return mod as { default: T };
}
