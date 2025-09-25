import { useState, useEffect } from 'react';
import {
  ConversationData,
  ConversationMessage,
  dispatch,
  getCurrentConversation,
  getWorkspaceId,
  updateCurrentConversation,
  useAppSelector,
  useLazyGetConversationMessageQuery,
  useLazyGetConversationTagsQuery,
  useUpdateConversationTagsMutation,
} from '@zonofi/seller-rtk-store';
import { triggerToastMessage } from '../../utils/toast-utils';
import { camelCase, startCase } from 'lodash';
import { ConversationSendMessageDropdown } from '../constants';

export const useGetConversationMessageList = ({
  conversationId,
}: {
  conversationId: string;
}) => {
  const [fetchMessages, messagesResponse] =
    useLazyGetConversationMessageQuery();
  const [updateConversationTagsAPI, updateConversationTagsAPIResponse] =
    useUpdateConversationTagsMutation();
  const [getConversationTagsAPI, getConversationTagsAPIResponse] =
    useLazyGetConversationTagsQuery();

  const [messages, setMessages] = useState<ConversationMessage[]>([]);

  const workspaceId = useAppSelector(getWorkspaceId);
  const currentConversation = useAppSelector(getCurrentConversation);

  const [oldestFirst, setOldestFirst] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] =
    useState<ConversationSendMessageDropdown>(
      ConversationSendMessageDropdown.SEND_TO_CUSTOMER
    );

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

  const removeCurrentTag = (tag: string, fn?: () => void) => {
    console.log('Removing tag: ', tag);
    const updatedTags = (currentConversation?.metadata?.tags || [])?.filter(
      (t) => t !== tag
    );
    console.log('updatedTags: ', updatedTags);
    updateConversationTagsAPI({
      tags: updatedTags,
      conversationId,
      workspaceId,
    })
      ?.unwrap()
      ?.then((res) => {
        fn?.();
        triggerToastMessage({
          message: `${startCase(camelCase(tag))} tag removed successfully`,
          type: 'success',
        });
      })
      ?.catch((e) => {
        fn?.();
        triggerToastMessage({
          message: `Error removing tag ${startCase(camelCase(tag))}`,
          type: 'error',
        });
      });
  };

  const editCurrentTag = (tag: string, updatedTag: string, fn: () => void) => {
    console.log('Editing tag : ', tag);
    const updatedTags = (currentConversation?.metadata?.tags || [])?.map(
      (ctag) => {
        if (ctag === updatedTag) return tag;
        return ctag;
      }
    );
    console.log('updatedTags : ', updatedTags);
    updateConversationTagsAPI({
      tags: updatedTags,
      conversationId,
      workspaceId,
    })
      ?.unwrap()
      ?.then((res) => {
        fn();
        triggerToastMessage({
          message: `${startCase(camelCase(tag))} tag edited successfully`,
          type: 'success',
        });
      })
      ?.catch((e) => {
        triggerToastMessage({
          message: `Error editing tag ${startCase(camelCase(tag))}`,
          type: 'error',
        });
      });
  };

  const createNewConversationTag = (tag: string) => {
    updateConversationTagsAPI({
      tags: [tag, ...(currentConversation?.metadata?.tags || [])],
      conversationId,
      workspaceId,
    })
      ?.unwrap()
      ?.then((res) => {
        triggerToastMessage({
          message: `${startCase(camelCase(tag))} tag created successfully`,
          type: 'success',
        });
      })
      ?.catch((e) => {
        triggerToastMessage({
          message: `Error creating tag ${startCase(camelCase(tag))}`,
          type: 'error',
        });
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
          const updatedConversation = {
            ...currentConversation,
            metadata: { ...currentConversation?.metadata, tags: res?.tags },
          } as ConversationData;
          dispatch(updateCurrentConversation(updatedConversation));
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
      const updatedConversation = {
        ...currentConversation,
        metadata: {
          ...currentConversation?.metadata,
          tags: updateConversationTagsAPIResponse?.data?.tags,
        },
      } as ConversationData;
      dispatch(updateCurrentConversation(updatedConversation));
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
    createNewConversationTag,
    removeCurrentTag,
    editCurrentTag,
    selectedOption,
    setSelectedOption,
  };
};
