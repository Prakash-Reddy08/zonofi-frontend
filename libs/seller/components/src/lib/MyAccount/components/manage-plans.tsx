import React, { useEffect } from 'react';
import { PlanYourBusiness } from './plan-your-business/planYourBusiness';
import {
  getWorkspaceId,
  UpgradePlanRequest,
  useAppSelector,
  useUpgradePlanMutation,
} from '@zonofi/seller-rtk-store';

export const ManagePlans = () => {
  const [upgradePlanAPI, upgradePlanAPIResponse] = useUpgradePlanMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const onPlanSelect = async (plan_code: string) => {
    console.log(plan_code);
    const payload: UpgradePlanRequest = {
      sellerWorkspaceId: workspaceId,
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        plan_code: plan_code,
      },
    };
    try {
      await upgradePlanAPI(payload);
    } catch (err) {
      console.log('Error calling the upgrade plan API:', err);
    }
  };

  useEffect(() => {
    if (upgradePlanAPIResponse?.isSuccess) {
      window.location.href = upgradePlanAPIResponse?.data?.url;
    }
  }, [upgradePlanAPIResponse]);

  return (
    <PlanYourBusiness
      onSelect={onPlanSelect}
      updatePlanAPIResponse={upgradePlanAPIResponse}
    />
  );
};
