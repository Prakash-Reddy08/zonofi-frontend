

import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { GradientView } from '@zonofi/shared';
import { EditChannel } from '@zonofi/seller-channels-stack';

export const EditChannelScreen: React.FC<
  ChannelsStackNavProps<'EditChannelScreen'>
> = ({ navigation,route }) => {
  return (
    <GradientView>
      <EditChannel route={route} navigation={navigation} />
    </GradientView>
  );
};
