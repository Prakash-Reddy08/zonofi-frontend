import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { ChannelsContainer } from '@zonofi/seller-channels-stack';
import React from 'react';

import { View, Text, ScrollView } from 'react-native';

/* eslint-disable-next-line */
export interface ForwardChannelsListProps {}

export const ForwardChannelsList: React.FC<ForwardChannelsListProps> = ({}) => {
  return (
    <BottomSheetScrollView
      style={{ flex: 1 }}
      showsHorizontalScrollIndicator={false}
    >
      <ChannelsContainer />
    </BottomSheetScrollView>
  );
};
