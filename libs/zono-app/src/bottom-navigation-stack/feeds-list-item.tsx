import {
  ClaimAddInfo,
  EntityType,
  Event,
  OrderAddInfo,
  dispatch,
  getSelectedPrincipalAccount,
  store,
  updateSelectedPrincipal,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import moment from 'moment';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Strings, ZONOAPPROUTES } from '../constants';
import { getTypedArg } from '../helpers';
import { colors, globalStyles } from '../styles';
import { FeedsItemIcon } from './feeds-item-icon';
import { FeedsItemTitle } from './feeds-item-title';
import { Text } from '../common';

interface FeedsListItem {
  item: Event;
  navigation: any;
  onClose: () => void;
  markEventAsRead: (id: string) => void;
}
export const FeedsListItem: React.FC<FeedsListItem> = ({
  item,
  navigation,
  onClose,
  markEventAsRead,
}) => {
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const getSubTitle = (entity: string) => {
    let sub = '';
    if (entity === EntityType.Claim) {
      const addInfo = getTypedArg<ClaimAddInfo>(item.addInfo);
      sub = addInfo.returnOrderNumber;
    } else if (entity === EntityType.Order) {
      const addInfo = getTypedArg<OrderAddInfo>(item.addInfo);
      sub = addInfo.refOrderNumber;
    }
    return sub;
  };

  const refOrderNo = getSubTitle(item.entity);
  const onPress = () => {
    markEventAsRead(item.id);
    if (item.entity === 'order') {
      const orderData = item.addInfo as OrderAddInfo;
      dispatch(
        updateSelectedPrincipal({
          ...selectedPrincipal,
          inviteId: orderData.inviteId,
          principalWorkspaceId: orderData.principalWorkspaceId,
        })
      );
      navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
        screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
        params: {
          orderId: orderData.orderId,
          customerId: orderData.inviteId,
        },
      });
      onClose();
    }
  };
  return (
    <TouchableOpacity
      onPress={onPress}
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
      <View style={[globalStyles.flex1, globalStyles.gap4]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            globalStyles.flexWrap,
            globalStyles.flexShrink1,
            {
              color: colors['lightTheme'].primaryTextBlack,
            },
          ]}
        >
          <FeedsItemTitle addInfo={item.addInfo} entityType={item.entity} />
        </Text>
        <Text
          style={[
            globalStyles.ttHovesDemiBold14,
            { color: colors['lightTheme'].textPrimaryGrey },
          ]}
        >
          {`${_.startCase(_.camelCase(item.userName))} ${
            refOrderNo ? '| ' + refOrderNo : ''
          }`}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesRegular10,
            { color: colors['lightTheme'].textPrimaryGrey },
          ]}
        >
          {moment(item.date).format(Strings.TIME_FORMAT)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  dot: { position: 'absolute', right: -6, top: -6 },
});
