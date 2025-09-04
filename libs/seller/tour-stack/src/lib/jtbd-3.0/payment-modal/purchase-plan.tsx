import React, { useEffect, useRef } from 'react';
import { Plan, SelectedScreen } from './hooks/use-payment-modal';
import './purchase-plan.scss';
import { LoadingSpinner, SHARED_SVGS } from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetPaymentStatusQuery,
  useLazyGetWorkspaceQuery,
} from '@zonofi/seller-rtk-store';
type PaymentScreenProps = {
  setCurrentScreen: React.Dispatch<React.SetStateAction<SelectedScreen>>;
  setIsOpen: (open: boolean) => void;
  selectedPlan?: Plan | null;
  formatPrice: (inr: number, usd: number) => string;
  paymentPageUrl: string;
  isLoading: boolean;
  hostedPageId: string;
};

export const PurchasePlan: React.FC<PaymentScreenProps> = ({
  setCurrentScreen,
  setIsOpen,
  selectedPlan,
  formatPrice,
  paymentPageUrl,
  isLoading,
  hostedPageId,
}) => {
  const intervalRef = useRef<NodeJS.Timeout | number | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | number | null>(null);
  const [paymentStatusReq, paymentStatusRes] = useLazyGetPaymentStatusQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchWorkspaces] = useLazyGetWorkspaceQuery();

  useEffect(() => {
    if (hostedPageId) {
      const pollApi = async () => {
        try {
          await paymentStatusReq({
            params: {
              hostedPageId: hostedPageId!,
              sellerWorkspaceId: workspaceId!,
            },
          });
        } catch (error) {
          console.error('Polling error:', error);
        }
      };

      pollApi();
      intervalRef.current = setInterval(pollApi, 3000);

      timeoutRef.current = setTimeout(() => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        setCurrentScreen('paymentFailed');
      }, 240000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [hostedPageId, workspaceId]);

  useEffect(() => {
    if (paymentStatusRes?.data?.status === 'paid') {
      fetchWorkspaces();
      setCurrentScreen('paymentSuccessful');
    }
  }, [paymentStatusRes]);

  return (
    <div className="purchase-plan-modal-content">
      <div className="purchase-plan-modal-content-header">
        <img
          src={SHARED_SVGS.LeftArrowBlack}
          onClick={() => setCurrentScreen('planSelection')}
          alt=""
          width={20}
        />
        <div className="primary-font-bold purchase-plan-modal-content-header-heading">
          Purchase Plan
        </div>
      </div>
      <div className="purchase-plan-content">
        {isLoading ? (
          <div style={{ minHeight: '500px' }}>
            <LoadingSpinner size={'large'} color="" />
          </div>
        ) : (
          <iframe
            src={paymentPageUrl}
            width={'50%'}
            height={'700px'}
            title="payments"
            sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
            style={{
              maxWidth: '380px',
              border: 0,
              borderRadius: '8px',
              margin: 0,
            }}
          />
        )}
      </div>
    </div>
  );
};
