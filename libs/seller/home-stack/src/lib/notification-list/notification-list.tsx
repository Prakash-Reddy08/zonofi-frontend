import { getEvents, getWorkspaceId, useLazyGetEventsQuery } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import _ from 'lodash';
import moment from 'moment';
import React, { useState } from 'react';
import { FlatList } from 'react-native';
import NotificationItem from '../notification-item/notification-item';

/* eslint-disable-next-line */
export interface NotificationListProps {}

export const NotificationList: React.FC<NotificationListProps> = () => {
  const MOCK_DATA = [
    {
      id: '1',
      dateTime: moment().toString(),
      type: 'payment',
      read: false,
      info: {
        recievedFrom: 'Laxmi Balaji Traders',
        paymentId: '#425-42652',
        collectedBy: 'Mahesh',
        amount: 7321,
      },
    },
    {
      id: '2',
      dateTime: moment().toString(),
      type: 'order',
      read: false,
      info: {
        orderId: '#425-42652',
        collectedBy: 'Mahesh',
        amount: 2345,
      },
    },
    {
      id: '3',
      dateTime: moment().toString(),
      type: 'settlement',
      read: true,
      info: {
        amount: 7321,
        status: 'Settlement initiated',
        remark: 'Lorem ipsum dolor sit amet',
      },
    },
    {
      id: '4',
      type: 'ledger',
      dateTime: moment().toString(),
      read: true,
      info: { by: 'J&J' },
    },
  ];
  const [fetch, response] = useLazyGetEventsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [pageNo, setPageNo] = useState(1);
  const [stopFetching, setStopFetching] = useState(false);
  const events = useAppSelector(getEvents);

  const onFetchNewData = () => {
    if (!stopFetching) {
      setPageNo(pageNo + 1);
    }
  };

  React.useEffect(() => {
    const eventValues = _.flatten(Object.values(events));
  }, [events])
  

  React.useEffect(() => {
    fetch({
      workspaceId: workspaceId,
      params: {
        startDate: moment().format('MM-DD-YYYY'),
        pageNo: 1,
      },
    });
  }, [pageNo]);

  return (
    <FlatList
      data={MOCK_DATA}
      keyExtractor={(item) => item.id}
      onEndReached={onFetchNewData}
      renderItem={({ item }) => (
        <NotificationItem
          dateTime={item.dateTime}
          type={item.type}
          info={item.info}
          read={item.read}
        />
      )}
    />
  );
};

export default NotificationList;
