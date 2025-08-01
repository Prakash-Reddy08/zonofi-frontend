import React, { useEffect } from 'react';
import './payment-modal.scss';
import { PurchasePlan } from './purchase-plan';
import { PricingScreen } from './pricing-screen';

import { PaymentSuccess } from './payment-success';
import { PaymentFailed } from './payment-failed';
import { usePaymentModal } from './hooks/use-payment-modal';
import { SHARED_SVGS, Toast, ToastType } from '@zonofi/shared';

interface PaymentModalProps {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onSetupWaba: () => void;
  isPaymentScreen?: boolean;
}
export const PaymentModal: React.FC<PaymentModalProps> = ({
  setIsOpen,
  onSetupWaba,
  isPaymentScreen,
}) => {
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

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [setIsOpen]);

  return (
    <>
      <div className={`${isPaymentScreen ? '' : 'payment-modal-overlay'}`}>
        <div style={{ display: 'flex', flex: 1 }} className="pricing-modal">
          {currentScreen === 'planSelection' ? (
            <>
              {!isPaymentScreen && (
                <div className="subscription-status primary-font-regular">
                  <img src={SHARED_SVGS.OutlineWarningIcon} width={24} alt="" />{' '}
                  You don't have a active plan to publish campaign
                </div>
              )}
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
                isPaymentScreen={isPaymentScreen}
              />
            </>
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
            <PaymentSuccess
              onSetupWaba={onSetupWaba}
              currency={currency}
              plan={selectedPlan!}
            />
          ) : currentScreen === 'paymentFailed' ? (
            <PaymentFailed
              currency={currency}
              plan={selectedPlan!}
              setCurrentScreen={
                setCurrentScreen as React.Dispatch<React.SetStateAction<string>>
              }
            />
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
