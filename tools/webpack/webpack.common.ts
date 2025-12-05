import type { Configuration, RuleSetRule } from 'webpack';
import * as webpack from 'webpack';
import * as os from 'os';
import * as path from 'path';
import { BundleAnalyzerPlugin } from 'webpack-bundle-analyzer';

export interface CustomWebpackOptions {
  aliases?: Record<string, string>;
  babel?: Record<string, unknown>;
  defines?: Record<string, unknown>;
  plugins?: webpack.WebpackPluginInstance[];
  experiments?: Configuration['experiments'];
  externalsType?: Configuration['externalsType'];
  output?: Configuration['output'];
  enableBundleAnalyzer?: boolean;
  openAnalyzer?: boolean;
  enableLodashOptimization?: boolean;
  enableObfuscation?: boolean;
  obfuscationOptions?: Record<string, unknown>;
  enableTerser?: boolean;
  terserOptions?: Record<string, unknown>;
  optimization?: Configuration['optimization'];
  verifyCircularDependency?: boolean;
}
/**
 * Apply common webpack configuration
 */
export function applyCommonConfig(
  config: Configuration,
  appName: string,
  isDevelopment: boolean,
  customOptions: CustomWebpackOptions = {}
): Configuration {
  console.log(`using webpack - ${appName}`);

  config.resolve = config.resolve || {};
  config.resolve.alias = {
    'react-native$': 'react-native-web',
    'react-native-linear-gradient': 'react-native-web-linear-gradient',
    'react-native-localization': 'react-localization',
    'react-native-maps': 'react-native-web-maps',
    'victory-native': 'victory',
    ...(customOptions.aliases || {}),
  };

  config.resolve.extensions = [
    '.web.js',
    '.ts',
    '.tsx',
    ...(config.resolve.extensions || []),
  ];
  config.resolve.mainFields = ['browser', 'module', 'main'];

  config.plugins = config.plugins || [];

  const envObject = Object.keys(process.env)
    .filter((k) => k !== 'NX_MF_DEV_REMOTES')
    .reduce(
      (acc, key) => {
        if (typeof key === 'string') {
          acc[key] = process.env[key] ?? '';
        }
        return acc;
      },
      {} as Record<string, string>
    );

  config.plugins.push(
    new webpack.DefinePlugin({
      __DEV__: isDevelopment,
      ...Object.keys(envObject).reduce(
        (acc, key) => {
          acc[`process.env.${key}`] = JSON.stringify(envObject[key]);
          return acc;
        },
        {} as Record<string, string>
      ),
      __RUNTIME_CONFIG__: JSON.stringify(envObject),
    })
  );

  if (customOptions.plugins) config.plugins.push(...customOptions.plugins);
  if (customOptions.experiments) config.experiments = customOptions.experiments;
  if (customOptions.externalsType)
    config.externalsType = customOptions.externalsType;
  if (customOptions.output) {
    config.output = customOptions.output;
  }

  // Optional production plugins
  if (customOptions.enableBundleAnalyzer) {
    config.plugins.push(
      new BundleAnalyzerPlugin({
        analyzerMode: customOptions.openAnalyzer ? 'server' : 'disabled', // don't open browser
        generateStatsFile: true, // write stats.json
        statsFilename: 'stats.json',
        openAnalyzer: Boolean(customOptions.openAnalyzer),
        reportFilename: `report-${appName.replace(/\s+/g, '_')}.html`,
      })
    );
  }

  config.module = config.module || {};
  config.module.rules = config.module.rules || [];

  // SVG handling
  config.module.rules.push({
    test: /\.svg$/,
    oneOf: [
      // Import as React Component with ?component query
      // Usage: import Icon from './icon.svg?component'
      {
        resourceQuery: /component/,
        use: [
          {
            loader: '@svgr/webpack',
            options: {
              typescript: true,
              ext: 'tsx',
              ref: true,
              svgoConfig: {
                plugins: [
                  {
                    name: 'preset-default',
                    params: {
                      overrides: {
                        removeViewBox: false,
                      },
                    },
                  },
                ],
              },
            },
          },
        ],
      },
      // Default: Import as URL/asset for images
      // Usage: import Icon from './icon.svg'
      {
        type: 'asset/resource',
        generator: {
          filename: 'assets/svgs/[name].[contenthash][ext]',
        },
      },
    ],
  });

  // Font handling
  config.module.rules.push({
    test: /\.(ttf|otf)$/i,
    type: 'asset/resource',
    generator: {
      filename: 'static/media/[path][name][ext]',
    },
  } as RuleSetRule);

  // Babel handling
  config.module.rules.push(createBabelRule(customOptions.babel));

  return config;
}

/**
 * Create Babel rule with thread-loader and babel-loader
 */
export function createBabelRule(
  customBabelOptions: Record<string, unknown> = {}
): RuleSetRule {
  return {
    test: /\.(js|jsx|ts|tsx)$/,
    exclude: (content: string) =>
      /node_modules/.test(content) &&
      !/\/react-native-keyboard-aware-scroll-view\//.test(content) &&
      !/\/react-native-vector-icons\//.test(content) &&
      !/\/react-native-shimmer-placeholder\//.test(content) &&
      !/\/react-native-countdown-component\//.test(content) &&
      !/\/react-native-confirmation-code-field\//.test(content) &&
      !/\/react-native-blob-util\//.test(content) &&
      !/\/react-native-easy-icon\//.test(content) &&
      !/\/@react-native\/assets-registry\//.test(content),
    use: [
      {
        loader: 'thread-loader',
        options: {
          workers: os.cpus().length - 1, // Leave one CPU free, max 4 workers
          workerParallelJobs: 2000, // Reduce parallel jobs
          poolTimeout: 10000, // Increase timeout
          poolParallelJobs: 300, // Reduce parallel jobs
          poolRespawn: false,
          workerNodeArgs: ['--max-old-space-size=16384'],
        },
      },
      {
        loader: 'babel-loader',
        options: {
          cacheDirectory: true,
          babelrc: false,
          configFile: path.resolve(__dirname, '../../babel.config.js'), // always root config
          plugins: customBabelOptions?.plugins ?? [],
        },
      },
    ],
  };
}
