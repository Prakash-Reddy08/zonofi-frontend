import {
  ConversationData,
  dispatch,
  ErrorVariants,
  getSellerWorkspaceId,
  showToast,
  useAppSelector,
  useUpdateConversationTagsMutation,
} from '@zonofi/zono-money-store';
import { useEffect, useMemo } from 'react';

interface AssignTagPayload {
  conversation: ConversationData;
  updateConversations: (item: ConversationData) => void;
}

export const useAssignTags = ({
  conversation,
  updateConversations,
}: AssignTagPayload) => {
  const [updateTags, updateTagsResponse] = useUpdateConversationTagsMutation();
  const workspaceId = useAppSelector(getSellerWorkspaceId);

  const assignedTags = useMemo(
    () => conversation.metadata.tags ?? [],
    [conversation]
  );

  const showSuccessMessage = (tags: string[]) => {
    let successMsg = '';
    if (assignedTags.length < tags.length) {
      successMsg = 'Tag added successfully';
    } else if (assignedTags.length > tags.length) {
      successMsg = 'Tag removed successfully';
    }
    if (successMsg.length !== 0) {
      dispatch(
        showToast({
          canDisplay: true,
          message: successMsg,
          responseStatus: 'success',
          type: ErrorVariants.SUCCESS,
        })
      );
    }
  };

  const onUpdateTags = (tags: string[]) => {
    updateTags({
      workspaceId,
      conversationId: conversation.conversationId,
      tags,
    }).then(() => showSuccessMessage(tags));
  };

  useEffect(() => {
    if (updateTagsResponse.isSuccess && updateTagsResponse.data) {
      const updatedConversation: ConversationData = {
        ...conversation,
        metadata: {
          ...conversation.metadata,
          tags: updateTagsResponse.data.tags ?? [],
        },
      };
      updateConversations(updatedConversation);
    }
  }, [conversation, updateTagsResponse]);

  const onRemoveTag = (tag: string) => {
    const tags = assignedTags.filter((x) => x !== tag);
    onUpdateTags(tags);
  };

  const onAssignTag = (tag: string) => {
    const tags = [...assignedTags];
    tags.push(tag);
    onUpdateTags(tags);
  };

  return { onRemoveTag, onAssignTag };
};
