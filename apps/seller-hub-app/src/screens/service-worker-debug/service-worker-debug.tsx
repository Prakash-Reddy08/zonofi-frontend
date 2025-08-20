import React, { useEffect, useState } from 'react';

export const ServiceWorkerDebug: React.FC = () => {
  const [swStatus, setSWStatus] = useState({
    registered: false,
    controlling: false,
    error: null as string | null,
  });

  useEffect(() => {
    const checkSW = async () => {
      if (!('serviceWorker' in navigator)) {
        setSWStatus((prev) => ({ ...prev, error: 'SW not supported' }));
        return;
      }

      try {
        const registration = await navigator.serviceWorker.getRegistration();
        console.log('[Debug] SW Registration:', registration);

        setSWStatus({
          registered: !!registration,
          controlling: !!navigator.serviceWorker.controller,
          error: null,
        });

        // Log current state
        console.log('[Debug] SW Status:', {
          registered: !!registration,
          controlling: !!navigator.serviceWorker.controller,
          scope: registration?.scope,
          active: registration?.active?.state,
        });
      } catch (error) {
        console.error('[Debug] SW Check Error:', error);
        setSWStatus((prev) => ({ ...prev, error: (error as any).message }));
      }
    };

    checkSW();

    // Listen for SW updates
    navigator.serviceWorker?.addEventListener('controllerchange', () => {
      console.log('[Debug] SW Controller changed');
      setSWStatus((prev) => ({
        ...prev,
        controlling: !!navigator.serviceWorker.controller,
      }));
    });
  }, []);

  const checkCaches = async () => {
    try {
      const cacheNames = await caches.keys();
      console.log('[Debug] Available caches:', cacheNames);

      for (const name of cacheNames) {
        const cache = await caches.open(name);
        const keys = await cache.keys();
        console.log(
          `[Debug] Cache "${name}":`,
          keys.map((k) => k.url)
        );
      }
    } catch (error) {
      console.error('[Debug] Cache check error:', error);
    }
  };

  const testRoute = async () => {
    try {
      // Test a fake invoice route to see if it gets intercepted
      const testUrl = `${window.location.origin}/invoiceservice/invoice/test123`;
      console.log('[Debug] Testing route:', testUrl);

      // This will fail but should show in SW logs if intercepted
      fetch(testUrl, { method: 'HEAD' }).catch(() => {
        console.log('[Debug] Test request completed (expected to fail)');
      });
    } catch (error) {
      console.log('[Debug] Test route error:', error);
    }
  };

  // Only show in development or when there's an issue
  if (
    process.env.NODE_ENV === 'production' &&
    swStatus.registered &&
    swStatus.controlling
  ) {
    return null;
  }

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '10px',
        right: '10px',
        background: swStatus.error ? '#ffe6e6' : '#f0f8f0',
        border: `2px solid ${swStatus.error ? '#ff4444' : '#44aa44'}`,
        borderRadius: '8px',
        padding: '10px',
        fontSize: '12px',
        zIndex: 9999,
        minWidth: '200px',
      }}
    >
      <div>
        <strong>🔧 SW Status</strong>
      </div>
      <div>Registered: {swStatus.registered ? '✅' : '❌'}</div>
      <div>Controlling: {swStatus.controlling ? '✅' : '❌'}</div>
      {swStatus.error && (
        <div style={{ color: 'red' }}>Error: {swStatus.error}</div>
      )}

      <div style={{ marginTop: '8px' }}>
        <button
          onClick={checkCaches}
          style={{ marginRight: '5px', fontSize: '10px' }}
        >
          Check Caches
        </button>
        <button onClick={testRoute} style={{ fontSize: '10px' }}>
          Test Route
        </button>
      </div>

      <div style={{ fontSize: '10px', marginTop: '5px', color: '#666' }}>
        Check console for logs
      </div>
    </div>
  );
};
