import { Event, getEvents, getFeedsScreenLastVisitedTime, getWorkspaceId, useLazyGetEventsQuery } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import _ from 'lodash';
import moment from 'moment';
import { usePubNub } from 'pubnub-react';
import React, { useState } from 'react';
import { FlatList } from 'react-native';
import NotificationItem from '../notification-item/notification-item';

/* eslint-disable-next-line */
export interface NotificationListProps {}

export const NotificationList: React.FC<NotificationListProps> = () => {

  const [fetch, response] = useLazyGetEventsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [pageNo, setPageNo] = useState(1);
  const [stopFetching, setStopFetching] = useState(false);
  const events = useAppSelector(getEvents);
  const [data, setData] = useState<Event[]>([]);
  const lastRefreshedDateTime = useAppSelector(getFeedsScreenLastVisitedTime);


  const onFetchNewData = () => {
    if (!stopFetching) {
      setPageNo(pageNo + 1);
    }
  };

  React?.useEffect(() => {
   if(response?.isSuccess && !response?.data?.length){
    setStopFetching(true);
  }
  }, [response])

  React.useEffect(() => {
    //@ts-ignore
    setData(applyReadNotification(events));
  }, [events])

  const applyReadNotification = (data: Event[]) => {
    return data?.map((item) => ({
      ...item,
      isRead: moment(lastRefreshedDateTime).diff(item?.date) > 0,
    }));
  };
  

  React.useEffect(() => {
    fetch({
      workspaceId: workspaceId,
      params: {
        startDate: moment().format('MM-DD-YYYY'),
        pageNo: pageNo,
      },
    });
  }, [pageNo]);

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      onEndReached={onFetchNewData}
      renderItem={({ item }) => (
        <NotificationItem
          dateTime={item.date}
          type={item.entity}
          info={item.addInfo}
          read={item.isRead ?? false}
        />
      )}
    />
  );
};

export default NotificationList;
