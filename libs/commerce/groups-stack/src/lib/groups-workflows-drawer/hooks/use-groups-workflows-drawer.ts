import React, { useEffect, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetGroupTransitionsQuery,
  useUpdateGroupTransitionsMutation,
} from '@zonofi/seller-rtk-store';

interface UseGroupsWorkflowsType {
  openWorkflowDrawer: boolean;
}

export const useGroupsWorkflows = ({
  openWorkflowDrawer,
}: UseGroupsWorkflowsType) => {
  const [getGroupTransitions, groupTransitionsResponse] =
    useLazyGetGroupTransitionsQuery();
  const [updateGroupTransitions, updateGroupTransitionsResponse] =
    useUpdateGroupTransitionsMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [transitionHover, setTransitionHover] = useState({
    open: false,
    id: '',
  });

  useEffect(() => {
    getGroupTransitions({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  const workflowData = {
    data: groupTransitionsResponse?.data,
    isLoading:
      groupTransitionsResponse?.isLoading ||
      groupTransitionsResponse?.isFetching,
    isError: groupTransitionsResponse?.isError,
  };

  const onUpdateGroupTransition = (payload: {
    toGroupIds: string[];
    transitionId: string;
  }) => {
    updateGroupTransitions({
      sellerWorkspaceId: workspaceId,
      transitionId: payload.transitionId,
      body: {
        toGroupIds: payload.toGroupIds,
      },
    });
  };

  useEffect(() => {
    if (updateGroupTransitionsResponse?.isSuccess) {
      getGroupTransitions({
        sellerWorkspaceId: workspaceId,
      });
    }
  }, [updateGroupTransitionsResponse]);

  return {
    workflowData,
    onUpdateGroupTransition,
    transitionHover,
    setTransitionHover,
  };
};
