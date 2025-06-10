import { loadRemoteEntry } from './load-remote-entry';
import remotes from '../../remotes-map.json';
import { ComponentType } from 'react';
import * as React from 'react';

// Type definitions for Vite Module Federation
interface RemoteContainer {
  init?: () => Promise<void>;
  get: (module: string) => Promise<() => Record<string, unknown>>;
}

// Production fallback URLs
const PRODUCTION_REMOTES = {
  'commerce-web-app': 'https://d1zdrwk5cl2yz4.cloudfront.net/remoteEntry.js',
  'comms-web-app': 'https://d2cw6sl2ssxnsz.cloudfront.net/remoteEntry.js',
  'super-admin-web-app': 'https://dn7mvfq2zxejd.cloudfront.net/remoteEntry.js',
  'support-web-app': 'https://d27auggpy3wbyi.cloudfront.net/remoteEntry.js'
};

/**
 * Get the remote entry URL with fallback logic
 */
function getRemoteEntryUrl(remoteName: string): string {
  const localUrl = remotes[remoteName as keyof typeof remotes];
  const prodUrl = PRODUCTION_REMOTES[remoteName as keyof typeof PRODUCTION_REMOTES];
  
  // In development, prefer local URLs but fallback to production
  if (process.env.NODE_ENV === 'development') {
    return localUrl || prodUrl;
  }
  
  // In production, prefer production URLs
  return prodUrl || localUrl;
}

/**
 * Create a fallback component when remote loading fails
 */
function createFallbackComponent(remoteName: string): ComponentType {
  return function FallbackComponent() {
    return React.createElement('div', {
      style: { 
        padding: '20px', 
        textAlign: 'center', 
        border: '2px dashed #ccc', 
        borderRadius: '8px',
        margin: '20px'
      }
    }, [
      React.createElement('h3', { key: 'title' }, `🚧 ${remoteName} Unavailable`),
      React.createElement('p', { key: 'desc' }, `The ${remoteName} module is currently unavailable.`),
      React.createElement('p', { key: 'reason' }, 'This could be because:'),
      React.createElement('ul', { 
        key: 'list',
        style: { textAlign: 'left', display: 'inline-block' }
      }, [
        React.createElement('li', { key: '1' }, 'The remote service is not running'),
        React.createElement('li', { key: '2' }, 'There\'s a network connectivity issue'),
        React.createElement('li', { key: '3' }, 'The remote app is still using Webpack federation')
      ]),
      React.createElement('p', { key: 'note' }, 
        React.createElement('small', {}, 'Check the console for more details.')
      )
    ]);
  };
}

/**
 * Load a remote component from another micro-frontend using Vite Module Federation
 * 
 * This function has been updated to work with Vite instead of Webpack. It loads remote
 * components dynamically at runtime from other micro-frontend applications.
 * 
 * @example
 * ```typescript
 * // Basic usage with React.lazy (recommended)
 * const RemoteApp = React.lazy(() =>
 *   loadRemoteComponent({
 *     remoteName: 'support-web-app',
 *     exposedModule: './Module'
 *   })
 * );
 * 
 * // Usage in component
 * function MyComponent() {
 *   return (
 *     <Suspense fallback={<div>Loading...</div>}>
 *       <RemoteApp />
 *     </Suspense>
 *   );
 * }
 * ```
 * 
 * @example
 * ```typescript
 * // Advanced usage with error handling
 * const loadRemoteApp = async () => {
 *   try {
 *     const module = await loadRemoteComponent({
 *       remoteName: 'commerce-web-app',
 *       exposedModule: './SpecificComponent'
 *     });
 *     return module.default;
 *   } catch (error) {
 *     console.error('Failed to load remote component:', error);
 *     return null;
 *   }
 * };
 * ```
 * 
 * @param remoteName - The name of the remote app (must match vite.config.ts remotes)
 * @param exposedModule - The module path exposed by the remote app (default: './Module')
 * @param enableFallback - Whether to return a fallback component on error (default: true)
 * @returns Promise that resolves to the loaded module with default export
 */
