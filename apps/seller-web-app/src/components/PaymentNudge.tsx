import React, { useEffect } from 'react';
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
  finService,
  updateIsPaymentModalOpen,
  getWorkspace,
  updateIsWabaSetupDrawerOpen,
  updateOverlay,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

export const PaymentNudge: React.FC = () => {
  const navigate = useNavigate();

  const workspacesData = useAppSelector(getWorkspaces);

  const workspaceId = useAppSelector(getWorkspaceId);

  const workspaceData = useAppSelector(getWorkspace);

  useEffect(() => {
    if (workspacesData) {
      console.log(
        'setting the account balance',
        Number(workspacesData?.find((x) => x.id === workspaceId)?.balance)
      );
      dispatch(
        updateAccountBalance(
          Number(workspacesData?.find((x) => x.id === workspaceId)?.balance) ||
            undefined
        )
      );
    }
  }, [workspaceId, workspacesData]);

  const isActivePlan = workspaceData?.isActivePlan;
  const isActiveWaba =
    workspaceData?.whatsappConfigs?.length > 0 &&
    workspaceData?.whatsappConfigs?.filter((x) => x.provider === 'redington')
      ?.length > 0;

  console.log(
    'isActiveWaba',
    workspaceData?.whatsappConfigs?.filter((x) => x.provider === 'redington'),
    !isActiveWaba
  );

  return !isActivePlan ? (
    <div className="payment-nudge">
      <div className="payment-nudge-container">
        <Z_SVGS.WarningBlack
          width={20}
          height={20}
          style={{ marginBottom: '2px' }}
        />
        <span className="payment-nudge-container-text primary-font-regular">
          Select a plan to setup your WhatsApp Business Account (WABA) on ZöTok!
        </span>
        <Button
          className="payment-nudge-container-topup-btn primary-font-regular"
          variant="text"
          autoCapitalize="none"
          sx={{
            textTransform: 'none !important',
            color: '#32A7E8',
            fontSize: '14px',
          }}
          onClick={() => {
            dispatch(updateOverlay(false));
            dispatch(updateIsPaymentModalOpen(true));
            // navigate(ALL_ROUTES.FIRM_DETAILS.path);
            // finService.trackEvent(TrackEventType.TOPUP_VIEW);
          }}
        >
          Select your Plan
        </Button>{' '}
      </div>
    </div>
  ) : !isActiveWaba ? (
    <div className="waba-nudge">
      <div className="waba-nudge-container">
        <Z_SVGS.WarningBlack width={20} height={20} />
        <span className="waba-nudge-container-text primary-font-semibold">
          Your WhatsApp Business Account is not set up yet! Please set up
          now.{' '}
        </span>
        <Button
          className="waba-nudge-container-topup-btn primary-font-regular"
          variant="text"
          autoCapitalize="none"
          sx={{
            textTransform: 'none !important',
          }}
          onClick={() => {
            dispatch(updateIsWabaSetupDrawerOpen(true));
            // navigate(ALL_ROUTES.FIRM_DETAILS.path);
            // finService.trackEvent(TrackEventType.TOPUP_VIEW);
          }}
        >
          Set up now
        </Button>{' '}
      </div>
    </div>
  ) : null;
};
