import React from 'react';
import { GradientView } from '@zonofi/seller-design-system';
import { ChannelsStackNavProps } from 'apps/seller-native-app/src/navigation';
import { ChannelDetails } from '@zonofi/seller-channels-stack';

export const ChannelDetailsScreen: React.FC<
  ChannelsStackNavProps<'ChannelDetailsScreen'>
> = ({ navigation, route }) => {
  const channelId = route?.params?.channelId ?? '';
  return (
    <GradientView>
      <ChannelDetails channelId={channelId} />
    </GradientView>
  );
};
