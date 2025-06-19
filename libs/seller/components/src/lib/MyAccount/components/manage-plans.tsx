import React, { useEffect, useState } from 'react';
import { PlanYourBusiness } from './plan-your-business/planYourBusiness';
import {
  getWorkspaceId,
  ToastType,
  TostMsg,
  TrackEventType,
  UpgradePlanRequest,
  useAppSelector,
  useTrackEventMutation,
  useUpgradePlanMutation,
} from '@zonofi/seller-rtk-store';
import { Toast } from '@zonofi/shared';

export const ManagePlans = () => {
  const [toastMsg, setToastMsg] = useState<
    TostMsg & { extraComponents?: JSX.Element | null }
  >({
    toast: false,
    toastType: ToastType.SUCCESS,
    title: '',
    msg: '',
    extraComponents: null,
  });

  const [upgradePlanAPI, upgradePlanAPIResponse] = useUpgradePlanMutation();
  const [trackEventApi] = useTrackEventMutation();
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
      trackEventApi({ eventType: TrackEventType.PLANS_UPGRADE_INITIATED });
    } catch (err) {
      console.log('Error calling the upgrade plan API:', err);
    }
  };

  useEffect(() => {
    trackEventApi({ eventType: TrackEventType.PLANS_SUBSCRIPTION_VIEW });
  }, []);

  useEffect(() => {
    if (upgradePlanAPIResponse?.isSuccess) {
      console.log('upgradePlanAPIResponse : ', upgradePlanAPIResponse?.data);
      if (upgradePlanAPIResponse?.data?.message) {
        setToastMsg({
          toast: true,
          toastType: ToastType.SUCCESS,
          msg: upgradePlanAPIResponse?.data?.message,
          title: 'Success',
        });
      } else {
        window.location.href = upgradePlanAPIResponse?.data?.url;
      }
    }
  }, [upgradePlanAPIResponse]);

  return (
    <>
      <PlanYourBusiness
        onSelect={onPlanSelect}
        updatePlanAPIResponse={upgradePlanAPIResponse}
      />
      <Toast
        open={toastMsg?.toast}
        description={toastMsg?.msg}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg?.title}
        toastType={ToastType.SUCCESS}
      />
    </>
  );
};
