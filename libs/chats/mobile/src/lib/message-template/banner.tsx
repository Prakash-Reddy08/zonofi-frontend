import {
  chatStyles,
  ChatSVGS,
  getMessageBannerData,
} from '@zonofi/chats-common';
import { BannerTypeKeys, colors, displayDateTime } from '@zonofi/common';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '../text';

interface BannerProps {
  type: BannerTypeKeys;
  timetoken: string;
}

export const Banner: React.FC<BannerProps> = ({ type, timetoken }) => {
  const {
    displayText = '',
    icon = '',
    color = 'transparent',
  } = getMessageBannerData()[type] || {};
  const Icon = ChatSVGS[icon as keyof typeof ChatSVGS];
  return (
    <View style={[styles.banner, { backgroundColor: color }]}>
      <Icon />
      <Text style={[chatStyles.fontRegular14, { color: colors.white }]}>
        {displayText}
      </Text>
      <Text style={[chatStyles.fontRegular12, { color: colors.white }]}>
        {displayDateTime(timetoken?.toString() || '')}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    borderRadius: 4,
    paddingVertical: 2,
    paddingHorizontal: 8,
    marginTop: 6,
    gap: 4,
  },
});
