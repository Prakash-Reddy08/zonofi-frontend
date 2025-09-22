import { useEffect, useMemo } from 'react';
import {
  ConversationData,
  ConversationStatusGroup,
  getConversationStatusMap,
  getWorkspaceId,
  useAppSelector,
  useUpdateStatusMutation,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';

interface UpdateStatusPayload {
  updateConversations: (item: ConversationData) => void;
}

const StatusImageMap: Record<ConversationStatusGroup, string> = {
  [ConversationStatusGroup.OPEN]: SHARED_SVGS.NewConversation,
  [ConversationStatusGroup.INPROGRESS]: SHARED_SVGS.InProgressConversation,
  [ConversationStatusGroup.CLOSED]: SHARED_SVGS.ClosedConversation,
};

export const useUpdateStatus = ({
  updateConversations,
}: UpdateStatusPayload) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const statusMap = useAppSelector(getConversationStatusMap);
  const [updateStatus, updateStatusResponse] = useUpdateStatusMutation();

  const onUpdateStatus = ({
    status,
    conversationId,
  }: {
    status: string;
    conversationId: string;
  }) => {
    console.log('stttatus update : ', status);
    updateStatus({
      conversationId,
      sellerWorkspaceId: workspaceId,
      status,
    });
  };

  useEffect(() => {
    if (updateStatusResponse.isSuccess && updateStatusResponse.data?.data) {
      updateConversations(updateStatusResponse.data?.data);
    }
  }, [updateStatusResponse]);

  const statusData = useMemo(() => {
    return Object.entries(statusMap).flatMap(([category, statusList]) => {
      return statusList.map((status) => ({
        title: status,
        image: StatusImageMap[category as ConversationStatusGroup],
      }));
    });
  }, [statusMap]);

  return { statusData, onUpdateStatus };
};
