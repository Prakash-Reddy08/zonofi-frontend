/// <reference types="vite-plugin-svgr/client" />

declare module '*.svg' {
  import React from 'react';

  const ReactComponent: React.FunctionComponent<
    React.ComponentProps<'svg'> & { title?: string; titleId?: string }
  >;

  const content: string;

  export { ReactComponent };
  export default content;
}

declare module '*.svg?react' {
  import React from 'react';

  const ReactComponent: React.FunctionComponent<
    React.ComponentProps<'svg'> & { title?: string; titleId?: string }
  >;

  export default ReactComponent;
}
