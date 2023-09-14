import React from 'react';
import { Text, View } from 'react-native';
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
  entityTypes: EntityType[];
}
export const FeedsListItem: React.FC<FeedsListItem> = ({
  item,
  entityTypes,
}) => {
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
    <View style={[globalStyles.flexRowAlCenterJcFlexStart, globalStyles.pH24]}>
      <View
        style={[globalStyles.p4, globalStyles.borderRd8, globalStyles.mR16]}
      >
        <FeedsItemIcon addInfo={item.addInfo} entityType={item.entity} />
        {!item.isRead && (
          <Icon
            name="dot-single"
            type="entypo"
            color="red"
            size={25}
            style={{ position: 'absolute', right: -6, top: -6 }}
          />
        )}
      </View>
      <View style={[globalStyles.flex1]}>
        <Text
          style={[
            globalStyles.poppinSemiBold12,
            {
              color: colors['lightTheme'].textPrimary,
              flexWrap: 'wrap',
              flexShrink: 1,
            },
          ]}
        >
          <FeedsItemTitle addInfo={item.addInfo} entityType={item.entity} />
        </Text>
        <Text
          style={[
            globalStyles.poppinRegular10,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {`${_.startCase(_.camelCase(item.userName))} | ${getSubTitle(
            item.entity
          )}`}
        </Text>
        <Text
          style={[
            globalStyles.poppinRegular8,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {moment(item.date).format(Strings.DAY_AND_TIME_DATE_FORMAT)}
        </Text>
      </View>
    </View>
  );
};
