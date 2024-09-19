import React from 'react';
import { StatusBar, TouchableOpacity, View, StyleSheet } from 'react-native';
import { Text } from '../text';
import { theme, titleTruncate } from '@zonofi/common';
import { camelCase, startCase } from 'lodash';
import {
  ChatHeaderProps,
  ChatSVGS,
  chatStyles,
  useGetCurrentChannelData,
} from '../../common';
import { ACTUAL_WIDTH, conversationStyles } from '../styles';
import { ChannelTypeEnum } from '@zonofi/seller-rtk-store';

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  onGoBack,
  onOpenDetails,
}) => {
  const { channelName, channelMembersCount, locked, type } =
    useGetCurrentChannelData();

  return (
    <View
      style={[conversationStyles.flexRowAlCenterJcSpaceBetn, styles.container]}
    >
      <StatusBar translucent backgroundColor={'transparent'} />
      <View style={[conversationStyles.flexRowAlCenter, styles.leftSection]}>
        <TouchableOpacity onPress={onGoBack}>
          <ChatSVGS.BackIcon />
        </TouchableOpacity>
        <View>
          <Text style={[chatStyles.fontSemiBold20Primary, styles.title]}>
            {titleTruncate(startCase(camelCase(channelName)), 30)}
            {locked && <ChatSVGS.Lock />}
          </Text>
          {channelMembersCount && (
            <Text style={[chatStyles.fontRegular12Secondary]}>
              {channelMembersCount}
            </Text>
          )}
        </View>
      </View>
      <View style={[conversationStyles.flexRowAlCenter]}>
        <TouchableOpacity onPress={onOpenDetails}>
          {type === ChannelTypeEnum.CUSTOMERTHREAD ? (
            <ChatSVGS.MarketInfoIcon />
          ) : (
            <ChatSVGS.InfoIcon color={theme.text.primary} />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: theme.chat.header,
  },
  leftSection: {
    gap: 12,
  },
  title: { maxWidth: ACTUAL_WIDTH * 0.5 },
});
