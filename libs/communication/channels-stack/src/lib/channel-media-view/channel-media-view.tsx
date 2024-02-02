import {
  getCurrentChannelId,
  useAppSelector,
  ChannelMedia,
  useLazyGetAllMediaQuery,
} from '@zonofi/seller-rtk-store';
import { MessageType, ThemeContext, openFileInNewTab } from '@zonofi/shared';
import React, { useEffect, useCallback, useState, useMemo } from 'react';

const ImageFiles = ['svg', 'gif', 'jpeg', 'jpg', 'png', 'webp', 'bmp'];

interface ChannelMediaViewProps {
  channelId: string;
}

export const ChannelMediaView: React.FC<ChannelMediaViewProps> = ({
  channelId,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [selectedTab, setSelectedTab] = useState<MessageType>(
    MessageType.IMAGE
  );
  const [fetch, response] = useLazyGetAllMediaQuery();

  useEffect(() => {
    fetch(channelId);
  }, [channelId]);

  const files = useMemo(() => {
    switch (selectedTab) {
      case MessageType.IMAGE:
        return response?.data?.filter((x) => ImageFiles.includes(x.type)) || [];
      case MessageType.FILE:
        return (
          response?.data?.filter((x) => !ImageFiles.includes(x.type)) || []
        );
      default:
        return [];
    }
  }, [response, selectedTab]);

  const renderItem = useCallback(
    (media: ChannelMedia, index?: number) => {
      const { file, filename, type } = media;
      switch (selectedTab) {
        case MessageType.IMAGE:
          return (
            <img
              key={index}
              alt={filename}
              src={file}
              onClick={() => openFileInNewTab(file, filename)}
              style={{ height: 100, width: 100, borderRadius: 4 }}
            />
          );
        case MessageType.FILE:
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
    [MessageType.IMAGE]: {
      title: 'Media',
      emptyState: 'No media',
    },
    [MessageType.FILE]: {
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
            onClick={() => setSelectedTab(key as MessageType)}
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
