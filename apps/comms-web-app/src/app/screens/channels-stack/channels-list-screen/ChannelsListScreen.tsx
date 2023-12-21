import { CustomHeader } from '@zonofi/seller-design-system';
import {
  ListingPageBaseLayout,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import React from 'react';
import { View } from 'react-native';
import { Chat } from '@zonofi/communication-components';
import { MessageInput, MessageList } from '@zonofi/communication-chats-stack';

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
              flex: 0.22,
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
              flex: 0.78,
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
              <Chat
                theme="light"
                currentChannel="9c393703-9d4d-4e4a-9aa4-98d8e4ce10bd"
                channels={['9c393703-9d4d-4e4a-9aa4-98d8e4ce10bd']}
              >
                <MessageList fetchMessages={25} />
                <MessageInput />
              </Chat>
            </View>
          </div>
        </div>
      </ListingPageBaseLayout>
    </>
  );
};
