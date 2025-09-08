import React, { useEffect, useRef, useState } from 'react';
import { Linking, ScrollView, View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ConversationData,
  ConversationMessage,
  dispatch,
  getCurrentConversation,
  getWorkspaceId,
  updateAlreadyAssignedMembers,
  useAppSelector,
  useLazyGetConversationMessageQuery,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  ScreenWrapper,
  ThreadsStackNavProps,
  TopHeader,
  AssignTeamMembersModal,
  CurrentConversationCard,
  ConversationInfoModal,
  ConversationMessageList,
  globalStyles,
  Text,
  MessageInputBar,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';

export const ConversationDetailsScreen: React.FC<
  ThreadsStackNavProps<'ConversationDetailsScreen'>
> = ({ navigation }) => {
  const assignMembersModalRef = useRef<BottomSheetModal>(null);
  const conversationInfoModalRef = useRef<BottomSheetModal>(null);

  const [fetchMessagesApi, messagesApiResponse] =
    useLazyGetConversationMessageQuery();

  const workspaceId = useAppSelector(getWorkspaceId);
  const currentConversation = useAppSelector(getCurrentConversation);
  const {
    conversationId = '',
    customerName = '',
    customerPhone = '',
    metadata: { assignedTo = [], tags = [] },
  } = currentConversation as ConversationData;

  const [messagesState, setMessagesState] = useState<ConversationMessage[]>([]);
  const [messageInput, setMessageInput] = useState('');

  const getMessages = () => {
    fetchMessagesApi({ conversationId, sellerWorkspaceId: workspaceId });
  };

  useEffect(() => {
    getMessages();
  }, [conversationId]);

  useEffect(() => {
    if (messagesApiResponse.isSuccess && messagesApiResponse.data?.data) {
      setMessagesState(messagesApiResponse.data.data ?? []);
    }
  }, [messagesApiResponse]);

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: colors['lightTheme'].cloudedPearl }}
      backgroundColor={colors['lightTheme'].white}
    >
      <TopHeader
        headerText={customerName}
        onGoBack={handleGoBack}
        onClikInfoIcon={() => conversationInfoModalRef.current?.present()}
        onshowCallClick={() => {
          Linking.openURL(`tel:${customerPhone?.slice(3) || ''}`);
        }}
        onWhatsAppClick={() => {
          Linking.openURL(
            `whatsapp://send?phone=${customerPhone?.slice(1) || ''}`,
          );
        }}
        showActionsStyle={{ gap: 0 }}
        titleTruncateLength={35}
      />

      {currentConversation && (
        <CurrentConversationCard
          conversation={currentConversation}
          onAssignMemberPress={() => {
            dispatch(updateAlreadyAssignedMembers(assignedTo));
            assignMembersModalRef.current?.present();
          }}
        />
      )}

      <View style={[globalStyles.flex1, globalStyles.pT14, globalStyles.pH12]}>
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mB16]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].jetBlack },
            ]}
          >
            {'Comments'}
          </Text>

          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold14,
                { color: colors['lightTheme'].jetBlack },
              ]}
            >
              {'Latest First'}
            </Text>
            <Icon
              type={'feather'}
              name={'arrow-up'}
              color={colors['lightTheme'].jetBlack}
              size={17}
            />
          </View>
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          <ConversationMessageList
            messages={messagesState}
            loading={
              messagesApiResponse.isUninitialized ||
              messagesApiResponse.isLoading ||
              messagesApiResponse.isFetching
            }
          />
        </ScrollView>
      </View>
      <MessageInputBar
        value={messageInput}
        onChangeText={(item) => setMessageInput(item)}
        onSend={() => {}}
      />

      <AssignTeamMembersModal
        ref={assignMembersModalRef}
        onClose={() => {
          assignMembersModalRef?.current?.dismiss();
        }}
        id={conversationId}
        name={customerName}
      />

      <ConversationInfoModal
        ref={conversationInfoModalRef}
        handleClose={() => conversationInfoModalRef.current?.dismiss()}
        conversation={currentConversation as ConversationData}
      />
    </ScreenWrapper>
  );
};
