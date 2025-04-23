import React from 'react';
import '../create-campaign.scss';
import { DualButton, GetString } from '@zonofi/zo-components';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';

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
      <div className="campaign-warning-msg-icon">
        <CustomSvg
          svg={SHARED_SVGS.WarningIconComponent}
          colors={{
            fill: '#fff',
          }}
          height={16}
          width={16}
        />
      </div>

      <GetString
        text={message}
        fontStyle="regular"
        fontSize="12px"
        fontColor="#fff"
        style={{ marginRight: 8 }}
      />
      <div className="campaign-warning-close-icon">
        {showButton && (
          <GetString
            text={'⛌'}
            fontStyle="regular"
            fontSize="14px"
            fontColor="#fff"
            style={{ marginLeft: 8, cursor: 'pointer' }}
            onClick={onClickAction}
          />
        )}
      </div>
    </div>
  );
};
