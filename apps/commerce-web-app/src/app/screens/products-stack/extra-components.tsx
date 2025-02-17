import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';

export const ExtraComponents: React.FC<{ setIsOpenDownloads: any }> = ({
  setIsOpenDownloads,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <div
      style={{
        display: 'flex',
        gap: 12,
      }}
    >
      <span
        style={{
          cursor: 'pointer',
          color: '#33a7e8',
          fontSize: 13,
          ...theme.fontConfig.regular,
        }}
        onClick={() => setIsOpenDownloads(true)}
      >
        View Downloads
      </span>
      {/* <span
          style={{
            cursor: 'pointer',
            color: '#33a7e8',
            fontSize: 13,
            ...theme.fontConfig.regular,
          }}
          onClick={() => {
            downloadProductsListFile({
              workspaceId,
              key: eventData?.signedUrl?.signedURL,
            });
          }}
        >
          {downloadProductsListFileResponse?.isFetching
            ? 'Downloading...'
            : 'Download File'}
        </span> */}
    </div>
  );
};
