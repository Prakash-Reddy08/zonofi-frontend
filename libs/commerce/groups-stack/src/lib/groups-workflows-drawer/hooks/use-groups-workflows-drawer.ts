import React, { useEffect, useState } from 'react';
import {
  TransitionRuleType,
  getWorkspaceId,
  useAppSelector,
  useLazyGetGroupTransitionsQuery,
  useUpdateGroupTransitionsMutation,
} from '@zonofi/seller-rtk-store';

interface UseGroupsWorkflowsType {
  openWorkflowDrawer: boolean;
  customerGroupId?: string;
}

export const useGroupsWorkflows = ({
  openWorkflowDrawer,
  customerGroupId,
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

  const getTrasitions = () => {
    getGroupTransitions({
      sellerWorkspaceId: workspaceId,
      ...(customerGroupId ? { customerGroupId } : {}),
    });
  };

  useEffect(() => {
    getTrasitions();
  }, [openWorkflowDrawer]);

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
    ruleType: TransitionRuleType;
  }) => {
    updateGroupTransitions({
      sellerWorkspaceId: workspaceId,
      transitionId: payload.transitionId,
      body: {
        toGroupIds: payload.toGroupIds,
        ruleType: payload.ruleType,
      },
    });
  };

  useEffect(() => {
    if (updateGroupTransitionsResponse?.isSuccess) {
      getTrasitions();
    }
  }, [updateGroupTransitionsResponse]);

  return {
    workflowData,
    onUpdateGroupTransition,
    transitionHover,
    setTransitionHover,
  };
};
