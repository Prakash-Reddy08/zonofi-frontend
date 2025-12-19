import { PromiseExecutor } from '@nx/devkit';
import { WebpackBuildExecutorSchema } from './schema';

const runExecutor: PromiseExecutor<WebpackBuildExecutorSchema> = async (
  options
) => {
  console.log('Executor ran for WebpackBuild', options);
  return {
    success: true,
  };
};

export default runExecutor;
