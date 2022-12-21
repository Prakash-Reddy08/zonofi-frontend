import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { GradientView } from '@zonofi/shared';
import { AddMember } from '@zonofi/seller-channels-stack';

export const AddMemberScreen: React.FC<
  ChannelsStackNavProps<'AddMemberScreen'>
> = ({ navigation, route }) => {
  return (
    <GradientView style={{ paddingHorizontal: 0 }}>
      <AddMember route={route} navigation={navigation} />
    </GradientView>
  );
};
