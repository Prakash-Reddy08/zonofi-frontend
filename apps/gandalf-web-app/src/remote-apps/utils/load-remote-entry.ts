export function loadRemoteEntry(
  remoteEntryUrl: string,
  remoteName: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    // Prevent duplicate loading
    if ((window as any)[remoteName]) {
      return resolve();
    }

    const existingScript = document.querySelector(
      `script[src="${remoteEntryUrl}"]`
    );
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve());
      existingScript.addEventListener('error', () =>
        reject(new Error(`Failed to load remoteEntry: ${remoteEntryUrl}`))
      );
      return;
    }

    const script = document.createElement('script');
    script.src = remoteEntryUrl;
    script.type = 'module';
    script.async = true;
    script.onload = () => {
      console.log(`✅ Loaded ${remoteEntryUrl}`);
      resolve();
    };

    script.onerror = () => {
      reject(new Error(`❌ Failed to load ${remoteEntryUrl}`));
    };

    document.head.appendChild(script);
  });
}
