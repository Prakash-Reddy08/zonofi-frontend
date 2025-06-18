import React from 'react';
import '../chat-action-view-campaign-drawer.scss';
import { DualButton, GetString } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

interface CampaignLatestInfoToastProps {
  message: string;
  onClickAction: () => void;
}

export const CampaignLatestInfoToast: React.FC<
  CampaignLatestInfoToastProps
> = ({ message, onClickAction }) => {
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
    </div>
  );
};
