import {
  getCurrentChannelId,
  useAppSelector,
  SignedUrlResponse,
  useLazyGetSignedUrlListQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, openFileInNewTab } from '@zonofi/shared';
import React, { useEffect, useCallback, useState, useMemo } from 'react';

const ImageFiles = ['svg', 'gif', 'jpeg', 'jpg', 'png', 'webp', 'bmp'];

export const ChannelMediaView: React.FC = () => {
  const channelId = useAppSelector(getCurrentChannelId);
  const { theme } = React.useContext(ThemeContext);
  const [selectedTab, setSelectedTab] = useState<string>('image');
  const [fetch, response] = useLazyGetSignedUrlListQuery();

  useEffect(() => {
    fetch({
      id: channelId,
      destination: 'channels',
      path: 'channels',
    });
  }, [channelId]);

  const files = useMemo(() => {
    switch (selectedTab) {
      case 'image':
        return response?.data?.filter((x) => ImageFiles.includes(x.type)) || [];
      case 'file':
        return (
          response?.data?.filter((x) => !ImageFiles.includes(x.type)) || []
        );
      default:
        return [];
    }
  }, [response, selectedTab]);
  

  const renderItem = useCallback(
    (media: SignedUrlResponse, index?: number) => {
      const { file, filename, type } = media;
      switch (selectedTab) {
        case 'image':
          return (
            <img
              key={index}
              alt={filename}
              src={file}
              onClick={() => openFileInNewTab(file, filename)}
              style={{ height: 100, width: 100, borderRadius: 4 }}
            />
          );
        case 'file':
          return (
            <div
              key={index}
              style={{
                border: '1px solid #bfc0c2',
                borderRadius: 4,
                padding: 4,
                width: '22%',
              }}
              onClick={() => openFileInNewTab(file, filename)}
            >
              <div
                style={{
                  ...theme.fontConfig.bold,
                  color: theme.text.primary,
                  fontSize: 14,
                }}
              >
                {filename}
              </div>
              <div
                style={{
                  ...theme.fontConfig.regular,
                  color: theme.text.primary,
                  fontSize: 12,
                }}
              >
                {type.toUpperCase()}
              </div>
            </div>
          );
        default:
          return <div />;
      }
    },
    [selectedTab]
  );

  const tabMap: { [tab: string]: { title: string; emptyState: string } } = {
    image: {
      title: 'Media',
      emptyState: 'No media',
    },
    file: {
      title: 'Docs',
      emptyState: 'No documents',
    },
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        width: '100%',
      }}
    >
      <div
        style={{
          ...theme.fontConfig.bold,
          fontSize: 20,
          marginBottom: 32,
        }}
      >
        Media, Links & Docs
      </div>
      <div
        style={{
          borderBottom: '1px solid #BFC0C2',
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
          marginBottom: 16,
        }}
      >
        {Object.entries(tabMap).map(([key, { title }]) => (
          <div
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 14,
              color: '#808285',
              paddingBottom: 12,
              paddingLeft: 30,
              paddingRight: 30,
              ...(selectedTab === key && {
                borderBottom: '2px solid #4481B4',
                color: '#4481B4',
              }),
              cursor: 'pointer',
            }}
            onClick={() => setSelectedTab(key)}
          >
            {title}
          </div>
        ))}
      </div>
      {files.length ? (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 4,
            overflowY: 'scroll',
          }}
        >
          {files.map((file, index) => renderItem(file, index))}
        </div>
      ) : (
        <div
          style={{
            ...theme.fontConfig.regular,
            fontSize: 14,
            color: '#808285',
          }}
        >
          {tabMap[selectedTab].emptyState}
        </div>
      )}
    </div>
  );
};
