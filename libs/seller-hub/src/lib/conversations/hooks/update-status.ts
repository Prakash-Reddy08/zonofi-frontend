import {
  ConversationData,
  ConversationStatusGroup,
  getConversationStatusMap,
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetConversationStatusesQuery,
  useUpdateStatusMutation,
} from '@zonofi/zono-money-store';
import { useEffect, useCallback, useMemo } from 'react';
import { SVGS } from '../../assets';

interface UpdateStatusPayload {
  updateConversations: (item: ConversationData) => void;
}

const StatusImageMap: Record<ConversationStatusGroup, string> = {
  [ConversationStatusGroup.OPEN]: SVGS.NewConversation,
  [ConversationStatusGroup.INPROGRESS]: SVGS.InProgressConversation,
  [ConversationStatusGroup.CLOSED]: SVGS.ClosedConversation,
};

export const useUpdateStatus = ({
  updateConversations,
}: UpdateStatusPayload) => {
  const workspaceId = useAppSelector(getSellerWorkspaceId);
  const statusMap = useAppSelector(getConversationStatusMap);
  const [updateStatus, updateStatusResponse] = useUpdateStatusMutation();

  const onUpdateStatus = ({
    status,
    conversationId,
  }: {
    status: string;
    conversationId: string;
  }) => {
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
