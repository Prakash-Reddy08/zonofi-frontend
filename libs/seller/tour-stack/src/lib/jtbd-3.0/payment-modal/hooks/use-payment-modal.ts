import React, { useEffect, useState } from 'react';
import { SHARED_PNGS } from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetBusinessPlanDetailsQuery,
  useSubscribeMutation,
  useUpgradePlanMutation,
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
  discount?: string;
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
  | 'purchasePlan';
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
    discount: '15% Discount on annual payment',
  },
];
export const usePaymentModal = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [currentScreen, setCurrentScreen] =
    useState<SelectedScreen>('planSelection');
  const [currency, setCurrency] = useState<AvailableCurrency>('INR');
  const [activeCustomers, setActiveCustomers] = useState(3000);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>();
  const [plansAPI, plansAPIResponse] = useLazyGetBusinessPlanDetailsQuery();
  const [subscribeAPI, subscribeAPIResponse] = useSubscribeMutation();
  const [plans, setPlans] = useState<Plan[]>(PLANS);

  const features: Feature[] = [
    {
      icon: SHARED_PNGS.CampaignImg,
      title: 'Campaigns',
    },
    {
      icon: SHARED_PNGS.BotImg,
      title: 'Gen AI Bot Replies',
    },
    {
      icon: SHARED_PNGS.InvoiceImg,
      title: 'Invoices',
    },
    {
      icon: SHARED_PNGS.PaymentImg,
      title: 'Payments',
    },
  ];

  const handlePlanSelect = (plan: Plan) => {
    setSelectedPlan(plan);
    if (plan.id === 'corporate') {
      // For corporate, just show contact us
      return;
    }
    setCurrentScreen('purchasePlan');
  };

  const formatPrice = (priceINR: number, priceUSD: number) => {
    const price = currency === 'INR' ? priceINR : priceUSD;
    const symbol = currency === 'INR' ? '₹' : '$';
    return `${symbol}${price.toLocaleString()}`;
  };

  const handleSuggestPlan = (ordersPerQuarter: number) => {
    let planSuggestedFor = '';
    if (ordersPerQuarter < 2_000) {
      planSuggestedFor = 'entrepreneur';
    } else if (ordersPerQuarter >= 2_000 && ordersPerQuarter < 6_000) {
      planSuggestedFor = 'small-business';
    } else if (ordersPerQuarter >= 6_000 && ordersPerQuarter < 10_000) {
      planSuggestedFor = 'mid-size';
    } else {
      planSuggestedFor = 'corporate';
    }
    setPlans((prev) => {
      return prev.map((plan) => {
        return { ...plan, suggested: plan.id === planSuggestedFor };
      });
    });
  };
  useEffect(() => {
    plansAPI();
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
                (x) => x?.name.trim() === 'Basic'
              );
              plan.planCode = currPlan?.plan_code;
              plan.priceINR = currPlan?.price_brackets?.[0]?.price || 0;
              break;
            }
            case 'mid-size': {
              const currPlan = plansAPIResponse?.data?.plans?.find(
                (x) => x?.name.trim() === 'Pro'
              );
              plan.planCode = currPlan?.plan_code;
              plan.priceINR = currPlan?.price_brackets?.[0]?.price || 0;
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
    if (!selectedPlan?.planCode) return;
    subscribeAPI({
      body: {
        plan: {
          plan_code: selectedPlan?.planCode,
        },
        workspaceId,
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, [selectedPlan]);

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
  };
};
