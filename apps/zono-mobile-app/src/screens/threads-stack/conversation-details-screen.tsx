import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, Linking, ScrollView, View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ConversationData,
  ConversationMessage,
  dispatch,
  getCurrentConversation,
  getUserData,
  getWaConfig,
  getWorkspaceId,
  updateAlreadyAssignedMembers,
  updateCurrentConversation,
  useAppSelector,
  useLazyGetConversationMessageQuery,
  useLazyGetConversationsQuery,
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
  Strings,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { v4 as uuidv4 } from 'uuid';
import { MessagePayload, MessageType } from '@zonofi/common';
import moment from 'moment';
import { usePublishMessage } from '@zonofi/chats-common';
import { isEmpty } from 'lodash';

const POLL_INTERVAL = 1000;

export const ConversationDetailsScreen: React.FC<
  ThreadsStackNavProps<'ConversationDetailsScreen'>
> = ({ navigation, route }) => {
  const { conversationId = '', isNotification = false } = route?.params;
  const assignMembersModalRef = useRef<BottomSheetModal>(null);
  const conversationInfoModalRef = useRef<BottomSheetModal>(null);
  const pollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pollCountRef = useRef(0);

  const [fetchMessagesApi, messagesApiResponse] =
    useLazyGetConversationMessageQuery();
  const [fetchConversationsApi, conversationsApiResponse] =
    useLazyGetConversationsQuery();
  const { publishMessage } = usePublishMessage();

  const workspaceId = useAppSelector(getWorkspaceId);
  const user = useAppSelector(getUserData);
  const currentConversation = useAppSelector(getCurrentConversation);
  const {
    customerId = '',
    customerName = '',
    customerPhone = '',
    metadata: { assignedTo = [] } = {},
  } = currentConversation ?? {};

  const waConfig = useAppSelector(getWaConfig);
  const waConfigId = waConfig?.[0]?.id;

  const [messagesState, setMessagesState] = useState<ConversationMessage[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [listLoader, setListLoader] = useState(true);
  const [sendLoader, setSendLoader] = useState(false);

  useEffect(() => {
    if (isNotification && conversationId) {
      fetchConversationsApi({
        sellerWorkspaceId: workspaceId,
        limit: 1,
        conversationId: conversationId,
      });
    }
  }, [isNotification, conversationId]);

  useEffect(() => {
    if (
      conversationsApiResponse.isSuccess &&
      conversationsApiResponse.data?.data
    ) {
      const currentConversation = conversationsApiResponse.data?.data[0];
      dispatch(updateCurrentConversation(currentConversation));
    }
  }, [conversationsApiResponse]);

  useEffect(() => {
    return () => {
      if (pollTimeoutRef.current) {
        clearTimeout(pollTimeoutRef.current);
        pollTimeoutRef.current = null;
      }
    };
  }, []);

  const getMessages = () => {
    fetchMessagesApi({ conversationId, sellerWorkspaceId: workspaceId });
  };

  useEffect(() => {
    if (conversationId) {
      getMessages();
    }
  }, [conversationId]);

  useEffect(() => {
    if (messagesApiResponse.isSuccess && messagesApiResponse.data?.data) {
      setMessagesState(messagesApiResponse.data.data ?? []);
    }
  }, [messagesApiResponse]);

  const isValidInputText = useCallback(() => {
    return !!messageInput.trim().length;
  }, [messageInput]);

  const handleSendMsg = () => {
    if (pollCountRef.current >= 5) return;
    fetchMessagesApi({ conversationId, sellerWorkspaceId: workspaceId })?.then(
      (res) => {
        const newLength = res?.data?.data?.length ?? 0;

        if (newLength === messagesState?.length) {
          pollCountRef.current += 1;
          pollTimeoutRef.current = setTimeout(handleSendMsg, POLL_INTERVAL);
        } else {
          if (pollTimeoutRef.current) {
            clearTimeout(pollTimeoutRef.current);
            pollTimeoutRef.current = null;
          }
          pollCountRef.current = 0;
        }
      }
    );
  };

  const onSendMessagePress = async () => {
    setSendLoader(true);
    if (!isValidInputText()) return;

    const messageId = uuidv4() as string;
    const message: MessagePayload = {
      _id: messageId,
      text: messageInput,
      type: MessageType.TEXT,
      source: 'system',
      sId: user?.id,
      cAt: moment().valueOf(),
      user: {
        firstName: user?.firstName ?? '',
        lastName: user?.lastName ?? '',
        mobile: user?.mobile ?? '',
        email: user?.email ?? '',
        id: user?.id,
      },
      waConfigId,
      chnType: 'C',
      _v: 2,
    };

    try {
      setListLoader(false);
      await publishMessage('', message, [customerId], conversationId);
      handleSendMsg();
    } finally {
      setMessageInput('');
      setSendLoader(false);
    }
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleGoBack
    );

    return () => backHandler.remove();
  }, []);

  const handleGoBack = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
      screen: ZONOAPPROUTES.THREAD_SCREEN,
    });
    return true;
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
            `whatsapp://send?phone=${customerPhone?.slice(1) || ''}`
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
            {Strings.COMMENTS}
          </Text>

          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold14,
                { color: colors['lightTheme'].jetBlack },
              ]}
            >
              {Strings.LATEST_FIRST}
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
              listLoader &&
              (messagesApiResponse.isUninitialized ||
                messagesApiResponse.isLoading ||
                messagesApiResponse.isFetching)
            }
          />
        </ScrollView>
      </View>
      <MessageInputBar
        value={messageInput}
        onChangeText={(item) => setMessageInput(item)}
        onSend={onSendMessagePress}
        sendLoader={sendLoader}
        sendDisable={sendLoader || isEmpty(messageInput)}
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
