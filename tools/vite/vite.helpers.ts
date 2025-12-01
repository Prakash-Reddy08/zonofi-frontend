export function stripVQueryForDeps(): Plugin {
  return {
    name: 'strip-v-query-for-deps',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        // only touch the Vite prebundle path
        if (req.url?.startsWith('/node_modules/.vite/deps/')) {
          const i = req.url.indexOf('?v=');
          if (i !== -1) req.url = req.url.slice(0, i); // drop ?v=...
        }
        next();
      });
    },
  };
}
