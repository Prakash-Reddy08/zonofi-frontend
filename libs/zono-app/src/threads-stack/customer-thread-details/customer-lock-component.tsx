import React, { useEffect } from 'react';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';
import { ThreadDetailSection } from '../thread-detail-section';
import {
  dispatch,
  getCurrentChannel,
  store,
  upsertChannel,
  useInActiveCustomerMutation,
} from '@zonofi/seller-rtk-store';

export const CustomerLockComponent: React.FC = () => {
  const channel = getCurrentChannel(store.getState());
  const [fetchCustomerStatus, fetchCustomerStatusRes] =
    useInActiveCustomerMutation();

  const { id: channelId, isLockedCustomer, customerId } = channel || {};

  useEffect(() => {
    if (fetchCustomerStatusRes.isSuccess) {
      dispatch(
        upsertChannel({
          [channelId]: { ...channel, isLockedCustomer: !isLockedCustomer },
        })
      );
    }
  }, [fetchCustomerStatusRes]);

  const fetchCustomerStatusApi = () => {
    fetchCustomerStatus({
      workspaceId: String(customerId),
      isActive: !isLockedCustomer,
    }).unwrap();
  };

  const LockCustomerAction = [
    {
      leftIcon: <SVGS.CustomerLock />,
      descText: Strings.LOCK_USER,
      onPress: () => {
        fetchCustomerStatusApi();
      },
      showRightIcon: false,
      showRightSwiper: true,
      isEnabled: isLockedCustomer,
      onSwitchChange: () => {
        fetchCustomerStatusApi();
      },
    },
  ];

  return <ThreadDetailSection items={LockCustomerAction} />;
};
