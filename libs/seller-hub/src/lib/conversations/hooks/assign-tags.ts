import {
  ConversationData,
  getSellerWorkspaceId,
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
    [conversation.metadata.tags]
  );

  const onUpdateTags = (tags: string[]) => {
    updateTags({
      workspaceId,
      conversationId: conversation.conversationId,
      tags,
    });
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
    const assignedTags = conversation.metadata.tags ?? [];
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
