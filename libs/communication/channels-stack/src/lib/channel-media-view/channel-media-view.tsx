import {
  getCurrentChannelId,
  getCurrentChannelMessages,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { MessageType, ThemeContext } from '@zonofi/shared';
import React, { useState } from 'react';

interface ChannelMediaViewProps {}

export const ChannelMediaView: React.FC<ChannelMediaViewProps> = () => {
  const { theme } = React.useContext(ThemeContext);
  // const [messages] = useAtom(CurrentChannelMessagesAtom);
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

  const tabMap: { [tab: string]: { title: string; data: string } } = {
    [MessageType.IMAGE]: {
      title: 'Media',
      data: MessageType.IMAGE,
    },
    [MessageType.FILE]: {
      title: 'Docs',
      data: MessageType.FILE,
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
