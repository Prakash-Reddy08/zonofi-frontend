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
import { ChannelsListLeftContainer } from '../index';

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
              <Chat {...{ currentChannel: currentChannel, theme: pnTheme }}>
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
