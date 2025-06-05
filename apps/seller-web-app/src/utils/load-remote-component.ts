import { loadRemoteEntry } from './load-remote-entry';

export async function loadRemoteComponent<T = any>({
  remoteName,
  remoteEntry,
  exposedModule,
}: {
  remoteName: string;
  remoteEntry: string;
  exposedModule: string;
}): Promise<{ default: T }> {
  // 1. Dynamically load remote entry script
  await loadRemoteEntry(remoteEntry, remoteName);

  // 2. Initialize sharing
  await __webpack_init_sharing__('default');

  const container = (window as any)[remoteName];
  if (!container) {
    throw new Error(`Container ${remoteName} not found on window`);
  }

  // 3. Initialize the container (only once)
  if (!container.__initialized) {
    await container.init(__webpack_share_scopes__.default);
    container.__initialized = true;
  }

  // 4. Load the module
  const factory = await container.get(exposedModule);
  const Module = factory();
  return Module;
}
