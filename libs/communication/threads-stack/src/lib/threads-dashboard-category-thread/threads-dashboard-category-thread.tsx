import React from 'react';
import './threads-dashboard-category-thread.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { ThreadsDashboardChannelItem } from '../thread-dashboard-channel-item/thread-dashboard-channel-item';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
interface ThreadsDashboardCategoryThreadProps {
  channelName: string;
  categoryType: 'Order' | 'Campaign' | 'All';
}
export const ThreadsDashboardCategoryThread: React.FC<
  ThreadsDashboardCategoryThreadProps
> = ({ channelName }) => {
  return (
    <div className="threads-dashboard-category-thread">
      <div className="threads-dashboard-category-thread-top">
        <div className="threads-dashboard-category-thread-top-channel-details">
          <ZoAvatar title={channelName} variant={AvatarSizeVariants.SMALL} />
          <div className="threads-dashboard-category-thread-top-channel-details-name primary-font-semibold">
            {channelName}
          </div>
        </div>
        <ThreadsDashboardChannelItem
          img={COMMS_SVGS.OrderIcon}
          leftText="89378374838"
          rightText="12 Jan, 10:28 Am  •  ₹24,433  •  Qty:239"
          onClick={() => {}}
        />
      </div>
      <div className="threads-dashboard-category-thread-bottom"></div>
    </div>
  );
};
