import React, { useEffect, useMemo } from 'react';

export const FavIcon = (connectedPOD) => {
  const favicon = useMemo(() => {
    const faviconElement: HTMLLinkElement =
      document.querySelector("link[rel='icon']") ||
      document.createElement('link');
    faviconElement.type = 'image/x-icon';
    faviconElement.rel = 'icon';
    document.head.appendChild(faviconElement);
    return faviconElement;
  }, []);

  useEffect(() => {
    favicon.href =
      connectedPOD === 'pharmConnect'
        ? './pharm_connect_pod_favicon.ico'
        : './zono_pod_favicon.ico';

    return () => {
      document.head.removeChild(favicon);
    };
  }, [connectedPOD, favicon]);
};
