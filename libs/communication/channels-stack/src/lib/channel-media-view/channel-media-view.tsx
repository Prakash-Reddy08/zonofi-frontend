import {
  Media,
  getCurrentChannelId,
  getCurrentChannelMessages,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { MessageType, ThemeContext, openFileInNewTab } from '@zonofi/shared';
import React, { useState } from 'react';

interface ChannelMediaViewProps {}

export const ChannelMediaView: React.FC<ChannelMediaViewProps> = () => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannelId = useAppSelector(getCurrentChannelId);
  const messages = useAppSelector(getCurrentChannelMessages(currentChannelId));
  const [selectedTab, setSelectedTab] = useState<MessageType>(
    MessageType.IMAGE
  );

  const getFiles = (type: MessageType) => {
    const filtered = messages.filter((msg) => msg.message.type === type);
    const files = filtered.flatMap((msg) => msg.message.media || []);
    return files;
  };

  const renderMedia = (files: Media[]) => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: 4,
        }}
      >
        {files.map((media) => {
          const { cUrl, name } = media;

          return (
            <img
              alt={name}
              src={cUrl}
              onClick={() => openFileInNewTab(cUrl || '', name)}
              style={{ height: 100, width: 100, borderRadius: 4 }}
            />
          );
        })}
      </div>
    );
  };

  const tabMap: { [tab: string]: { title: string; data: JSX.Element } } = {
    [MessageType.IMAGE]: {
      title: 'Media',
      data: renderMedia(getFiles(MessageType.IMAGE)),
    },
    [MessageType.FILE]: {
      title: 'Docs',
      data: <div>No Documents</div>,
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
      {tabMap[selectedTab].data}
    </div>
  );
};
