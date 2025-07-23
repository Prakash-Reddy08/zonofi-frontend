import React, { useState } from 'react';
import './payment-modal.scss';
import { PaymentScreen } from './payment-screen';
import { PricingScreen } from './pricing-screen';
import { SHARED_PNGS } from '@zonofi/shared';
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

export type SelectedScreen = 'planSelection' | 'payment';
export const PaymentModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [currentScreen, setCurrentScreen] =
    useState<SelectedScreen>('planSelection');
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [activeCustomers, setActiveCustomers] = useState(3000);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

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
    setCurrentScreen('payment');
  };

  const formatPrice = (priceINR: number, priceUSD: number) => {
    const price = currency === 'INR' ? priceINR : priceUSD;
    const symbol = currency === 'INR' ? '₹' : '$';
    return `${symbol}${price.toLocaleString()}`;
  };

  if (!isOpen) return null;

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
        ) : (
          <PaymentScreen
            formatPrice={formatPrice}
            selectedPlan={selectedPlan}
            setCurrentScreen={setCurrentScreen}
            setIsOpen={setIsOpen}
          />
        )}
      </div>
    </div>
  );
};
