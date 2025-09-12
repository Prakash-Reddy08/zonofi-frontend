import React from 'react';
import { Button } from '@mui/material';
import { SVGS, onClickBackToWhatsapp } from '@zonofi/seller-hub';
import './survey-form-screen.scss';
import { getCustomerInvite, useAppSelector } from '@zonofi/zono-money-store';

export const SurveySuccessful: React.FC = () => {
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, waConfig } = inviteDetails;

  return (
    <div className="survey-successful">
      <div className="icon">
        <img className="svg-icon" height={120} src={SVGS.OrderSuccess} alt="" />
      </div>
      <div className="content">
        <h4 className="font-primary-semibold">
          Response submitted successfully!
        </h4>
      </div>
      <div className="btn_section">
        <Button
          disableRipple
          disableFocusRipple
          disableElevation
          sx={{ all: 'unset' }}
          className="backto_whatsapp"
          onClick={() =>
            onClickBackToWhatsapp({
              whatsappPhoneNo: waConfig?.whatsappPhoneNo,
              workspaceId: seller?.workspaceId,
            })
          }
        >
          Back to WhatsApp
        </Button>
      </div>
    </div>
  );
};
