import { ExecutorContext } from '@nx/devkit';
import * as path from 'path';
import * as webpack from 'webpack';

interface WebpackExecutorOptions {
  main: string;
  outputPath: string;
  webpackConfig: string;
  mode?: 'development' | 'production';
  watch?: boolean;
}

export default async function runExecutor(
  options: WebpackExecutorOptions,
  context: ExecutorContext
) {
  const configFactory = require(
    path.resolve(context.root, options.webpackConfig)
  );

  const config: webpack.Configuration =
    typeof configFactory === 'function'
      ? configFactory(options, context)
      : configFactory;

  console.log('config: ', config);

  const compiler = webpack(config);

  return new Promise<{ success: boolean }>((resolve) => {
    const handler = (err?: Error, stats?: webpack.Stats) => {
      if (err || stats?.hasErrors()) {
        console.error(err ?? stats?.toString('errors-only'));
        return resolve({ success: false });
      }

      console.log(stats?.toString({ colors: true }));
      resolve({ success: true });
    };

    options.watch ? compiler.watch({}, handler) : compiler.run(handler);
  });
}
