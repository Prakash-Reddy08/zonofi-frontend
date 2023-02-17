import React from 'react';
import { GradientView } from '@zonofi/seller-design-system';
import { ChannelsStackNavProps } from 'apps/seller-native-app/src/navigation';
import { ChannelDetails } from '@zonofi/seller-channels-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const ChannelDetailsScreen: React.FC<
  ChannelsStackNavProps<'ChannelDetailsScreen'>
> = ({ navigation, route }) => {
  const channelId = route?.params?.channelId ?? '';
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
      />
    </GradientView>
  );
};
