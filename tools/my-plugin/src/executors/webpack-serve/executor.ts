import { ExecutorContext } from '@nx/devkit';
import * as path from 'path';
import * as webpack from 'webpack';
const WebpackDevServer = require('webpack-dev-server');

export default async function serveExecutor(
  options: { webpackConfig?: string; port?: number },
  context: ExecutorContext
) {
  const project = context.projectGraph.nodes[context.projectName!];
  const buildOptions = project.data.targets!.build.options;

  const webpackConfigPath = options.webpackConfig ?? buildOptions.webpackConfig;

  if (!webpackConfigPath) {
    throw new Error('Cannot determine webpackConfig');
  }

  const configFactory = require(path.resolve(context.root, webpackConfigPath));

  // 👇 IMPORTANT: pass BUILD options to webpack config
  const config: webpack.Configuration =
    typeof configFactory === 'function'
      ? configFactory(
          {
            ...buildOptions,
            mode: 'development',
            watch: true,
          },
          context
        )
      : configFactory;

  const compiler = webpack(config);

  const server = new WebpackDevServer(
    {
      port: options.port ?? 4200,
      hot: true,
      historyApiFallback: true,
    },
    compiler
  );

  await server.start();

  // Keep the executor alive forever
  await new Promise(() => {});
}
