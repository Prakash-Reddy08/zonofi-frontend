declare module 'comms-web-app/Module';
declare module 'commerce-web-app/Module';
declare module 'super-admin-web-app/Module';
declare module 'support-web-app/Module';
declare module '*.svg?component' {
  import React from 'react';
  const SVG: React.FC<React.SVGProps<SVGSVGElement>>;
  export default SVG;
}

declare module '*.svg' {
  const content: string;
  export default content;
}
