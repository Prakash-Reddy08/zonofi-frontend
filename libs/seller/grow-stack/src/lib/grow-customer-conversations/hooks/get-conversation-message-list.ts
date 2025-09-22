import { useState, useEffect } from 'react';
import {
  ConversationMessage,
  getWorkspaceId,
  useAppSelector,
  useLazyGetConversationMessageQuery,
  useLazyGetConversationTagsQuery,
  useUpdateConversationTagsMutation,
} from '@zonofi/seller-rtk-store';

export const useGetConversationMessageList = ({
  conversationId,
  tags = [] as string[],
}: {
  conversationId: string;
  tags?: string[];
}) => {
  const [fetchMessages, messagesResponse] =
    useLazyGetConversationMessageQuery();
  const [updateConversationTagsAPI, updateConversationTagsAPIResponse] =
    useUpdateConversationTagsMutation();
  const [getConversationTagsAPI, getConversationTagsAPIResponse] =
    useLazyGetConversationTagsQuery();

  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [conversationTags, setConversationTags] = useState<string[]>(tags);
  const workspaceId = useAppSelector(getWorkspaceId);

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

  const updateConversationTags = (
    tagsMap: Record<string, string>,
    tags: string[]
  ) => {
    const updatedTagsArray = tags?.map((tag) => {
      if (tag in tagsMap) {
        return tagsMap[tag];
      } else {
        return tag;
      }
    });

    const payload = {
      tags: updatedTagsArray,
      conversationId,
      workspaceId,
    };

    updateConversationTagsAPI(payload);
  };

  const removeCurrentTag = (tag: string) => {
    console.log('Removing tag: ', tag);
    const updatedTags = conversationTags?.filter((t) => t !== tag);
    console.log('updatedTags: ', updatedTags);
    updateConversationTagsAPI({
      tags: updatedTags,
      conversationId,
      workspaceId,
    });
  };

  const createNewConversationTag = (tag: string) => {
    updateConversationTagsAPI({
      tags: [tag, ...conversationTags],
      conversationId,
      workspaceId,
    });
  };

  const getConversationTags = () => {
    getConversationTagsAPI({
      conversationId,
      sellerWorkspaceId: workspaceId,
    })
      ?.unwrap()
      ?.then((res) => {
        console.log('conversation tags res : ', res);
        if (res) {
          setConversationTags(res?.tags);
        }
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

  useEffect(() => {
    if (
      updateConversationTagsAPIResponse.isSuccess &&
      updateConversationTagsAPIResponse.data
    ) {
      console.log(
        'tags data from api : ',
        updateConversationTagsAPIResponse?.data?.tags
      );
      setConversationTags(updateConversationTagsAPIResponse.data.tags);
    }
  }, [updateConversationTagsAPIResponse]);

  useEffect(() => {
    getConversationTags();
  }, []);

  return {
    messages,
    isLoading:
      messagesResponse.isUninitialized ||
      messagesResponse.isFetching ||
      messagesResponse.isLoading,
    handleSendMsg,
    setOldestFirst,
    oldestFirst,
    updateConversationTags,
    conversationTags,
    createNewConversationTag,
    removeCurrentTag,
  };
};
