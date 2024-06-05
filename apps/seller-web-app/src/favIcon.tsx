import { getConfigValue } from '@zonofi/common';
import { Environment } from '@zonofi/shared';
import React, { useEffect } from 'react';

export const FavIcon: React.FC = () => {
  const connectedPOD = getConfigValue('ENV');
  useEffect(() => {
    const faviconElement =
      (document.querySelector("link[rel='icon']") as HTMLLinkElement) ||
      document.createElement('link');

    faviconElement.type = 'image/x-icon';
    faviconElement.rel = 'icon';
    faviconElement.href =
      connectedPOD === Environment.PHARM_CONNECT
        ? './pharm_connect_pod_favicon_new.png'
        : './zono_pod_favicon.ico';

    document.title =
      connectedPOD === Environment.PHARM_CONNECT
        ? 'Pharm Connect 2.0'
        : 'ZONO Digital';

    document.head.appendChild(faviconElement);

    return () => {
      document.head.removeChild(faviconElement);
    };
  }, [connectedPOD]);

  return null;
};
