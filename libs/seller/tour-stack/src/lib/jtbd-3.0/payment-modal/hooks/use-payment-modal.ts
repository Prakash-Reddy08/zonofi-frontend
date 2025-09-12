import React, { useEffect, useState } from 'react';
import { SHARED_PNGS, SHARED_SVGS, TostMsg } from '@zonofi/shared';
import {
  ToastType,
  getChosenPlanInMyAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetBusinessPlanDetailsQuery,
  useSubscribeMutation,
  dispatch,
  updateChosenPlanInMyAccount,
  useLazySendAgreementDetailsQuery,
} from '@zonofi/seller-rtk-store';
export interface Plan {
  id: string;
  name: string;
  description: string;
  customers: string;
  priceINR: number;
  priceUSD: number;
  icon: string;
  suggested?: boolean;
  planCode?: string;
}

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
export type AvailableCurrency = 'INR' | 'USD';
const PLANS: Plan[] = [
  {
    id: 'entrepreneur',
    name: 'Entrepreneur',
    description: '0 - 500 Active Customers',
    customers: '0-500',
    priceINR: 5000,
    priceUSD: 60,
    icon: SHARED_PNGS.BusinessmanSolvingCustomrDoubts,
  },
  {
    id: 'small-business',
    name: 'Small Business',
    description: '<2000 Active customers',
    customers: '<2000',
    priceINR: 15000,
    priceUSD: 180,
    icon: SHARED_PNGS.StreetCoffeeStall,
    suggested: true,
  },
  {
    id: 'mid-size',
    name: 'Mid Size Business',
    description: '<4000 Active customers',
    customers: '<4000',
    priceINR: 25000,
    priceUSD: 300,
    icon: SHARED_PNGS.Shop,
  },
  {
    id: 'corporate',
    name: 'Corporate',
    description: 'Large active customers base',
    customers: 'Large base',
    priceINR: 0,
    priceUSD: 0,
    icon: SHARED_PNGS.WareHouse,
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
  const [currency, setCurrency] = useState<AvailableCurrency>('INR');
  const [activeCustomers, setActiveCustomers] = useState(3000);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [plansAPI, plansAPIResponse] = useLazyGetBusinessPlanDetailsQuery();
  const [selectedPlanCode, setSelectedPlanCode] = useState<string>('');
  const [sendAgreementDetailsAPI, sendAgreementDetailsAPIResponse] =
    useLazySendAgreementDetailsQuery();
  const [subscribeAPI, subscribeAPIResponse] = useSubscribeMutation();
  const [plans, setPlans] = useState<Plan[]>(PLANS);
  const chosenPlanInMyAccount = useAppSelector(getChosenPlanInMyAccount);

  const features: Feature[] = [
    // {
    //   icon: SHARED_PNGS.CampaignImg,
    //   title: 'Campaigns',
    // },
    // {
    //   icon: SHARED_PNGS.BotImg,
    //   title: 'Gen AI Bot Replies',
    // },
    // {
    //   icon: SHARED_PNGS.InvoiceImg,
    //   title: 'Invoices',
    // },
    // {
    //   icon: SHARED_PNGS.PaymentImg,
    //   title: 'Payments',
    // },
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

  const handlePlanSelect = (plan: Plan) => {
    if (!plan?.planCode && !plan?.id) return;
    setSelectedPlan(plan);
    setSelectedPlanCode(plan?.planCode || '');
    setCurrentScreen('userAgreement');
    // console.log(plan, 'plan ===================>');
    // subscribeAPI({
    //   body: {
    //     plan: {
    //       plan_code: plan?.planCode || plan?.id || '',
    //     },
    //     workspaceId,
    //   },
    //   params: {
    //     sellerWorkspaceId: workspaceId,
    //   },
    // });
  };

  const formatPrice = (priceINR: number, priceUSD: number) => {
    const price = currency === 'INR' ? priceINR : priceUSD;
    const symbol = currency === 'INR' ? '₹' : '$';
    return `${symbol}${price.toLocaleString()}`;
  };

  const handleSuggestPlan = (ordersPerQuarter: number) => {
    let planSuggestedFor = 'entrepreneur';
    if (ordersPerQuarter < 500) {
      planSuggestedFor = 'entrepreneur';
    } else if (ordersPerQuarter >= 500 && ordersPerQuarter < 2_000) {
      planSuggestedFor = 'small-business';
    } else if (ordersPerQuarter >= 2_000 && ordersPerQuarter < 4_000) {
      planSuggestedFor = 'mid-size';
    } else if (ordersPerQuarter >= 4_000) {
      planSuggestedFor = 'corporate';
    }
    setPlans((prev) => {
      return prev.map((plan) => {
        return { ...plan, suggested: plan.id === planSuggestedFor };
      });
    });
  };

  React.useEffect(() => {
    // if (plans.length > 0) {
    handleSuggestPlan(0);
    // }
  }, []);

  React.useEffect(() => {
    if (chosenPlanInMyAccount) setCurrentScreen('purchasePlan');
    if (chosenPlanInMyAccount && plansAPIResponse?.isSuccess) {
      console.log('chosenPlanInMyAccount: ', chosenPlanInMyAccount);
      handlePlanSelectForMyAccount(chosenPlanInMyAccount);
    }
  }, [chosenPlanInMyAccount, plansAPIResponse]);

  const handlePlanSelectForMyAccount = (plan: Plan) => {
    setSelectedPlan(plan);
    setCurrentScreen('userAgreement');
    const planCode = plansAPIResponse?.data?.plans?.find(
      (x) => x?.name.trim() === plan?.name
    )?.plan_code;
    setSelectedPlanCode(planCode || '');
  };

  useEffect(() => {
    plansAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
    return () => {
      dispatch(updateChosenPlanInMyAccount(null));
    };
  }, []);

  useEffect(() => {
    if (!plansAPIResponse.isFetching && plansAPIResponse.isSuccess) {
      setPlans((prev) => {
        return prev.map((plan) => {
          switch (plan.id) {
            case 'entrepreneur': {
              const currPlan = plansAPIResponse?.data?.plans?.find(
                (x) => x?.name.trim() === 'Entrepreneur'
              );
              plan.planCode = currPlan?.plan_code;
              plan.priceINR = currPlan?.price_brackets?.[0]?.price || 0;
              break;
            }
            case 'small-business': {
              const currPlan = plansAPIResponse?.data?.plans?.find(
                (x) => x?.name.trim() === 'Small Business'
              );
              plan.planCode = currPlan?.plan_code;
              plan.priceINR = currPlan?.price_brackets?.[0]?.price || 0;
              break;
            }
            case 'mid-size': {
              const currPlan = plansAPIResponse?.data?.plans?.find(
                (x) => x?.name.trim() === 'Mid Size Business'
              );
              plan.planCode = currPlan?.plan_code;
              plan.priceINR = currPlan?.price_brackets?.[0]?.price || 0;
              break;
            }
            case 'corporate': {
              plan.planCode = 'custom';
              break;
            }
            default:
              break;
          }
          return plan;
        });
      });
    }
  }, [plansAPIResponse]);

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

  // React.useEffect(() => {
  //   if (plans.length > 0) {
  //     handleSuggestPlan(0);
  //   }
  // }, [activeCustomers, plans]);

  return {
    currentScreen,
    setCurrentScreen,
    currency,
    setCurrency,
    activeCustomers,
    setActiveCustomers,
    selectedPlan,
    setSelectedPlan,
    plans,
    features,
    handlePlanSelect,
    formatPrice,
    subscribeAPIResponse,
    handleSuggestPlan,
    setToastMsg,
    toastMsg,
    handleSignAgreement,
  };
};
