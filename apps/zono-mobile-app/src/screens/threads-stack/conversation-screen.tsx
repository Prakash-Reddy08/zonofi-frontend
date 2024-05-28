import { useNavigation } from '@react-navigation/native';
import { MessageActionKeys } from '@zonofi/pubnub-common';
import {
  ChannelTypeEnum,
  dispatch,
  getCurrentChannel,
  store,
  updateCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ConversationModalGroup,
  ConversationModalRef,
  MessageInput,
  MessageList,
  ZONOAPPROUTES,
  TopHeader,
  WarningModal,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import { View } from 'react-native';

export const ConversationScreen: React.FC = () => {
  const ref = React.useRef<ConversationModalRef>(null);

  const onMessageActionPress: Partial<Record<MessageActionKeys, () => void>> = {
    delete: () => ref?.current?.onDeleteMessage(),
    forward: () => ref?.current?.onForwardMessage()
  };

  const channel = getCurrentChannel(store.getState());
  const {
    channelName,
    customers = [],
    teamMembers = [],
    id: channelId,
    type,
    isActive,
  } = channel || {};
  const subHeaderText = `${customers.length + teamMembers.length} Members`;
  const navigation = useNavigation();
  const onGoBack = () => {
    dispatch(updateCurrentChannel(''));
    navigation.canGoBack && navigation.goBack();
  };

  const isClosedThread = type?.includes('TH') && !isActive;

  const canType = useMemo(
    () =>
      !isEmpty(channelId) &&
      !isClosedThread &&
      !([ChannelTypeEnum.PRINCIPAL, ChannelTypeEnum.APP] as string[])?.includes(
        type
      ),
    [channelId, isClosedThread, type]
  );

  return (
    <>
      <View
        style={[
          globalStyles.flex1,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <TopHeader
          headerText={channelName}
          subHeaderText={subHeaderText}
          onGoBack={onGoBack}
          showInfoIcon={true}
          onClikInfoIcon={() =>
            navigation.navigate(ZONOAPPROUTES.THREAD_DETAILS)
          }
        />

        <View style={[globalStyles.flex1, globalStyles.topBorderR12]}>
          <MessageList onMessageActionPress={onMessageActionPress} />
        </View>
        <MessageInput hidden={!canType} />
      </View>
      <ConversationModalGroup ref={ref} />
    </>
  );
};
