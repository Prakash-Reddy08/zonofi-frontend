import React, { useMemo } from 'react';
import './threads-dashboard-category-thread.scss';
import { ThreadsDashboardChannelItem } from '../thread-dashboard-channel-item/thread-dashboard-channel-item';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { FilterCustomerData } from '../threads-dashboard-views/model';
import { SHARED_SVGS } from '@zonofi/shared';
interface ThreadsDashboardCategoryThreadProps {
  data: FilterCustomerData;
  categoryType: 'Order' | 'Campaign' | 'All';
}
export const ThreadsDashboardCategoryThread: React.FC<
  ThreadsDashboardCategoryThreadProps
> = ({ data }) => {
  const iconToShow = () => {
    switch (data.lifeCycleState) {
      case 'ordered':
        return SHARED_SVGS.OrderIconBlack;
      case 'sent':
        return SHARED_SVGS.SentIcon;
      case 'accepted':
        return SHARED_SVGS.AcceptedOrder;
      case 'billed':
        return SHARED_SVGS.BilledOrder;
      case 'dispatched':
        return SHARED_SVGS.DispatchedOrder;
      case 'draft':
        return SHARED_SVGS.OrderIconBlack;
      case 'engaged':
        return SHARED_SVGS.EngagedIcon;
      case 'impression':
        return SHARED_SVGS.Impression;
      case 'seen':
        return SHARED_SVGS.SeenIcon;
      case 'submitted':
        return SHARED_SVGS.SubmittedOrder;
      default:
        return SHARED_SVGS.OrderIconBlack;
    }
  };

  return (
    <div className="threads-dashboard-category-thread">
      <div className="threads-dashboard-category-thread-top">
        <div className="threads-dashboard-category-thread-top-channel-details">
          <ZoAvatar
            title={data.customerName}
            variant={AvatarSizeVariants.SMALL}
          />
          <div className="threads-dashboard-category-thread-top-channel-details-name primary-font-semibold">
            {data.customerName}
          </div>
        </div>
        <ThreadsDashboardChannelItem
          img={iconToShow()}
          leftText={data.text}
          rightText="12 Jan, 10:28 Am  •  ₹24,433  •  Qty:239"
          onClick={() => {}}
        />
      </div>
      <div className="threads-dashboard-category-thread-bottom"></div>
    </div>
  );
};
