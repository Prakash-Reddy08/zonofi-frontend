import { Plugin } from 'vite';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import type { UserConfig } from 'vite'; // Import UserConfig

export const tsPathsToViteAliases = (): Plugin => {
  return {
    name: 'ts-paths-to-vite-aliases',
    config(config: UserConfig) {
      try {
        // Read tsconfig.json
        const tsconfig = JSON.parse(readFileSync('./tsconfig.json', 'utf-8'));
        const paths = tsconfig.compilerOptions?.paths || {};
        const baseUrl = tsconfig.compilerOptions?.baseUrl || '.';

        // Convert TypeScript paths to Vite aliases
        const aliases = Object.entries(paths).map(([key, values]) => {
          const target = Array.isArray(values) ? values[0] : values;
          return {
            find: key.replace('/*', ''),
            replacement: resolve(baseUrl, target.replace('/*', '')),
          };
        });

        // Add to existing aliases or create new ones
        config.resolve = config.resolve || {};
        config.resolve.alias = Array.isArray(config.resolve.alias)
          ? [...config.resolve.alias, ...aliases]
          : aliases;
      } catch (error) {
        console.warn('Could not read tsconfig.json for path aliases:', error);
      }
    },
  };
};
