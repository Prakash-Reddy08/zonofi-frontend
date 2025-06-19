import { Button } from '@mui/material';
import './payment-nudge.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  dispatch,
  getAccountBalance,
  getWorkspaceId,
  getWorkspaces,
  TrackEventType,
  updateAccountBalance,
  useAppSelector,
  useLazyGetBillingAndPlanDetailsQuery,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export const PaymentNudge: React.FC = () => {
  const navigate = useNavigate();

  const accountBalance = useAppSelector(getAccountBalance);

  const [trackEventApi] = useTrackEventMutation();

  const workspacesData = useAppSelector(getWorkspaces);

  const workspaceId = useAppSelector(getWorkspaceId);

  useEffect(() => {
    if (
      workspacesData &&
      workspacesData?.find((x) => x.id === workspaceId)?.balance
    ) {
      dispatch(
        updateAccountBalance(
          Number(workspacesData?.find((x) => x.id === workspaceId)?.balance)
        )
      );
    }
  }, [workspaceId]);

  return accountBalance < 150 ? (
    <div className="payment-nudge">
      <div className="payment-nudge-container">
        <Z_SVGS.WarningBlack width={20} height={20} />
        <span className="payment-nudge-container-text primary-font-semibold">
          Your credit balance is low. Please top up your wallet to ensure
          uninterrupted automated conversations, campaigns, and order processing
          Button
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
