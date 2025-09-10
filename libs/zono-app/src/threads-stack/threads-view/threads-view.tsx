import {
  MobileSiftScreen,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { FilterSelectionItemOptions, InviteUserType } from '../../types';
import { SellerThreadsView } from './seller-threads-view';

interface ThreadsViewProps {
  selectedTab: number;
  setSelectedTab: (val: number) => void;
  filterScreen?: MobileSiftScreen;
  onActiveCheckIn: () => void;
  onMorePress: (val: { id: string; name: string; status: string }) => void;
  onAssignMemberPress: (val: { id: string; name: string }) => void;
  onFilterPress: () => void;
  openAppliedFilters: (filter: FilterSelectionItemOptions) => void;
}

export const ThreadsView: React.FC<ThreadsViewProps> = React.memo((props) => {
  const loggedInUser = useGetLoggedInUserType();

  const isDistributor = loggedInUser === InviteUserType.DISTRIBUTOR;

  if (isDistributor) {
    return null;
  }

  return <SellerThreadsView {...props} />;
});
