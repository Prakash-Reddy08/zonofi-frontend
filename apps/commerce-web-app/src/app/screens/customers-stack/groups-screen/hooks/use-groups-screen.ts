import {
  CustomerGroupType,
  getNavigateFunctions,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';

export const useGroups = () => {
  const [selectedTab, setSelectedTab] = useState(1);
  const tabs = [
    { tabName: 'Customers', tabIcon: SHARED_SVGS.CustomersTabIconComponent },
    { tabName: 'Groups', tabIcon: SHARED_SVGS.GroupTabIcon },
    { tabName: 'Dynamic Segments', tabIcon: SHARED_SVGS.dynamicSegment },
  ];
  const navigateFunctions = useAppSelector(getNavigateFunctions);
  const [selectedGroupId, setSelectedGroupId] = useState<string>('')
  const [selectedCustomerGroupType, setSelectedCustomerGroupType] = useState<CustomerGroupType>('ROUTE')

  const [createGroupDrawerState, setCreateGroupDrawerState] = useState<{
    open: boolean;
    type: CustomerGroupType;
  }>({
    open: false,
    type: 'ROUTE',
  });

  const goToCustomers = () => {
    navigateFunctions.navigateToCustomers();
  };
  const goToSegments = () => {
    return navigateFunctions.navigateToSegments();
  };

  useEffect(() => {
    if (selectedTab === 0) {
      goToCustomers();
    } else if (selectedTab === 2) {
      goToSegments();
    }
  }, [selectedTab]);

  return {
    tabs,
    selectedTab,
    setSelectedTab,
    createGroupDrawerState,
    setCreateGroupDrawerState,
    selectedGroupId, 
    setSelectedGroupId,
    selectedCustomerGroupType, 
    setSelectedCustomerGroupType
  };
};
