import {
  EntityType,
  Event,
  getEvents,
  getHomePageLastRefreshedDateTime,
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyGetEventsQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import moment from 'moment';
import React from 'react';
import { OrderStatus } from '../types';
import { ViewToken } from '@shopify/flash-list/src';

export const useEventsPagination = (entityTypes: EntityType[]) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = selectedPrincipal.workspaceId;
  const orderStatusTypes = Object.values(OrderStatus);
  const events = useAppSelector(getEvents);
  const lastRefreshedDateTime = useAppSelector(
    getHomePageLastRefreshedDateTime
  );

  const [notifications, setNotifications] = React.useState<Event[]>([]);
  const [pageNo, setPageNo] = React.useState(1);
  const [fetchEvents, response] = useLazyGetEventsQuery();

  const [stopFetching, setStopFetching] = React.useState(false);

  React.useEffect(() => {
    if (workspaceId) {
      getEventsFromServer();
    }
  }, [workspaceId, pageNo]);

  React.useEffect(() => {
    if (!_.isUndefined(events) && !_.isEmpty(events)) {
      const eventValues: Event[] = _.flatten(Object.values(events));
      console.log(orderStatusTypes, 'RED', 'EVENT 1243');
      const appliedNotifications: Event[] = applyReadNotification(
        !_.isUndefined(entityTypes)
          ? eventValues?.filter(
              (x) =>
                entityTypes.includes(x.entity) &&
                orderStatusTypes.includes(x?.addInfo?.status)
            )
          : eventValues
      );

      setNotifications(appliedNotifications);
    }
  }, [events, lastRefreshedDateTime]);

  const getEventsFromServer = async () => {
    await fetchEvents({
      workspaceId: selectedPrincipal.workspaceId,
      params: {
        startDate: moment().format('MM-DD-YYYY'),
        pageNo: pageNo,
      },
    });
  };

  React.useEffect(() => {
    if (_.isArray(response.data) && _.isEmpty(response.data)) {
      setStopFetching(true);
    }
  }, [response]);

  const applyReadNotification = (data: any) => {
    return data?.map((item) => {
      return {
        ...item,
        isRead: false,
      };
    });
  };

  const applyTReadNotification = (data: ViewToken[]) => {
    const temp = [...notifications];
    data.forEach((val1) => {
      const findIndex = notifications.findIndex(
        (val) => val.id === val1.item?.id
      );
      if (!_.isUndefined(temp[findIndex]?.isRead)) {
        temp[findIndex].isRead = true;
      }
    });
    setNotifications([...temp]);
  };

  const markAllAsRead = () => {
    const temp = notifications;
    temp.map((val) => (val.isRead = true));
    setNotifications([...temp]);
  };

  const onFetchNewData = () => {
    if (!stopFetching) {
      setPageNo(pageNo + 1);
    }
  };

  return {
    notifications,
    onFetchNewData,
    markAllAsRead,
    applyTReadNotification,
  };
};
