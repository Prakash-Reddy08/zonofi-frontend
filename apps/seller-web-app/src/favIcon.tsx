import React, { useEffect } from 'react';

interface FavIconProps {
  connectedPOD?: string;
}

export const FavIcon: React.FC<FavIconProps> = ({ connectedPOD }) => {
  useEffect(() => {
    const faviconElement =
      (document.querySelector("link[rel='icon']") as HTMLLinkElement) ||
      document.createElement('link');

    faviconElement.type = 'image/x-icon';
    faviconElement.rel = 'icon';
    faviconElement.href =
      connectedPOD === 'pharmConnect'
        ? './pharm_connect_pod_favicon.ico'
        : './zono_pod_favicon.ico';

    document.head.appendChild(faviconElement);

    return () => {
      document.head.removeChild(faviconElement);
    };
  }, [connectedPOD]);

  return null;
};
