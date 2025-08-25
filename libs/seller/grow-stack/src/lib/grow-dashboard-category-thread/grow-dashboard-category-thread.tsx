import React from 'react';
import './grow-dashboard-category-thread.scss';
import { GrowDashboardChannelItem } from '../grow-dashboard-channel-item/grow-dashboard-channel-item';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import { FilterCustomerData } from '../grow-dashboard-views/model';
import { SHARED_SVGS } from '@zonofi/shared';
interface GrowDashboardCategoryThreadProps {
  data: FilterCustomerData;
  categoryType: 'Order' | 'Campaign' | 'All';
}
export const GrowDashboardCategoryThread: React.FC<
  GrowDashboardCategoryThreadProps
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
    <div className="grow-dashboard-category-thread">
      <div className="grow-dashboard-category-thread-top">
        <div className="grow-dashboard-category-thread-top-channel-details">
          <ZoAvatar
            title={data.customerName}
            variant={AvatarSizeVariants.SMALL}
          />
          <div className="grow-dashboard-category-thread-top-channel-details-name primary-font-semibold">
            {data.customerName}
          </div>
        </div>
        <GrowDashboardChannelItem
          img={iconToShow()}
          leftText={data.text}
          rightText="12 Jan, 10:28 Am  •  ₹24,433  •  Qty:239"
          onClick={() => {}}
        />
      </div>
      <div className="grow-dashboard-category-thread-bottom"></div>
    </div>
  );
};
