import React from 'react';
import { View, Text } from 'react-native';
import { ThreadTags } from './thread-tags';
import { colors, globalStyles } from '../../../styles';
import { ChatSVGS } from '@zonofi/chats-common';
import { displayDateTime } from '@zonofi/common';
import { ACTUAL_WIDTH } from '../../../constants';
import { MessageCounter } from '../../show-message-counter';
import {
  getChannelUnreadMesssageCount,
  ThreadTagListItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface ThreadVarientContentsProps {
  channelId: string;
  channelName: string;
  optedOut?: boolean;
  latestMessageTimeToken: string;
  latestMessage: string;
  threadTags?: ThreadTagListItem[];
}

export const ThreadVarientContents: React.FC<ThreadVarientContentsProps> = ({
  channelId,
  channelName,
  optedOut = false,
  latestMessageTimeToken,
  latestMessage,
  threadTags = [],
}) => {
  const unreadCount = useAppSelector(getChannelUnreadMesssageCount(channelId));

  return (
    <View style={[globalStyles.flex1, globalStyles.alignSelfCenter]}>
      <View
        style={[globalStyles.flex1, globalStyles.flexRowAlCenterJcSpaceBetn]}
      >
        <View>
          <View
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.gap2,
              globalStyles.flex1,
              { maxWidth: ACTUAL_WIDTH * 0.7 },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.flexShrink1,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
              numberOfLines={1}
            >
              {channelName}
            </Text>
            {optedOut && (
              <ChatSVGS.Unsubscribe color={colors['lightTheme'].red70Opacity} />
            )}
          </View>
        </View>
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {displayDateTime(latestMessageTimeToken, 'short')}
        </Text>
      </View>
      <View
        style={[globalStyles.flex1, globalStyles.flexRowAlCenterJcSpaceBetn]}
      >
        <Text
          numberOfLines={1}
          style={[
            globalStyles.ttHovesRegular14,
            globalStyles.lineHeight24,
            globalStyles.overflowHidden,
            {
              color: colors['lightTheme'].darkGrey,
              maxWidth: ACTUAL_WIDTH * 0.5,
            },
          ]}
        >
          {latestMessage}
        </Text>
        {unreadCount > 0 && (
          <MessageCounter
            number={unreadCount}
            containerStyle={globalStyles.alignSelfFlexEnd}
          />
        )}
      </View>
      <ThreadTags threadTags={threadTags} />
    </View>
  );
};
