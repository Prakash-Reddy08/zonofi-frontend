import { useNavigation } from '@react-navigation/native';
import { MessageActionKeys } from '@zonofi/pubnub-common';
import {
  ChannelTypeEnum,
  dispatch,
  getCurrentChannel,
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
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import { View } from 'react-native';

type MessageActionsPressProps = Partial<
  Record<MessageActionKeys, () => void>
> & {
  zoom: (url: string) => void;
};
export const ConversationScreen: React.FC = () => {
  const ref = React.useRef<ConversationModalRef>(null);

  const onMessageActionPress: MessageActionsPressProps = {
    delete: () => ref?.current?.onDeleteMessage(),
    forward: () => ref?.current?.onForwardMessage(),
    zoom: (url: string) => ref?.current?.onZoomImage(url),
  };

  const channel = useAppSelector(getCurrentChannel);
  const {
    channelName,
    customers = [],
    teamMembers = [],
    companyTeamMembers = [],
    id: channelId,
    type,
    isActive,
  } = channel || {};

  const allTeamMembers = customers?.flatMap((customer) => customer?.team);

  const subHeaderText = `${
    customers.length +
    allTeamMembers.length +
    teamMembers.length +
    companyTeamMembers.length
  } Members`;

  const navigation = useNavigation();
  const onGoBack = () => {
    dispatch(updateCurrentChannel(''));
    navigation.canGoBack && navigation.goBack();
  };
  const isClosedThread = type?.includes('THT') && !isActive;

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
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <TopHeader
          headerText={channelName}
          subHeaderText={subHeaderText}
          onGoBack={onGoBack}
          showInfoIcon={true}
          onClikInfoIcon={() =>
            //@ts-ignore
            navigation.navigate(ZONOAPPROUTES.THREAD_DETAILS)
          }
          showBorderBottom={true}
        />

        <View style={[globalStyles.flex1]}>
          <MessageList onMessageActionPress={onMessageActionPress} />
        </View>
        <View style={[globalStyles.topBorderR12]}>
          <MessageInput hidden={!canType} />
        </View>
      </View>
      <ConversationModalGroup ref={ref} />
    </>
  );
};
