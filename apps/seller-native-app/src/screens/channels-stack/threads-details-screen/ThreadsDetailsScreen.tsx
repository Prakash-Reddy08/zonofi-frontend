import { ChannelsStackNavProps } from '../../../navigation/stack-param-list';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  isWeb,
  LinearGradientCard,
  SELLER_NATIVE_APP_ROUTES,
} from '@zonofi/shared';
import { ChatHeader, Conversation } from '@zonofi/seller-chats-stack';
import {
  getSelectedChatChannelId,
  getThreadById,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const ThreadsDetailsScreen: React.FC<
  ChannelsStackNavProps<'ThreadDetailsScreen'>
> = ({ navigation, route }) => {
  const user = useAppSelector(getUserData);
  const selectedChannelId = useAppSelector(getSelectedChatChannelId);
  const channel = getThreadById(selectedChannelId);
  const threadId = route?.params?.threadId ?? '';
  const [forwardModel, setForwardModal] = useState();
  return (
    <LinearGradientCard cardStyle={{ flex: 1 }}>
      <ChatHeader
        channel={channel}
        navigateToChannelDetailsScreen={() => {
          if (!isWeb()) {
            navigation.navigate(
              //@ts-ignore
              SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK,
              {
                screen: SELLER_NATIVE_APP_ROUTES.CHANNEL_DETAILS_SCREEN,
                params: {
                  channelId: channel?.id,
                },
              }
            );
          } else {
            // linkTo(
            //   `/admin/communication/channels/details?channelID=${channel.id}`
            // );
          }
        }}
        goBack={() => {
          navigation.navigate(
            //@ts-ignore
            SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK,
            {
              screen: SELLER_NATIVE_APP_ROUTES.MY_CHANNEL_SCREEN,
            }
          );
        }}
      />
      <Conversation
        user={user}
        channelItem={channel}
        setForwardModal={setForwardModal}
      />
    </LinearGradientCard>
  );
};
