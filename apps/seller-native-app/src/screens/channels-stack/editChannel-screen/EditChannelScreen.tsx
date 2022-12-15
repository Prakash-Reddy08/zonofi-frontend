import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { GradientView } from '@zonofi/shared';
import { EditChannel } from '@zonofi/seller-channels-stack';

export const EditChannelScreen: React.FC<
  ChannelsStackNavProps<'EditChannelScreen'>
> = ({ navigation, route }) => {
  return (
    <GradientView style={{ paddingHorizontal: 0 }}>
      <EditChannel route={route} navigation={navigation} />
    </GradientView>
  );
};
