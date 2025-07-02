if ('serviceWorker' in navigator)
  navigator.serviceWorker.register('/seller/dev-sw.js?dev-sw', {
    scope: '/seller/',
    type: 'classic',
  });
