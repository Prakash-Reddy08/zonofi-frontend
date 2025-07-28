import React from 'react';
import './payment-modal.scss';
import { PurchasePlan } from './purchase-plan';
import { PricingScreen } from './pricing-screen';

import { PaymentSuccess } from './payment-success';
import { PaymentFailed } from './payment-failed';
import { usePaymentModal } from './hooks/use-payment-modal';
import { Toast, ToastType } from '@zonofi/shared';

interface PaymentModalProps {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
export const PaymentModal: React.FC<PaymentModalProps> = ({ setIsOpen }) => {
  const {
    currentScreen,
    setCurrentScreen,
    currency,
    setCurrency,
    activeCustomers,
    setActiveCustomers,
    selectedPlan,
    plans,
    features,
    handlePlanSelect,
    formatPrice,
    subscribeAPIResponse,
    handleSuggestPlan,
    setToastMsg,
    toastMsg,
  } = usePaymentModal();
  return (
    <>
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
              handleSuggestPlan={handleSuggestPlan}
              isLoading={subscribeAPIResponse?.isLoading}
              selectedPlan={selectedPlan}
            />
          ) : currentScreen === 'purchasePlan' ? (
            <PurchasePlan
              formatPrice={formatPrice}
              paymentPageUrl={subscribeAPIResponse?.data?.url || ''}
              setCurrentScreen={setCurrentScreen}
              setIsOpen={setIsOpen}
              isLoading={subscribeAPIResponse?.isLoading}
              hostedPageId={subscribeAPIResponse?.data?.hostedpage_id || ''}
            />
          ) : currentScreen === 'paymentSuccessful' ? (
            <PaymentSuccess currency={currency} plan={selectedPlan!} />
          ) : currentScreen === 'paymentFailed' ? (
            <PaymentFailed currency={currency} plan={selectedPlan!} />
          ) : null}
        </div>
      </div>
      <Toast
        open={toastMsg?.toast}
        description={toastMsg?.msg}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg?.title}
        toastType={toastMsg?.toastType || ToastType.SUCCESS}
      />
    </>
  );
};
