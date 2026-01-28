import React, { useCallback, useEffect, useState } from 'react';
import { ScreenWrapper } from '../layout';
import {
  CommonButton,
  FIELD_OPS_ROUTES,
  hydrateOfflineQueue,
  NetworkStatus,
  NotificationData,
  offlineQueue,
  SyncActivityCustomerCard,
  SyncActivityCustomerCardProps,
  syncOfflineQueue,
  useNetworkContext,
  useNotificationToast,
} from '@zonofi/seller-hub';
import './sync-activity.scss';
import {
  dispatch,
  ErrorVariants,
  getIsSynced,
  getSyncError,
  getSyncingStatus,
  showToast,
  syncError,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';

type SyncItem = Record<string, SyncActivityCustomerCardProps>;

export const SyncActivityScreen: React.FC = () => {
  const navigate = useNavigate();
  const [syncItems, setSyncItems] = useState<SyncItem>({});
  const { networkStatus: isOnline } = useNetworkContext();
  const syncingStatus = useAppSelector(getSyncingStatus);
  const syncingError = useAppSelector(getSyncError);
  const syncCompleted = useAppSelector(getIsSynced);
  const { onShowToast, onCloseToast } = useNotificationToast();

  const getQueueItems = async () => {
    await hydrateOfflineQueue();
    const items = offlineQueue.getSnapshot();
    let lastCustomerId: string | null = null;
    const customerCounters: Record<string, number> = {};
    const newSyncItems: SyncItem = items.reduce((acc, item) => {
      const { customerMetadata: customer, ...task } = item;
      const customerId = customer.customerId;
      if (customerId !== lastCustomerId)
        customerCounters[customerId] = (customerCounters[customerId] || 0) + 1;
      const indexedCustomerId = `${customerId}#${customerCounters[customerId]}`;
      if (!acc[indexedCustomerId])
        acc[indexedCustomerId] = { customer, tasks: [] };
      acc[indexedCustomerId].tasks.push(task);
      lastCustomerId = customerId;
      return acc;
    }, {});
    setSyncItems(newSyncItems);
  };

  useEffect(() => {
    getQueueItems();
  }, []);

  const displayNotification = useCallback((payload: NotificationData) => {
    onShowToast(payload);

    setTimeout(() => {
      onCloseToast();
      dispatch(syncError(''));
    }, 10000);
  }, []);

  // useEffect(() => {
  //   if (syncCompleted) {
  //     if (syncingError) {
  //       displayNotification({
  //         title: 'Sync Failed',
  //         body: syncingError,
  //         type: 'sync-failed',
  //       });
  //     } else {
  //       dispatch(
  //         showToast({
  //           message: 'All activities synced successfully',
  //           type: ErrorVariants.SUCCESS,
  //           canDisplay: true,
  //           responseStatus: 'Success',
  //         })
  //       );
  //       setTimeout(() => {
  //         navigate(FIELD_OPS_ROUTES.HOME);
  //       }, 100);
  //     }
  //   }
  // }, [syncingError, syncCompleted]);

  const handleSyncAll = async () => {
    try {
      await syncOfflineQueue();

      dispatch(
        showToast({
          message: 'All activities synced successfully',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      setTimeout(() => {
        navigate(FIELD_OPS_ROUTES.HOME);
      }, 100);
    } catch (e: any) {
      displayNotification({
        title: 'Sync Failed',
        body:
          syncingError ??
          e.message ??
          e.data.message ??
          'Something went wrong during sync!!!',
        type: 'sync-failed',
      });
    }
  };

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Sync Pending Activities',
        leftIcon: {
          onPress: () => navigate(FIELD_OPS_ROUTES.HOME),
        },
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
        ],
      }}
      childrenClassName="sync-activity-wrapper"
    >
      <div className="sync-offline-activity">
        {Object.values(syncItems).map((item) => (
          <SyncActivityCustomerCard key={item.customer.customerId} {...item} />
        ))}
      </div>
      {isOnline && (
        <div className="sync-btn">
          <CommonButton
            text={'Sync All Activities'}
            onPress={handleSyncAll}
            loading={syncingStatus}
            spinnerColor="white"
            spinnerSize={20}
          />
        </div>
      )}
    </ScreenWrapper>
  );
};
