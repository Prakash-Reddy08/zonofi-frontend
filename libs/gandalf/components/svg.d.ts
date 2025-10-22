// svg.d.ts
declare module '*.svg' {
  import * as React from 'react';

  // Named export for SVGR component
  export const ReactComponent: React.FC<
    React.SVGProps<SVGSVGElement> & { title?: string }
  >;

  // Default export is the URL string (for <img src=.../> usage)
  const src: string;
  export default src;
}
