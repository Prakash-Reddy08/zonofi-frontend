import { VisitResponse } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { VisitActivity } from '../../types';

// sort activities from old date to new date
export const getSortedActivities = (item: VisitResponse) => {
  const orderActivities =
    item?.activities?.orders?.map((item) => ({
      ...item,
      type: VisitActivity.ORDER,
      date: item.orderPlacedAt,
    })) || [];

  const paymentActivities =
    item?.activities?.payments?.map((item) => ({
      ...item,
      type: VisitActivity.PAYMENT,
      date: new Date().toISOString(),
    })) || [];

  const modifiedActivities = [
    {
      type: VisitActivity.CHECK_IN,
      date: item?.visitedDateTime,
      visitedDateTime: item?.visitedDateTime,
      locationStatus: item?.locationStatus,
      location: {
        lat: item?.lat,
        lng: item?.lng,
      },
    },
    ...orderActivities,
    // ...paymentActivities,
  ];

  return modifiedActivities.sort((a, b) => moment(a.date).diff(moment(b.date)));
};
