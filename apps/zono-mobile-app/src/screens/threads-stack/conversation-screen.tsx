import { useNavigation } from '@react-navigation/native';
import { MessageActionKeys } from '@zonofi/pubnub-common';
import {
  ChannelTypeEnum,
  dispatch,
  getCurrentChannel,
  getUserData,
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
  InviteUserType,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import { View } from 'react-native';

export const ConversationScreen: React.FC = () => {
  const ref = React.useRef<ConversationModalRef>(null);

  const onMessageActionPress: Partial<Record<MessageActionKeys, () => void>> = {
    delete: () => ref?.current?.onDeleteMessage(),
    forward: () => ref?.current?.onForwardMessage(),
  };

  const channel = useAppSelector(getCurrentChannel);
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
  const userData = useAppSelector(getUserData);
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
  const isSalesRoleEnabled = userData.inviteUserType === InviteUserType.SALES;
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
            navigation.navigate(ZONOAPPROUTES.THREAD_DETAILS, {
              type: type,
              isSalesRoleEnabled: isSalesRoleEnabled,
            })
          }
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
