import { CustomHeader } from '@zonofi/seller-design-system';
import {
  ListingPageBaseLayout,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import React from 'react';
import { Chat } from '@pubnub/react-chat-components';
import { MessageInput, MessageList } from '@zonofi/communication-chats-stack';
import { View } from 'react-native';

const currentChannel = 'Default';
const pnTheme = 'light';

export const ChannelsListScreen: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  return (
    <>
      <CustomHeader left={[]} right={[]} heading={{ text: 'Roles & Access' }} />
      <ListingPageBaseLayout
        colors={Object.values([
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ])}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            height: '100%',
            width: '100%',
          }}
        >
          <div
            style={{
              flex: 0.3,
              borderRight: `1px solid ${theme.communication.userChatBubbleBg}`,
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
            }}
          >
            Left
          </div>
          <div
            style={{
              flex: 0.7,
              display: 'flex',
              alignSelf: 'stretch',
            }}
          >
            <View
              style={[
                globalStyles.alignSelfStretch,
                globalStyles.flex1,
                globalStyles.pH16,
              ]}
            >
              <Chat {...{ currentChannel, theme: pnTheme }}>
                <MessageList />
                <MessageInput />
              </Chat>
            </View>
          </div>
        </div>
      </ListingPageBaseLayout>
    </>
  );
};
