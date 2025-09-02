import React, { useEffect } from 'react';
import './payment-modal.scss';
import { PurchasePlan } from './purchase-plan';
import { PricingScreen } from './pricing-screen';

import { PaymentSuccess } from './payment-success';
import { PaymentFailed } from './payment-failed';
import { usePaymentModal } from './hooks/use-payment-modal';
import { SHARED_SVGS, Toast, ToastType } from '@zonofi/shared';
import UserAgreement from './user-agreement';

interface PaymentModalProps {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onSetupWaba: () => void;
  isPaymentScreen?: boolean;
  currentPlan?: string | null;
}
export const PaymentModal: React.FC<PaymentModalProps> = ({
  setIsOpen,
  onSetupWaba,
  isPaymentScreen,
  currentPlan,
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
    handleSignAgreement,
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

  let donstShowOverlay = isPaymentScreen;
  if (currentScreen === 'userAgreement') {
    donstShowOverlay = false;
  }

  return (
    <>
      <div className={donstShowOverlay ? '' : 'pricing-modal-overlay'}>
        <div
          style={{
            display: 'flex',
            flex: 1,
            width: donstShowOverlay ? '100%' : '80%',
          }}
          // className="pricing-modal"
          className={`pricing-modal 
            ${
              currentScreen === 'paymentSuccessful' ||
              currentScreen === 'paymentFailed'
                ? 'success-failed-modal'
                : ''
            } 
            ${currentScreen === 'planSelection' ? 'pricing-screen-modal' : ''} 
            ${currentScreen === 'purchasePlan' ? 'purchase-plan-modal' : ''} 
            ${
              currentScreen === 'userAgreement'
                ? 'userAgreement-terms-modal'
                : ''
            }`}
        >
          {!donstShowOverlay && (
            <img
              src={SHARED_SVGS.CloseCrossIcon}
              width={16}
              onClick={() => {
                setIsOpen(false);
                if (currentScreen === 'userAgreement') {
                  setCurrentScreen('planSelection');
                }
              }}
              alt=""
              className="close-btn"
            />
          )}
          {currentScreen === 'userAgreement' ? (
            <UserAgreement
              setCurrentScreen={setCurrentScreen}
              isPaymentScreen={donstShowOverlay}
              handleSignAgreement={handleSignAgreement}
            />
          ) : currentScreen === 'planSelection' ? (
            <>
              {/* {!isPaymentScreen && (
                <div className="subscription-status primary-font-regular">
                  <img src={SHARED_SVGS.OutlineWarningIcon} width={24} alt="" />{' '}
                  You don't have a active plan to publish campaign
                </div>
              )} */}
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
                isPaymentScreen={donstShowOverlay}
                currentPlan={currentPlan}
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
