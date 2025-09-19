import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getCurrentConversation,
  getUserData,
  getWaConfig,
  getWorkspaceId,
  updateCurrentConversation,
  useAppSelector,
  useLazyGetConversationMessageQuery,
  useLazyGetConversationsQuery,
  dispatch,
  ConversationMessage,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { usePublishMessage } from '@zonofi/chats-common';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';
import { MessagePayload, MessageType } from '@zonofi/common';
import { Keyboard } from 'react-native';

const POLL_INTERVAL = 1000;

export const useConversationDetails = (
  conversationId: string,
  isNotification: boolean
) => {
  const pollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pollCountRef = useRef(0);

  const [messagesState, setMessagesState] = useState<ConversationMessage[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [listLoader, setListLoader] = useState(true);
  const [sendLoader, setSendLoader] = useState(false);
  const [sortOrder, setSortOrder] = useState<'latest' | 'oldest'>('latest');
  const [channelId, setChannelId] = useState('');
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  const [fetchMessagesApi, messagesApiResponse] =
    useLazyGetConversationMessageQuery();
  const [fetchConversationsApi, conversationsApiResponse] =
    useLazyGetConversationsQuery();
  const [channelDetailsApi] = useLazyGetChannelDetailsQuery();
  const { publishMessage } = usePublishMessage();

  const workspaceId = useAppSelector(getWorkspaceId);
  const user = useAppSelector(getUserData);
  const currentConversation = useAppSelector(getCurrentConversation);
  const { customerId = '' } = currentConversation ?? {};

  const waConfig = useAppSelector(getWaConfig);
  const waConfigId = waConfig?.[0]?.id;

  /** fetch conversation if from notification */
  useEffect(() => {
    if (isNotification && conversationId) {
      fetchConversationsApi({
        sellerWorkspaceId: workspaceId,
        limit: 1,
        conversationId,
      });
    }
  }, [isNotification, conversationId]);

  useEffect(() => {
    if (
      conversationsApiResponse.isSuccess &&
      conversationsApiResponse.data?.data
    ) {
      const conversation = Array.isArray(conversationsApiResponse.data.data[0])
        ? conversationsApiResponse.data.data[0][0]
        : conversationsApiResponse.data.data[0];
      dispatch(updateCurrentConversation(conversation));
    }
  }, [conversationsApiResponse]);

  useEffect(() => {
    if (customerId) {
      const payload = {
        workspaceId,
        sellerWorkspaceId: workspaceId,
        customerId,
        channelType: 'C',
      };
      channelDetailsApi(payload)?.then((res) => {
        if (res?.data) {
          setChannelId(res?.data?.id);
        }
      });
    }
  }, [customerId]);

  /** cleanup poll on unmount */
  useEffect(() => {
    return () => {
      if (pollTimeoutRef.current) {
        clearTimeout(pollTimeoutRef.current);
        pollTimeoutRef.current = null;
      }
    };
  }, []);

  /** fetch messages list */
  const getMessages = useCallback(() => {
    if (!conversationId) return;
    fetchMessagesApi({ conversationId, sellerWorkspaceId: workspaceId });
  }, [conversationId]);

  useEffect(() => {
    if (conversationId) getMessages();
  }, [conversationId]);

  useEffect(() => {
    if (messagesApiResponse.isSuccess && messagesApiResponse.data?.data) {
      const messages = messagesApiResponse.data.data ?? [];

      const sortedMessages =
        sortOrder === 'latest'
          ? [...messages].sort(
              (a, b) => Number(b.timetoken) - Number(a.timetoken)
            )
          : [...messages].sort(
              (a, b) => Number(a.timetoken) - Number(b.timetoken)
            );

      setMessagesState(sortedMessages);
    }
  }, [messagesApiResponse, sortOrder]);

  /** input validation */
  const isValidInputText = useCallback(() => {
    return !!messageInput.trim().length;
  }, [messageInput]);

  const handleSendMsg = useCallback(() => {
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
  }, [conversationId, messagesState]);

  /** send new message */
  const onSendMessagePress = useCallback(async () => {
    setSendLoader(true);
    if (!isValidInputText()) return;

    const messageId = uuidv4() as string;
    const message: MessagePayload = {
      _id: messageId,
      text: messageInput,
      type: MessageType.TEXT,
      source: 'system',
      sId: user?.id,
      cId: channelId,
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
      await publishMessage(channelId, message, [], conversationId);
      handleSendMsg();
    } finally {
      setMessageInput('');
      setSendLoader(false);
    }
  }, [conversationId, messageInput, customerId]);

  const handleSortOrderChange = () => {
    setSortOrder((prev) => (prev === 'latest' ? 'oldest' : 'latest'));
  };

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });
    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    getMessages();

    setTimeout(() => {
      setRefreshing(false);
    }, 500);
  }, []);

  return {
    currentConversation,
    messagesState,
    messageInput,
    setMessageInput,
    sendLoader,
    onSendMessagePress,
    listLoading:
      listLoader &&
      (messagesApiResponse.isUninitialized ||
        messagesApiResponse.isLoading ||
        messagesApiResponse.isFetching),
    sortOrder,
    handleSortOrderChange,
    channelId,
    keyboardHeight,
    onRefresh,
    refreshing,
  };
};
