import {
  ConversationMessage,
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetConversationMessageQuery,
} from '@zonofi/zono-money-store';
import { useState, useEffect } from 'react';

export const useGetConversationMessageList = ({
  conversationId,
}: {
  conversationId: string;
}) => {
  const [fetchMessages, messagesResponse] =
    useLazyGetConversationMessageQuery();
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const workspaceId = useAppSelector(getSellerWorkspaceId);

  const getMessages = () => {
    fetchMessages({ conversationId, sellerWorkspaceId: workspaceId });
  };

  const handleSendMsg = () => {
    fetchMessages({ conversationId, sellerWorkspaceId: workspaceId })?.then(
      (res) => {
        res?.data?.data?.length === messages?.length && handleSendMsg();
      },
    );
  };

  useEffect(() => {
    getMessages();
  }, [conversationId]);

  useEffect(() => {
    if (messagesResponse.isSuccess && messagesResponse.data) {
      setMessages(messagesResponse.data.data ?? []);
    }
  }, [messagesResponse]);

  return {
    messages,
    isLoading:
      messagesResponse.isUninitialized ||
      messagesResponse.isFetching ||
      messagesResponse.isLoading,
    handleSendMsg,
  };
};
