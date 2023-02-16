import React from 'react';

import { GradientView } from '@zonofi/seller-design-system';
import { ChannelsStackNavProps } from 'apps/seller-native-app/src/navigation';
import { AddChannel } from '@zonofi/seller-channels-stack';

export const AddChannelScreen: React.FC<
  ChannelsStackNavProps<'AddChannelScreen'>
> = ({ navigation, route }) => {
  // console.log(route.params)
  return (
    <GradientView>
      <AddChannel route={route} />
    </GradientView>
  );
};
