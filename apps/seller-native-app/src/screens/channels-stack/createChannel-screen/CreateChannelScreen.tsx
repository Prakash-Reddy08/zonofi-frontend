import React from 'react';

import { CreateChannelMain } from '@zonofi/seller-channels-stack';
import { ChannelsStackNavProps } from 'apps/seller-native-app/src/navigation';
import { GradientView } from '@zonofi/seller-design-system';

export const CreateChannelScreen: React.FC<
  ChannelsStackNavProps<'CreateChannelScreen'>
> = ({ navigation }) => {
  return (
    <GradientView>
      <CreateChannelMain navigation={navigation} />
    </GradientView>
  );
};
