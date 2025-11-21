import { init } from '@module-federation/enhanced/runtime';

async function bootstrap() {
  try {
    console.log('🚀 Host starting…');

    // Preload core shared modules to avoid race conditions
    await Promise.all([
      import('react'),
      import('react-dom'),
      import('react-dom/client'),
      import('react-router-dom'),
    ]);
    console.log('🔧 Shared modules preloaded');

    // Load remote manifest
    const res = await fetch('/assets/module-federation.manifest.json');
    const manifest = (await res.json()) as Record<string, string>;
    console.log('📦 Remote manifest loaded:', manifest);

    const remotes = Object.entries(manifest).map(([name, entry]) => ({
      name,
      entry,
    }));

    // Initialize enhanced MF runtime
    await init({
      name: 'seller-web-app',
      remotes,
    });

    console.log('🔗 Module Federation runtime initialized');

    // Load app bootstrap
    await import('./bootstrap');

    console.log('✅ Host application initialized');
  } catch (err: any) {
    console.error('❌ Initialization failed:', err);
    if (err?.stack) console.error(err.stack);
  }
}

bootstrap();
