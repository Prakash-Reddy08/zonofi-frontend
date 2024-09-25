import React, { useEffect } from 'react';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';
import { ThreadDetailSection } from '../thread-detail-section';
import {
  dispatch,
  getCurrentChannel,
  upsertChannel,
  useAppSelector,
  useInActiveCustomerMutation,
} from '@zonofi/seller-rtk-store';

export const CustomerLockCompoenent: React.FC = () => {
  const channel = useAppSelector(getCurrentChannel);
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
      workspaceId: customerId,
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
