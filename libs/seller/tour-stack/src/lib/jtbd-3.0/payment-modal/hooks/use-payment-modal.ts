import React, { useEffect, useState } from 'react';
import { SHARED_SVGS, TostMsg } from '@zonofi/shared';
import {
  ToastType,
  getChosenPlanInMyAccount,
  getWorkspaceId,
  useAppSelector,
  useSubscribeMutation,
  dispatch,
  updateChosenPlanInMyAccount,
  useLazySendAgreementDetailsQuery,
  Plan,
} from '@zonofi/seller-rtk-store';
import { useGetPlansData } from '@zonofi/seller-utilities';

export interface Feature {
  icon: string;
  title: string;
  description?: string;
}

export type SelectedScreen =
  | 'planSelection'
  | 'paymentSuccessful'
  | 'paymentFailed'
  | 'purchasePlan'
  | 'userAgreement';

const features: Feature[] = [
  {
    icon: SHARED_SVGS.AiDrivenRepliesIcon,
    title: 'AI-driven replies',
  },
  {
    icon: SHARED_SVGS.AutoSendInvoicesIcon,
    title: 'Auto-send invoices',
  },
  {
    icon: SHARED_SVGS.AutoSendLedgersIcon,
    title: 'Auto-send ledgers',
  },
  {
    icon: 'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/AutoPayments_Icon.svg',
    title: 'Auto Payment reminders',
  },
  {
    icon: SHARED_SVGS.BoostSalesReachIcon,
    title: 'Boost sales Reach',
  },
  {
    icon: SHARED_SVGS.ManageEnquiriesicon,
    title: 'Manage enquiries',
  },
  {
    icon: SHARED_SVGS.CTWAAdsIcon,
    title: 'CTWA Ads',
  },
  {
    icon: 'https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/PromoteOffers_Icon.svg',
    title: 'Promote offers',
  },
  {
    icon: SHARED_SVGS.EnhanceLoyaltyIcon,
    title: 'Enhance loyalty',
  },
  {
    icon: SHARED_SVGS.AnalyzeGrowthIcon,
    title: 'Analyze growth',
  },
  {
    icon: SHARED_SVGS.WhatsAppOrderingIcon,
    title: 'WhatsApp ordering',
  },
];

export const usePaymentModal = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [currentScreen, setCurrentScreen] =
    useState<SelectedScreen>('planSelection');
  const [toastMsg, setToastMsg] = useState<
    TostMsg & { extraComponents?: JSX.Element | null }
  >({
    toast: false,
    toastType: ToastType.SUCCESS,
    title: '',
    msg: '',
    extraComponents: null,
  });
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [selectedPlanCode, setSelectedPlanCode] = useState<string>('');
  const [sendAgreementDetailsAPI, sendAgreementDetailsAPIResponse] =
    useLazySendAgreementDetailsQuery();
  const [subscribeAPI, subscribeAPIResponse] = useSubscribeMutation();
  const [plans, setPlans] = useState<Plan[]>([]);
  const chosenPlanInMyAccount = useAppSelector(getChosenPlanInMyAccount);
  const {
    fetchPlans,
    plans: plansData,
    currency,
    getTierLevelByOrders,
    isEnterprisePlan,
    getPlansIcon,
  } = useGetPlansData();

  const handlePlanSelect = (plan: Plan) => {
    if (!plan?.plan_code) return;
    setSelectedPlan(plan);
    setSelectedPlanCode(plan?.plan_code || '');
    setCurrentScreen('userAgreement');
  };

  const handleSuggestPlan = (ordersPerQuarter: number) => {
    const planSuggestedFor = getTierLevelByOrders(ordersPerQuarter);
    setPlans((prev) => {
      return prev.map((plan) => {
        return { ...plan, suggested: plan.plan_code === planSuggestedFor };
      });
    });
  };

  React.useEffect(() => {
    handleSuggestPlan(0);
  }, []);

  React.useEffect(() => {
    if (chosenPlanInMyAccount) setCurrentScreen('purchasePlan');
    if (chosenPlanInMyAccount && plansData.length > 0) {
      handlePlanSelectForMyAccount(chosenPlanInMyAccount);
    }
  }, [chosenPlanInMyAccount, plansData.length]);

  const handlePlanSelectForMyAccount = (plan: Plan) => {
    setSelectedPlan(plan);
    setCurrentScreen('userAgreement');
    const planCode = plansData?.find(
      (x) => x.plan_code === plan.plan_code
    )?.plan_code;
    setSelectedPlanCode(planCode || '');
  };

  useEffect(() => {
    fetchPlans();
    return () => {
      dispatch(updateChosenPlanInMyAccount(null));
    };
  }, []);

  useEffect(() => {
    if (plansData.length) {
      setPlans(plansData);
    }
  }, [plansData]);

  useEffect(() => {
    if (!subscribeAPIResponse.isLoading && subscribeAPIResponse.isSuccess) {
      if (
        subscribeAPIResponse?.originalArgs?.body?.plan?.plan_code === 'custom'
      ) {
        setToastMsg({
          toast: true,
          toastType: ToastType.SUCCESS,
          msg: subscribeAPIResponse?.data?.message || 'Email Sent Successful',
          title: 'Success',
        });
      } else {
        // setCurrentScreen('userAgreement');
        setCurrentScreen('purchasePlan');
      }
    } else if (
      !subscribeAPIResponse.isLoading &&
      subscribeAPIResponse.isError
    ) {
      console.log('subscribeAPIResponse: ', subscribeAPIResponse?.error);
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg:
          (subscribeAPIResponse?.error as any)?.data?.message ||
          'Something went wrong',
        title: 'Error',
      });
    }
  }, [subscribeAPIResponse]);

  React.useEffect(() => {
    if (sendAgreementDetailsAPIResponse.isSuccess) {
      subscribeAPI({
        body: {
          plan: {
            plan_code: selectedPlanCode || '',
          },
          workspaceId,
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  }, [sendAgreementDetailsAPIResponse]);

  const handleSignAgreement = ({
    name,
    email,
  }: {
    name: string;
    email: string;
  }) => {
    console.log('name: ', name);
    console.log('email: ', email);
    sendAgreementDetailsAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        isAgreementAccepted: true,
        name,
        email,
        ipAddress: '127.0.0.1',
      },
    });
    setCurrentScreen('purchasePlan');
  };

  return {
    currentScreen,
    setCurrentScreen,
    currency,
    selectedPlan,
    setSelectedPlan,
    plans,
    features,
    handlePlanSelect,
    subscribeAPIResponse,
    handleSuggestPlan,
    setToastMsg,
    toastMsg,
    handleSignAgreement,
    isEnterprisePlan,
    getPlansIcon,
  };
};
