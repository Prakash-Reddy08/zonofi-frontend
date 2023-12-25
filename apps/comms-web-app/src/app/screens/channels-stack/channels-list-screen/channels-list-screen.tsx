import { CustomHeader } from '@zonofi/seller-design-system';
import {
  ListingPageBaseLayout,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import React from 'react';
import { View } from 'react-native';
import { ChannelsListLeftContainer } from '../index';

import { Chat } from '@zonofi/communication-components';
import { MessageInput, MessageList } from '@zonofi/communication-chats-stack';
const currentChannel = '9c393703-9d4d-4e4a-9aa4-98d8e4ce10bd';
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
            ...globalStyles.displayFlex,
            ...globalStyles.flexRow,
            ...globalStyles.flex1,
            ...globalStyles.mB8,
            ...globalStyles.height100,
          }}
        >
          <div
            style={{
              width: '22%',
              ...globalStyles.height100,
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenterJcCenter,
              borderRight: `1px solid ${theme.communication.userChatBubbleBg}`,
            }}
          >
            <ChannelsListLeftContainer />
          </div>
          <div
            style={{
              width: '88%',
              ...globalStyles.displayFlex,
              ...globalStyles.alignSelfStretch,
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
