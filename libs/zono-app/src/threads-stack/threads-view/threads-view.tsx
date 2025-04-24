import {
  MobileSiftScreen,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { InviteUserType } from '../../types';
import { BuyerThreadsList } from './buyer-threads-list';
import { SellerThreadsView } from './seller-threads-view';

interface ThreadsViewProps {
  selectedTab: number;
  setSelectedTab: (val: number) => void;
  filterScreen?: MobileSiftScreen;
  onActiveCheckIn: () => void;
}

export const ThreadsView: React.FC<ThreadsViewProps> = React.memo((props) => {
  const loggedInUser = useGetLoggedInUserType();

  const isDistributor = loggedInUser === InviteUserType.DISTRIBUTOR;

  if (isDistributor) {
    return <BuyerThreadsList />;
  }

  return <SellerThreadsView {...props} />;
});
