import React from 'react';
import '../campaign-detail.scss';
import { DualButton, GetString } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

interface CampaignLatestInfoToastProps {
  message: string;
  onClickAction: () => void;
  showButton?: boolean;
}

export const CampaignLatestInfoToast: React.FC<
  CampaignLatestInfoToastProps
> = ({ message, onClickAction, showButton = true }) => {
  return (
    <div className="campaign-latest-info-toast">
      <img
        src={SHARED_SVGS.InfoNew}
        alt=""
        className="campaign-latest-info-icon"
      />
      <GetString
        text={message}
        fontStyle="semibold"
        fontSize="14px"
        fontColor="#fff"
        style={{ marginRight: 4 }}
      />
      {showButton && (
        <DualButton
          primary={{
            text: 'Publish',
            onClick: onClickAction,
            disabled: false,
            backgroundColor: '#fff',
            width: '71px',
            fontColor: '#1D1D22',
            height: '24px',
            styles: {
              marginLeft: 8,
            },
          }}
        />
      )}
    </div>
  );
};
