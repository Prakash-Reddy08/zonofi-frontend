import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import React from 'react';
import './threads-dashboard-channel-item.scss';
interface ThreadsDashboardChannelItemProps {
  img: string;
  leftText: string;
  rightText?: string;
  onClick?: () => void;
}
export const ThreadsDashboardChannelItem: React.FC<
  ThreadsDashboardChannelItemProps
> = ({ img, leftText, onClick, rightText }) => {
  return (
    <div className="threads-dashboard-channel-item">
      <img src={img} alt="" width={'20px'} height={'20px'} />
      <div className="threads-dashboard-channel-item-text primary-font-regular">
        <div>{leftText}</div>
        <div>{rightText}</div>
      </div>
      <img
        src={COMMS_SVGS.RedirectBlack}
        alt=""
        onClick={onClick}
        width={'20px'}
        height={'20px'}
        className="thread-dashboard-channel-item-redirect-icon"
      />
    </div>
  );
};
