import {
  EntityType,
  Event,
  getEvents,
  getWorkspaceId,
  getfeedsScreenLastVisitedTime,
  useAppSelector,
  useLazyGetEventsQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import moment from 'moment';
import React from 'react';
import { OrderStatus } from '../types';

export const useEventsPagination = (entityTypes: EntityType[]) => {
  const userWorkSpaceId = useAppSelector(getWorkspaceId);
  const orderStatusTypes = Object.values(OrderStatus);
  const events = useAppSelector(getEvents);
  const lastVisitedDateTime = useAppSelector(getfeedsScreenLastVisitedTime);

  const [notifications, setNotifications] = React.useState<Event[]>([]);
  const [pageNo, setPageNo] = React.useState(1);
  const [fetchEvents, response] = useLazyGetEventsQuery();

  const [stopFetching, setStopFetching] = React.useState(false);

  React.useEffect(() => {
    if (userWorkSpaceId) {
      getEventsFromServer();
    }
  }, [userWorkSpaceId, pageNo]);

  React.useEffect(() => {
    if (!_.isUndefined(events) && !_.isEmpty(events)) {
      const eventValues: Event[] = _.flatten(Object.values(events));
      const appliedNotifications: Event[] = applyReadNotification(
        !_.isUndefined(entityTypes)
          ? eventValues?.filter(
              (x) =>
                entityTypes.includes(x?.entity) &&
                orderStatusTypes.includes(x?.addInfo?.status)
            )
          : eventValues
      );
      setNotifications(appliedNotifications);
    }
  }, [events, lastVisitedDateTime]);

  const getEventsFromServer = async () => {
    await fetchEvents({
      workspaceId: userWorkSpaceId,
      params: {
        startDate: moment().format('MM-DD-YYYY'),
        pageNo: pageNo,
      },
    });
  };

  React.useEffect(() => {
    if (
      (_.isArray(response.data) && _.isEmpty(response.data)) ||
      response.error
    ) {
      setStopFetching(true);
    }
  }, [response]);

  const applyReadNotification = (data: Event[]) => {
    return data?.map((item) => {
      return {
        ...item,
        isRead: moment(lastVisitedDateTime).diff(item?.date) > 0,
      };
    });
  };

  const markAllAsRead = () => {
    const temp = notifications;
    temp.map((val) => (val.isRead = true));
    setNotifications([...temp]);
  };

  const markEventAsRead = (eventId: string) => {
    const temp = notifications.map((event) => {
      if (event.id === eventId) {
        return {
          ...event,
          isRead: true,
        };
      }

      return event;
    });
    setNotifications(temp);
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
    markEventAsRead,
    loading: response.isLoading,
  };
};