export async function loadRemoteComponent<T = ComponentType<unknown>>({
  remoteName,
  exposedModule = './Module',
  enableFallback = true,
}: {
  remoteName: string;
  exposedModule?: string;
  enableFallback?: boolean;
}): Promise<{ default: T }> {
  try {
    // Get the remote entry URL with fallback logic
    const remoteEntry = getRemoteEntryUrl(remoteName);
    if (!remoteEntry) {
      throw new Error(`Remote "${remoteName}" not found in remotes configuration`);
    }

    console.log(`🔄 Loading remote: ${remoteName} from ${remoteEntry}`);

    // 1. Dynamically load remote entry script
    await loadRemoteEntry(remoteEntry, remoteName);

    // 2. Wait for the remote container to be available
    await waitForRemoteContainer(remoteName);

    // 3. Get the container from window
    const container = getRemoteContainer(remoteName);
    if (!container) {
      throw new Error(`Container ${remoteName} not found after loading`);
    }

    console.log(`✅ Container ${remoteName} found:`, container);

    // 4. Initialize the container if it has an init method (Vite federation style)
    if (container.init && typeof container.init === 'function') {
      try {
        console.log(`🔧 Initializing container ${remoteName}`);
        await container.init();
        console.log(`✅ Container ${remoteName} initialized`);
      } catch (error) {
        console.warn(`⚠️ Failed to initialize container ${remoteName}:`, error);
        // Continue anyway, some containers might not need initialization
      }
    }

    // 5. Load the exposed module
    if (!container.get || typeof container.get !== 'function') {
      throw new Error(`Container ${remoteName} does not expose a 'get' method`);
    }

    console.log(`📦 Loading module ${exposedModule} from ${remoteName}`);
    const factory = await container.get(exposedModule);
    if (!factory || typeof factory !== 'function') {
      throw new Error(`Failed to get factory for module ${exposedModule} from ${remoteName}`);
    }

    const Module = factory();
    console.log(`✅ Module ${exposedModule} loaded successfully from ${remoteName}`);
    
    // Ensure the module has a default export
    if (!Module || typeof Module !== 'object' || !('default' in Module)) {
      return { default: Module as T };
    }
    
    return Module as { default: T };
  } catch (error) {
    console.error(`❌ Failed to load remote component from ${remoteName}:`, error);
    
    if (enableFallback) {
      console.log(`🔄 Returning fallback component for ${remoteName}`);
      return { default: createFallbackComponent(remoteName) as T };
    }
    
    throw error;
  }
}

/**
 * Get the remote container from the global object, checking multiple possible locations
 */
function getRemoteContainer(remoteName: string): RemoteContainer | null {
  const globalObj = globalThis as unknown as Record<string, unknown>;
  
  // Debug: Log all available properties on globalThis that might be containers
  console.log(`🔍 Checking for container ${remoteName}. Available global properties:`, 
    Object.keys(globalObj).filter(key => key.includes('web-app') || key === remoteName)
  );

  // Try different container name patterns
  const possibleNames = [
    remoteName,                           // comms-web-app
    remoteName.replace(/-/g, '_'),       // comms_web_app
    remoteName.replace(/-/g, ''),        // commswebapp
    `${remoteName}Container`,            // comms-web-appContainer
    `${remoteName}_container`,           // comms-web-app_container
  ];

  for (const name of possibleNames) {
    const container = globalObj[name];
    if (container && typeof container === 'object') {
      console.log(`✅ Found container at globalThis.${name}:`, container);
      return container as RemoteContainer;
    }
  }

  // Check if it's available on window (for backward compatibility)
  if (typeof window !== 'undefined') {
    const windowObj = window as unknown as Record<string, unknown>;
    for (const name of possibleNames) {
      const container = windowObj[name];
      if (container && typeof container === 'object') {
        console.log(`✅ Found container at window.${name}:`, container);
        return container as RemoteContainer;
      }
    }
  }

  return null;
}

/**
 * Wait for the remote container to be available on the global object
 */
function waitForRemoteContainer(remoteName: string, timeout = 10000): Promise<void> {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    let attempts = 0;
    
    const checkContainer = () => {
      attempts++;
      console.log(`🔍 Attempt ${attempts}: Checking for container ${remoteName}`);
      
      if (getRemoteContainer(remoteName)) {
        console.log(`✅ Container ${remoteName} found after ${attempts} attempts`);
        resolve();
        return;
      }
      
      if (Date.now() - startTime > timeout) {
        console.error(`❌ Timeout waiting for container ${remoteName} after ${attempts} attempts`);
        console.error(`Available global properties:`, Object.keys(globalThis).filter(key => 
          key.includes('web') || key.includes('app') || key.includes('remote')
        ));
        reject(new Error(`Timeout waiting for remote container ${remoteName}. Available containers: ${
          Object.keys(globalThis as unknown as Record<string, unknown>)
            .filter(key => key.includes('web-app') || key.includes('Container'))
            .join(', ') || 'none'
        }`));
        return;
      }
      
      // Check again after a short delay
      setTimeout(checkContainer, 100);
    };
    
    checkContainer();
  });
}

/**
 * Alternative approach using dynamic imports (for Vite federation)
 * This can be used if the above approach doesn't work
 */
export async function loadRemoteComponentViaImport<T = ComponentType<unknown>>({
  remoteName,
  exposedModule = './Module',
}: {
  remoteName: string;
  exposedModule?: string;
}): Promise<{ default: T }> {
  try {
    // For Vite federation, we can try direct dynamic import
    const remoteUrl = remotes[remoteName as keyof typeof remotes];
    if (!remoteUrl) {
      throw new Error(`Remote "${remoteName}" not found in remotes configuration`);
    }

    // Construct the import URL for the exposed module
    // This assumes the remote is configured properly in vite.config.ts
    const moduleUrl = `${remoteName}${exposedModule}`;
    
    console.log(`🔄 Attempting dynamic import: ${moduleUrl}`);
    
    // Use dynamic import to load the remote module
    const Module = await import(/* @vite-ignore */ moduleUrl);
    return Module;
  } catch (error) {
    console.error(`❌ Failed to load remote component via import from ${remoteName}:`, error);
    throw error;
  }
}
