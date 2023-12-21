import { CustomHeader } from '@zonofi/seller-design-system';
import {
  ListingPageBaseLayout,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import React from 'react';
import { View } from 'react-native';
import { ChannelsListLeftContainer } from '../index';

const currentChannel = '9c393703-9d4d-4e4a-9aa4-98d8e4ce10bd';
const pnTheme = 'light';
import { Chat } from '@zonofi/communication-components';
import {
  MessageInput,
  MessageList,
  TypingIndicator,
} from '@zonofi/communication-chats-stack';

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
          }}
        >
          <div
            style={{
              ...globalStyles.flex22Percent,
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenterJcCenter,
              borderRight: `1px solid ${theme.communication.userChatBubbleBg}`,
            }}
          >
            <ChannelsListLeftContainer />
          </div>
          <div
            style={{
              ...globalStyles.flex78Percent,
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
                <TypingIndicator />
                <MessageInput />
              </Chat>
            </View>
          </div>
        </div>
      </ListingPageBaseLayout>
    </>
  );
};
