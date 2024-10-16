import {
  Event,
  OrderAddInfo,
  dispatch,
  getSelectedPrincipalAccount,
  store,
  updateSelectedPrincipal,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { FeedsItemIcon } from './feeds-item-icon';
import { FeedsItemContent } from './feeds-item-content';
import { Text } from '../common';
import { FeedsItemTitle } from './feeds-item-titile';
import { getTimeDifference } from '../helpers';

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
        globalStyles.p12,
        globalStyles.mH10,
        globalStyles.borderRd10,
        { backgroundColor: colors['lightTheme'].white },
      ]}
      activeOpacity={0.7}
    >
      <View style={[globalStyles.borderRd8, globalStyles.mR8]}>
        <FeedsItemIcon addInfo={item.addInfo} />
      </View>
      <View style={[globalStyles.flex1]}>
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              globalStyles.mB2,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            <FeedsItemTitle
              //@ts-ignore
              status={item?.addInfo?.status}
              userName={item?.userName}
            />
          </Text>

          <Text
            style={[
              globalStyles.ttHovesRegular12,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {getTimeDifference(item?.addInfo?.orderDate)}
          </Text>
        </View>

        <View style={[globalStyles.flexRowJcSpaceBetn]}>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              {
                color: colors['lightTheme'].textSecondary,
                maxWidth: ACTUAL_WIDTH * 0.74,
              },
            ]}
          >
            <FeedsItemContent
              userName={item?.userName}
              addInfo={item?.addInfo}
              entityType={item?.entity}
            />
          </Text>
          {!item.isRead && (
            <Icon
              name="dot-single"
              type="entypo"
              color={colors['lightTheme'].red70Opacity}
              size={24}
              style={{ marginTop: -3, marginRight: -8 }}
            />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};
