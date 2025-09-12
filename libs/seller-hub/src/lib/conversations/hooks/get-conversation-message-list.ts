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

  const [oldestFirst, setOldestFirst] = useState<boolean>(false);

  const getMessages = () => {
    fetchMessages({ conversationId, sellerWorkspaceId: workspaceId });
  };

  const handleSendMsg = () => {
    fetchMessages({ conversationId, sellerWorkspaceId: workspaceId })?.then(
      (res) => {
        res?.data?.data?.length === messages?.length && handleSendMsg();
      }
    );
  };

  const handleSortMessages = (oldestFirst: boolean) => {
    setMessages((prev) => {
      const messages = prev?.flatMap((el) => el);
      const sortedMessages = messages?.sort((a, b) =>
        oldestFirst
          ? Number(a.timetoken) - Number(b.timetoken)
          : Number(b.timetoken) - Number(a.timetoken)
      );
      return sortedMessages;
    });
  };

  useEffect(() => {
    getMessages();
  }, [conversationId]);

  useEffect(() => {
    if (messagesResponse.isSuccess && messagesResponse.data) {
      setMessages(messagesResponse.data.data ?? []);
      handleSortMessages(oldestFirst);
    }
  }, [messagesResponse]);

  useEffect(() => {
    console.log('oldestFirst: ', oldestFirst);
    handleSortMessages(oldestFirst);
  }, [oldestFirst]);

  return {
    messages,
    isLoading:
      messagesResponse.isUninitialized ||
      messagesResponse.isFetching ||
      messagesResponse.isLoading,
    handleSendMsg,
    setOldestFirst,
    oldestFirst,
  };
};
