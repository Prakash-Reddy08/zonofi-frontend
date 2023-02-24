import React from 'react';
import { GradientView } from '@zonofi/seller-design-system';
import { ChannelsStackNavProps } from 'apps/seller-native-app/src/navigation';
import { ChannelDetails } from '@zonofi/seller-channels-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import {
  ChannelType,
  getChannelById,
  getSelectedChannel,
  getThreadById,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const ChannelDetailsScreen: React.FC<
  ChannelsStackNavProps<'ChannelDetailsScreen'>
> = ({ navigation, route }) => {
  const channelInfo = useAppSelector(getSelectedChannel);
  const channelId = channelInfo.id;
  // const channelId = route?.params?.channelId ?? '';
  const channelDetails =
    channelInfo.type === ChannelType.Thread
      ? getThreadById(channelId)
      : getChannelById(channelId);
  return (
    <GradientView>
      <ChannelDetails
        channelId={channelId}
        onNext={undefined}
        onEdit={undefined}
        navigateToEditChannelScreen={(id: string, name: string) =>
          navigation.navigate(
            //@ts-ignore
            SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK,
            {
              screen: SELLER_NATIVE_APP_ROUTES.EDIT_CHANNEL_SCREEN,
              params: {
                channelId: id,
                channelName: name,
              },
            }
          )
        }
        channelDetails={channelDetails}
        goBack={() =>
          navigation.navigate(
            //@ts-ignore
            SELLER_NATIVE_APP_ROUTES.THREAD_DETAILS_SCREEN
          )
        }
        navigateToAddMemberScreen={(id: string) => {
          navigation.navigate(
            //@ts-ignore
            SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK,
            {
              screen: SELLER_NATIVE_APP_ROUTES.ADD_MEMBER_SCREEN,
              params: {
                channelId: id,
              },
            }
          );
        }}
        navigateToMyChannelScreen={() =>
          navigation.navigate(
            //@ts-ignore
            SELLER_NATIVE_APP_ROUTES.MY_CHANNEL_SCREEN
          )
        }
      />
    </GradientView>
  );
};
