import { Button } from '@mui/material';
import './payment-nudge.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';
import React, { useEffect, useMemo, useState } from 'react';
import {
  dispatch,
  getAccountBalance,
  getWorkspaceId,
  getWorkspaces,
  PlanAndSubscriptionDetails,
  TrackEventType,
  updateAccountBalance,
  useAppSelector,
  useLazyGetBillingAndPlanDetailsQuery,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
import {userNavigate} from 'react-router-dom'

export const PaymentNudge: React.FC = () => {
  const [lowBalance, setLowBalance] = useState<boolean>(false);

  const navigate = useNavigate();

  const accountBalance = useAppSelector(getAccountBalance);

  const [planDetailsApi, planDetailsApiRes] =
    useLazyGetBillingAndPlanDetailsQuery();
  const [trackEventApi] = useTrackEventMutation();

  const workspaceId = useAppSelector(getWorkspaceId);

  useEffect(() => {
    planDetailsApi({
      sellerWorkspaceId: workspaceId,
    }).unwrap().then((res) => dispatch(updateAccountBalance(res.data?.accountBalance?.balance)));
  }, [workspaceId, accountBalance]);

  useEffect(() => {
    if (planDetailsApiRes?.data && planDetailsApiRes?.data?.accountBalance?.balance && Number(planDetailsApiRes?.data?.accountBalance?.balance) !== accountBalance) {
      dispatch(updateAccountBalance(Number(planDetailsApiRes?.data?.accountBalance?.balance)));
    }
  }, [planDetailsApiRes])

  useEffect(() => {
    if (accountBalance < 150) {
      setLowBalance(true);
    } else {
      setLowBalance(false);
    }
  }, [accountBalance]);


  return lowBalance ? (
      <div className="payment-nudge">
        <div className="payment-nudge-container">
          <Z_SVGS.WarningBlack width={20} height={20} />
          <span className="payment-nudge-container-text primary-font-semibold">
          Your credit balance is low. Please top up your wallet to ensure uninterrupted automated conversations, campaigns, and order processing Button
          </span>
          <Button
            className="payment-nudge-container-topup-btn primary-font-regular"
            variant="contained"
            onClick={() => {
              navigate(ALL_ROUTES.FIRM_DETAILS.path); 
              trackEventApi({ eventType: TrackEventType.TOPUP_VIEW });
          }}
          >
            View Account
          </Button>{' '}
        </div>
      </div>
  ) : null;
};
