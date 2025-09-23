import { defineConfig, loadEnv, UserConfig } from 'vite';
import svgr from 'vite-plugin-svgr';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';

interface AppConfig extends UserConfig {
  root: string;
  appName: string;
  svgrOptions?: {
    exportType?: 'default' | 'named';
    include?: string[];
  };
}

export function createViteConfig(appConfig: AppConfig) {
  return defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');

    const nxEnvVars = Object.keys(env)
      .filter((key) => key.startsWith('NX_'))
      .reduce(
        (acc, key) => {
          acc[key] = env[key];
          return acc;
        },
        {} as Record<string, string>
      );

    const config: UserConfig = {
      ...appConfig,
      cacheDir:
        appConfig.cacheDir || `../../node_modules/.vite/${appConfig.appName}`,
      base: appConfig.base || '/',
      server: {
        host: appConfig.server?.host || 'localhost',
        port: appConfig.server?.port || 4200,
        ...appConfig.server,
      },
      preview: {
        host: appConfig.preview?.host || 'localhost',
        port: appConfig.preview?.port || 4300,
        ...appConfig.preview,
      },
      plugins: [
        // SVGR plugin with app-specific options
        svgr({
          svgrOptions: {
            exportType: appConfig.svgrOptions?.exportType || 'default',
          },
          ...(appConfig.svgrOptions?.include && {
            include: appConfig.svgrOptions.include,
          }),
        }),
        react(),
        nxViteTsPaths(),
        ...(appConfig.plugins || []),
      ],
      resolve: {
        alias: appConfig.resolve?.alias || [
          { find: /^react-native$/, replacement: 'react-native-web' },
        ],
      },
      optimizeDeps: { ...(appConfig.optimizeDeps ?? {}) },
      define: {
        'import.meta.vitest': undefined,
        __RUNTIME_CONFIG__: JSON.stringify(nxEnvVars),
        __DEV__: process.env.NODE_ENV !== 'production',
        ...Object.keys(nxEnvVars).reduce(
          (acc, key) => {
            acc[`process.env.${key}`] = JSON.stringify(nxEnvVars[key]);
            return acc;
          },
          {} as Record<string, string>
        ),
      },
      build: {
        ...appConfig.build,
        outDir:
          appConfig.build?.outDir || `../../dist/apps/${appConfig.appName}`,
      },
    };

    return config;
  });
}
