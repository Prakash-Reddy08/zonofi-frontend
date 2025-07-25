import React, { useEffect, useState } from 'react';
import './payment-modal.scss';
import { PurchasePlan } from './purchase-plan';
import { PricingScreen } from './pricing-screen';
import { SHARED_PNGS } from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetBusinessPlanDetailsQuery,
  useUpgradePlanMutation,
} from '@zonofi/seller-rtk-store';
import { PaymentSuccess } from './payment-success';
import { PaymentFailed } from './payment-failed';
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
interface PaymentModalProps {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
export const PaymentModal: React.FC<PaymentModalProps> = ({ setIsOpen }) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [currentScreen, setCurrentScreen] =
    useState<SelectedScreen>('planSelection');
  const [currency, setCurrency] = useState<AvailableCurrency>('INR');
  const [activeCustomers, setActiveCustomers] = useState(3000);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>({
    id: 'entrepreneur',
    name: 'Entrepreneur',
    description: '0 - 500 Active Customers',
    customers: '0-500',
    priceINR: 5000,
    priceUSD: 60,
    icon: SHARED_PNGS.BusinessmanSolvingCustomrDoubts,
  });
  const [selectedPlanCode, setSelectedPlanCode] = useState<string>('');
  const [plansAPI, plansAPIResponse] = useLazyGetBusinessPlanDetailsQuery();
  const [upgradePlanAPI, upgradePlanAPIResponse] = useUpgradePlanMutation();
  const plans: Plan[] = [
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

  useEffect(() => {
    plansAPI();
  }, []);
  useEffect(() => {
    if (!plansAPIResponse.isFetching && plansAPIResponse.isSuccess) {
      setSelectedPlanCode(plansAPIResponse?.data?.plans?.[0]?.plan_code);
    }
  }, [plansAPIResponse]);

  useEffect(() => {
    if (!selectedPlanCode) return;
    upgradePlanAPI({
      sellerWorkspaceId: workspaceId,
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        plan_code: selectedPlanCode,
      },
    });
  }, [selectedPlanCode]);
  return (
    <div className="pricing-modal-overlay">
      <div className="pricing-modal">
        {currentScreen === 'planSelection' ? (
          <PricingScreen
            plans={plans}
            features={features}
            activeCustomers={activeCustomers}
            setIsOpen={setIsOpen}
            formatPrice={formatPrice}
            currency={currency}
            setCurrency={setCurrency}
            handlePlanSelect={handlePlanSelect}
            setActiveCustomers={setActiveCustomers}
          />
        ) : currentScreen === 'purchasePlan' ? (
          <PurchasePlan
            formatPrice={formatPrice}
            paymentPageUrl={upgradePlanAPIResponse?.data?.url || ''}
            setCurrentScreen={setCurrentScreen}
            setIsOpen={setIsOpen}
            isLoading={upgradePlanAPIResponse?.isLoading}
            hostedPageId={upgradePlanAPIResponse?.data?.hostedpage_id || ''}
          />
        ) : currentScreen === 'paymentSuccessful' ? (
          <PaymentSuccess currency={currency} plan={selectedPlan!} />
        ) : currentScreen === 'paymentFailed' ? (
          <PaymentFailed currency={currency} plan={selectedPlan!} />
        ) : null}
      </div>
    </div>
  );
};
