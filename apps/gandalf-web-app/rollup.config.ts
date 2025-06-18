// rollup.config.js or in your NX project configuration
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';

export default {
  plugins: [
    nodeResolve({
      preferBuiltins: false,
      browser: true,
      exportConditions: ['default', 'module', 'import'],
    }),
    commonjs({
      include: ['node_modules/**'],
      namedExports: {
        'react-is': [
          'isValidElementType',
          'isContextConsumer',
          'isElement',
          'isFragment',
        ],
      },
    }),
  ],
};
