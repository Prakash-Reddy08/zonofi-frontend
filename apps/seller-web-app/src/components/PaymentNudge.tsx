import { Button } from '@mui/material';
import './payment-nudge.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { TopUpModalDetails } from '@zonofi/seller-components';
import React, { useEffect, useMemo, useState } from 'react';
import {
  getWorkspaceId,
  getWorkspaces,
  PlanAndSubscriptionDetails,
  TrackEventType,
  useAppSelector,
  useLazyGetBillingAndPlanDetailsQuery,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';

export const PaymentNudge: React.FC = () => {
  const [isTopUpModalOpen, setIsTopUpModalOpen] = useState<boolean>(false);
  const [topUpAmount, setTopUpAmount] = useState<string>('0');
  const [selectedOrderAmount, setSelectedOrderAmount] = useState<string | null>(
    null
  );

  const [planDetailsApi, planDetailsApiRes] =
    useLazyGetBillingAndPlanDetailsQuery();
  const [trackEventApi] = useTrackEventMutation();

  const workspaceId = useAppSelector(getWorkspaceId);

  const workspaces = useAppSelector(getWorkspaces);

  const planDetails: PlanAndSubscriptionDetails = useMemo(() => {
    return planDetailsApiRes?.data?.planAndSubscriptionDetails;
  }, [planDetailsApiRes]);

  const lowBalance = useMemo(() => {
    return planDetails && planDetails?.planId === 'OND001'
      ? Number(planDetailsApiRes?.data?.accountBalance?.balance) < 190
      : workspaces &&
        workspaces?.find((workspace) => workspace.id === workspaceId)?.balance <
          1000
      ? true
      : false;
  }, [workspaces, workspaceId, planDetails]);

  const openTopupModal = () => {
    setIsTopUpModalOpen(true);
    trackEventApi({ eventType: TrackEventType.TOPUP_VIEW });
  };

  useEffect(() => {
    planDetailsApi({
      sellerWorkspaceId: workspaceId,
    });
  }, [workspaceId]);

  return lowBalance ? (
    <>
      <div className="payment-nudge">
        <div className="payment-nudge-container">
          <Z_SVGS.WarningBlack width={20} height={20} />
          <span className="payment-nudge-container-text primary-font-semibold">
            You’re low on credits. You won’t be able to place orders or send
            messages soon. Top up now to keep things running smoothly.
          </span>
          <Button
            className="payment-nudge-container-topup-btn primary-font-regular"
            variant="contained"
            onClick={() => openTopupModal()}
          >
            Top Up
          </Button>{' '}
        </div>
      </div>
      <TopUpModalDetails
        isOpen={isTopUpModalOpen}
        onClose={() => setIsTopUpModalOpen(false)}
        onConfirm={(amount) => {
          console.log('Top up with:', amount);
          setIsTopUpModalOpen(false);
          // handle actual top-up logic
        }}
        amount={topUpAmount}
        setAmount={setTopUpAmount}
        totalAvaialbleCredits={
          workspaces?.find((workspace) => workspace?.id === workspaceId)
            ?.balance || 0
        }
        selectedOrderAmount={selectedOrderAmount}
        setSelectedOrderAmount={setSelectedOrderAmount}
      />
    </>
  ) : null;
};
