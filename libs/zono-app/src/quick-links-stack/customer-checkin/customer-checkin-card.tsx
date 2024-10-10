import { VisitResponse } from '@zonofi/seller-rtk-store';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Divider } from '../../common';
import { colors, globalStyles } from '../../styles';
import { ActivityItem } from './activity';
import { CheckinInfo } from './checkin-info';
import { MemberInfo } from './member-info';
import { SVGS } from '../../assets';

interface CustomerCheckinCardProps {
  item: VisitResponse;
}

export const CustomerCheckinCard: React.FC<CustomerCheckinCardProps> = ({
  item,
}) => {
  return (
    <View style={styles.container}>
      <SVGS.MarketCircularGrey style={[globalStyles.mT24]} />
      <RightSection item={item} />
    </View>
  );
};

const RightSection: React.FC<CustomerCheckinCardProps> = ({ item }) => {
  return (
    <View style={styles.rightcontainer}>
      <MemberInfo
        name={item?.teamMemberDetails?.employeeName || item?.employeeName || ''}
      />
      <Divider style={styles.divider} />
      <View style={styles.section}>
        <SVGS.CheckinGrey />
        <CheckinInfo
          visitedDateTime={item?.visitedDateTime}
          locationStatus={item?.locationStatus}
        />
      </View>
      {!!item?.activities?.length && (
        <>
          <Divider style={styles.divider} />
          <View style={styles.section}>
            <SVGS.Activity />
            <View style={[globalStyles.gap4]}>
              {item?.activities?.map((activity, index) => (
                <ActivityItem activity={activity} key={index} />
              ))}
            </View>
          </View>
        </>
      )}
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
