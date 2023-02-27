import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { GradientView } from '@zonofi/shared';
import { AddMember } from '@zonofi/seller-channels-stack';
import {
  ChannelType,
  getChannelById,
  getSelectedChannel,
  getThreadById,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const AddMemberScreen: React.FC<
  ChannelsStackNavProps<'AddMemberScreen'>
> = ({ navigation, route }) => {
  const id = route?.params?.channelId;
  const channelInfo = useAppSelector(getSelectedChannel);
  const channelId = channelInfo.id;

  const channelDetails =
    channelInfo.type === ChannelType.Thread
      ? getThreadById(channelId)
      : getChannelById(channelId);
  return (
    <GradientView style={{ paddingHorizontal: 0 }}>
      <AddMember
        route={route}
        id={id}
        navigation={navigation}
        channelDetails={channelDetails}
        navigateToChannelDetailsScreen={() => {
          //@ts-ignore
          navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK, {
            screen: SELLER_NATIVE_APP_ROUTES.CHANNEL_DETAILS_SCREEN,
            params: {
              channelId: id,
            },
          });
        }}
      />
    </GradientView>
  );
};
