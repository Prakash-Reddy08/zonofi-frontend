import moment from 'moment';
import React from 'react';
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
  return (
    <FlatList
      data={MOCK_DATA}
      keyExtractor={(item) => item.id}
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
