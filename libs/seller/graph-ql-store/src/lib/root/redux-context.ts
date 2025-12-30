import React from 'react';

/**
 * Separate React-Redux context for the GraphQL store.
 *
 * This must NOT import the store (to avoid circular deps with the API).
 *
 * IMPORTANT (Module Federation):
 * This must be a global singleton, otherwise different bundles can end up with
 * different context object instances, causing "Cannot read properties of null (reading 'store')".
 */
const GLOBAL_KEY = '__ZONOFI_GRAPHQL_REDUX_CONTEXT__';

export const GraphQLReduxContext: React.Context<any> = (() => {
  const g = globalThis as any;
  if (!g[GLOBAL_KEY]) {
    g[GLOBAL_KEY] = React.createContext<any>(null);
  }
  return g[GLOBAL_KEY];
})();
