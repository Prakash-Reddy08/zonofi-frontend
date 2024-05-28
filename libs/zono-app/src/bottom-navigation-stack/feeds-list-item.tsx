import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import {
  ClaimAddInfo,
  EntityType,
  Event,
  OrderAddInfo,
} from '@zonofi/seller-rtk-store';
import { getTypedArg } from '../helpers';
import _ from 'lodash';
import moment from 'moment';
import { Strings } from '../constants';
import { FeedsItemIcon } from './feeds-item-icon';
import { FeedsItemTitle } from './feeds-item-title';
import Icon from 'react-native-easy-icon';

interface FeedsListItem {
  item: Event;
}
export const FeedsListItem: React.FC<FeedsListItem> = ({ item }) => {
  const getSubTitle = (entity: string) => {
    let sub = '';
    if (entity === EntityType.Claim) {
      let addInfo = getTypedArg<ClaimAddInfo>(item.addInfo);
      sub = addInfo.returnOrderNumber;
    } else if (entity === EntityType.Order) {
      let addInfo = getTypedArg<OrderAddInfo>(item.addInfo);
      sub = addInfo.refOrderNumber;
    }
    return sub;
  };
  return (
    <View
      style={[
        globalStyles.flexRowAlFlexStartJcStart,
        globalStyles.p8,
        globalStyles.mH10,
        globalStyles.borderRd10,
        {
          backgroundColor: colors['lightTheme'].white,
          
          // iOS shadow properties
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: 5 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          // Android shadow properties
          elevation: 5,
        },
      ]}
    >
      <View
        style={[globalStyles.p4, globalStyles.borderRd8, globalStyles.mR16]}
      >
        <FeedsItemIcon addInfo={item.addInfo} />
        {!item.isRead && (
          <Icon
            name="dot-single"
            type="entypo"
            color="red"
            size={25}
            style={styles.dot}
          />
        )}
      </View>
      <View style={[globalStyles.flex1]}>
        <Text
          style={[
            globalStyles.poppinSemiBold14,
            globalStyles.flexWrap,
            globalStyles.flexShrink1,
            {
              color: colors['lightTheme'].textPrimary,
            },
          ]}
        >
          <FeedsItemTitle addInfo={item.addInfo} entityType={item.entity} />
        </Text>
        <Text
          style={[
            globalStyles.poppinRegular14,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {`${_.startCase(_.camelCase(item.userName))} | ${getSubTitle(
            item.entity
          )}`}
        </Text>
        <Text
          style={[
            globalStyles.poppinRegular10,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {moment(item.date).format(Strings.DAY_AND_TIME_DATE_FORMAT)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  dot: { position: 'absolute', right: -6, top: -6 },
});
