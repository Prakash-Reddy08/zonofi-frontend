import { useEffect, useState } from 'react';
import {
  ConversationData,
  dispatch,
  ErrorVariants,
  getCurrentConversation,
  getWorkspaceId,
  showToast,
  updateCurrentConversation,
  useAppSelector,
  useUpdateConversationTagsMutation,
} from '@zonofi/seller-rtk-store';

type TagActionType = '' | 'create' | 'remove';

export const useConversationTags = (
  conversationId: string,
  successCallback?: () => void
) => {
  const currentConversation = useAppSelector(getCurrentConversation);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [updateConversationTagsAPI, updateConversationTagsAPIResponse] =
    useUpdateConversationTagsMutation();

  const [tagActionType, setTagActionType] = useState<TagActionType>('');

  const { metadata: { tags = [] } = {} } = currentConversation ?? {};

  const onCreateNewTagPress = (tagName: string) => {
    setTagActionType('create');
    updateConversationTagsAPI({
      tags: [tagName, ...tags],
      conversationId,
      workspaceId,
    });
  };

  const onRemoveTagPress = (tagName: string) => {
    setTagActionType('remove');
    const updatedTags = tags.filter((tag) => tag !== tagName);
    updateConversationTagsAPI({
      tags: updatedTags,
      conversationId,
      workspaceId,
    });
  };

  useEffect(() => {
    if (
      updateConversationTagsAPIResponse.isSuccess &&
      updateConversationTagsAPIResponse.data?.tags &&
      currentConversation
    ) {
      const newTags = updateConversationTagsAPIResponse.data.tags;

      const updatedConversation = {
        ...currentConversation,
        metadata: {
          ...currentConversation.metadata,
          tags: newTags,
        },
      };
      successCallback?.();
      dispatch(
        updateCurrentConversation(updatedConversation as ConversationData)
      );
      dispatch(
        showToast({
          message: `Tag ${
            tagActionType === 'create' ? 'Created' : 'Removed'
          } Successfully`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    }
  }, [updateConversationTagsAPIResponse]);

  return {
    onCreateNewTagPress,
    onRemoveTagPress,
    createLoading: updateConversationTagsAPIResponse.isLoading,
  };
};
