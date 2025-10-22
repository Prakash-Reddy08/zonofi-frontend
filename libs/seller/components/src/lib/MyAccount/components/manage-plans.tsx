import React, { useEffect, useState } from 'react';
import { PlanYourBusiness } from './plan-your-business/planYourBusiness';
import {
  ToastType,
  TostMsg,
  TrackEventType,
  finService,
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

  useEffect(() => {
    finService.trackEvent(TrackEventType.PLANS_SUBSCRIPTION_VIEW);
  }, []);

  return (
    <>
      <PlanYourBusiness />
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
