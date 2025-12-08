import React from 'react';
import { SelectedTabEnum } from '@zonofi/shared';
import { ThreadOrders } from '../thread-orders/thread-orders';
import { ThreadInvoices } from '../thread-invoices/thread-invoices';
import { ThreadMediaLinkDoc } from '../thread-media-link-doc/thread-media-link-doc';
import { ThreadPayments } from '../thread-payments/thread-payments';
import { ThreadActivities } from '../thread-activities/thread-activities';

interface TabContentProps {
  selectedTab: SelectedTabEnum;
  setSelectedTab: React.Dispatch<React.SetStateAction<SelectedTabEnum>>;
  onBack?: () => void;
}

export const TabContent: React.FC<TabContentProps> = ({
  selectedTab,
  setSelectedTab,
  onBack,
}) => {
  const goBack = () => {
    if (onBack) {
      setSelectedTab(SelectedTabEnum.DETAILS);
      onBack();
    } else setSelectedTab(SelectedTabEnum.DETAILS);
  };

  switch (selectedTab) {
    case SelectedTabEnum.MEDIA_LINKS_DOCS:
      return <ThreadMediaLinkDoc goBack={goBack} />;
    case SelectedTabEnum.ORDERS:
      return <ThreadOrders goBack={goBack} />;
    case SelectedTabEnum.INVOICES:
      return <ThreadInvoices goBack={goBack} />;
    case SelectedTabEnum.PAYMENTS:
      return <ThreadPayments goBack={goBack} />;
    case SelectedTabEnum.ACTIVITIES:
      return <ThreadActivities />;
    default:
      return null;
  }
};
