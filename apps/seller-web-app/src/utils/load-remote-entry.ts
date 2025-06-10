export function loadRemoteEntry(
  remoteEntryUrl: string,
  remoteName: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    console.log(`🔄 Loading remote entry for ${remoteName} from ${remoteEntryUrl}`);
    
    // Prevent duplicate loading
    if ((globalThis as unknown as Record<string, unknown>)[remoteName]) {
      console.log(`✅ Remote ${remoteName} already loaded`);
      return resolve();
    }

    const existingScript = document.querySelector(
      `script[src="${remoteEntryUrl}"]`
    );
    if (existingScript) {
      console.log(`🔄 Script already exists for ${remoteEntryUrl}, waiting for load`);
      existingScript.addEventListener('load', () => {
        console.log(`✅ Existing script loaded for ${remoteName}`);
        resolve();
      });
      existingScript.addEventListener('error', () => {
        console.error(`❌ Existing script failed to load for ${remoteName}`);
        reject(new Error(`Failed to load remoteEntry: ${remoteEntryUrl}`));
      });
      return;
    }

    const script = document.createElement('script');
    script.src = remoteEntryUrl;
    // Remove type='module' for better compatibility with federation
    script.async = true;
    script.onload = () => {
      console.log(`✅ Successfully loaded remote entry for ${remoteName}`);
      
      // Debug: Check what was actually exposed
      const globalObj = globalThis as unknown as Record<string, unknown>;
      const availableContainers = Object.keys(globalObj).filter(key => 
        key.includes('web-app') || key.includes('Container') || key === remoteName
      );
      console.log(`🔍 Available containers after loading ${remoteName}:`, availableContainers);
      
      resolve();
    };

    script.onerror = () => {
      console.error(`❌ Failed to load remote entry for ${remoteName} from ${remoteEntryUrl}`);
      reject(new Error(`❌ Failed to load ${remoteEntryUrl}`));
    };

    document.head.appendChild(script);
    console.log(`📦 Added script tag for ${remoteName}`);
  });
}
