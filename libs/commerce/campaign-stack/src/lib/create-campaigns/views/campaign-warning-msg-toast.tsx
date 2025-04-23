import React from 'react';
import '../create-campaign.scss';
import { DualButton, GetString } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

interface CampaignWarningMsgToastToastProps {
  message: string;
  onClickAction: () => void;
  showButton?: boolean;
}

export const CampaignWarningMsgToastToast: React.FC<
  CampaignWarningMsgToastToastProps
> = ({ message, onClickAction, showButton = true }) => {
  return (
    <div className="campaign-warning-msg-toast">
      <img
        src={SHARED_SVGS.WarningSymbol}
        alt=""
        className="campaign-warning-msg-icon"
      />
      <GetString
        text={message}
        fontStyle="semibold"
        fontSize="14px"
        fontColor="#fff"
        style={{ marginRight: 4 }}
      />
      <div className="campaign-warning-close-icon">
        {showButton && (
          <img
            src={SHARED_SVGS.CloseIconNew}
            style={{ height: 12, width: 12, cursor: 'pointer' }}
            onClick={onClickAction}
          />
        )}
      </div>
    </div>
  );
};
