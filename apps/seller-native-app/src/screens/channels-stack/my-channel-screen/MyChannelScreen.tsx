import { ChannelsStackNavProps } from '../../../navigation';
import React from 'react';
import { ChannelsContainer } from '@zonofi/seller-channels-stack';
import { GradientView } from '@zonofi/seller-design-system';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const MyChannelScreen: React.FC<
  ChannelsStackNavProps<'MyChannelScreen'>
> = ({ navigation }) => {
  return (
    <GradientView>
      <ChannelsContainer
        channelID={''}
        navigateToChannelDetailsScreen={() =>
          //@ts-ignore
          navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHANNEL_DETAILS_SCREEN)
        }
        navigateToChatScreen={(id: string) =>
          //@ts-ignore
          navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHATS_STACK, {
            screen: SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
            params: { channelId: id },
          })
        }
        navigateToCreateChannelsScreen={() =>
          //@ts-ignore
          navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK, {
            screen: SELLER_NATIVE_APP_ROUTES.CREATE_CHANNEL_SCREEN,
          })
        }
      />
    </GradientView>
  );
};
