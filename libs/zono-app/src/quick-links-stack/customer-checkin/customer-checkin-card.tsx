import { VisitResponse } from '@zonofi/seller-rtk-store';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SVGS } from '../../assets';
import { Divider } from '../../common';
import { colors, globalStyles } from '../../styles';
import { VisitActivity } from '../../types';
import { CheckinInfo } from './checkin-info';
import { CheckinLoaderCard } from './checkin-loader-card';
import { MemberInfo } from './member-info';
import { OrderActivityItem } from './order-activity';
import { PaymentActivityItem } from './payment-activity';
interface CustomerCheckinCardProps {
  item: VisitResponse;
  isLoading?: boolean;
}

export const CustomerCheckinCard: React.FC<CustomerCheckinCardProps> = ({
  item,
  isLoading,
}) => {
  return (
    <View style={styles.container}>
      <SVGS.MarketCircularGrey style={[globalStyles.mT24]} />
      {isLoading ? <CheckinLoaderCard /> : <RightSection item={item} />}
    </View>
  );
};

const RightSection: React.FC<CustomerCheckinCardProps> = ({ item }) => {
  const orderActivities =
    item.activities?.orders?.map((item) => ({
      ...item,
      type: VisitActivity.ORDER,
      date: item.orderPlacedAt,
    })) || [];
  const paymentActivities =
    item.activities?.payments?.map((item) => ({
      ...item,
      type: VisitActivity.PAYMENT,
      date: new Date().toISOString(),
    })) || [];

  const modifiedActivities = [
    {
      type: VisitActivity.CHECK_IN,
      data: item.visitedDateTime,
      visitedDateTime: item.visitedDateTime,
      location: {
        lat: item?.lat,
        lng: item?.lng,
      },
    },
    ...orderActivities,
    ...paymentActivities,
  ];
  const getActivityInfo = (type: VisitActivity) => {
    switch (type) {
      case VisitActivity.CHECK_IN:
        return {
          icon: <SVGS.CheckinGrey />,
          Component: CheckinInfo,
        };
      case VisitActivity.ORDER:
        return {
          icon: <SVGS.OrderActivity />,
          Component: OrderActivityItem,
        };
      case VisitActivity.PAYMENT:
        return {
          icon: <SVGS.PaymentActivity />,
          Component: PaymentActivityItem,
        };
      default:
    }
  };
  return (
    <View style={styles.rightcontainer}>
      <MemberInfo
        name={item?.teamMemberDetails?.employeeName || item?.employeeName || ''}
      />
      {modifiedActivities?.map((activity, index) => {
        const activityInfo = getActivityInfo(activity.type);
        return (
          !!activityInfo && (
            <React.Fragment key={index}>
              <Divider style={styles.divider} />
              <View style={[styles.section, { maxWidth: '85%' }]}>
                {activityInfo?.icon}
                <View style={[globalStyles.gap4]}>
                  <activityInfo.Component {...(activity as any)} />
                </View>
              </View>
            </React.Fragment>
          )
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...globalStyles.flexRow,
    ...globalStyles.pH16,
    ...globalStyles.gap8,
    ...globalStyles.mT16,
  },
  rightcontainer: {
    ...globalStyles.flex1,
    ...globalStyles.pV16,
    ...globalStyles.borderRd12,
    backgroundColor: colors['lightTheme'].white,
  },
  section: {
    ...globalStyles.mL12,
    ...globalStyles.flexRow,
    ...globalStyles.gap2,
  },
  divider: {
    ...globalStyles.divider,
    ...globalStyles.mV16,
  },
});
