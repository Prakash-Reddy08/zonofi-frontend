import React from 'react';
import './grow-dashboard-channel-item.scss';
interface GrowDashboardChannelItemProps {
  img: string;
  leftText: string;
  rightText?: string;
  onClick?: () => void;
}
export const GrowDashboardChannelItem: React.FC<
  GrowDashboardChannelItemProps
> = ({ img, leftText, onClick, rightText }) => {
  return (
    <div className="grow-dashboard-channel-item">
      <img src={img} alt="" width={'20px'} height={'20px'} />
      <div className="grow-dashboard-channel-item-text primary-font-regular">
        <div>{leftText}</div>
        <div>{rightText}</div>
      </div>
      <img
        // src={COMMS_SVGS.RedirectBlack}
        alt=""
        onClick={onClick}
        width={'20px'}
        height={'20px'}
        className="thread-dashboard-channel-item-redirect-icon"
      />
    </div>
  );
};
