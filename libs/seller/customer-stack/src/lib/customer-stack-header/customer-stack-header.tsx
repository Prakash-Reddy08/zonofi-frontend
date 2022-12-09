import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  Avatar,
  Header,
  widthPercentageToDPBoundsViewPort as wvp,
  heightPercentageToDPBoundsViewPort as hvp,
  shareMessage,
} from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  getCustomerInvoiceItemData,
  getWorkspace,
  useGetPaymentLinkQuery,
  useLazyGetPaymentLinkQuery,
} from '@zonofi/seller-rtk-store';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { Strings } from '@zonofi/zono-money-helpers';

/* eslint-disable-next-line */
export interface CustomerStackHeaderProps {
  onBackPress?: () => void;
  navigation: any;
  title: string;
  allowShare?: boolean;
}

export const CustomerStackHeader: React.FC<CustomerStackHeaderProps> = ({
  onBackPress,
  navigation,
  title,
  allowShare = true,
}) => {
  const onBackButtonPress = () => {
    if (_.isUndefined(onBackPress)) {
      if (navigation.canGoBack) {
        navigation.goBack();
      }
    } else {
      onBackPress();
    }
  };
  const customer = useAppSelector(getCustomerInvoiceItemData);
  const workspaceDetails = useAppSelector(getWorkspace);
  const { data, isFetching } = useGetPaymentLinkQuery(
    {
      workspaceId: workspaceDetails?.id,
      inviteId: customer?.inviteId,
    },
    { skip: _.isEmpty(customer?.inviteId) }
  );

  const sharePaymentLink = () => {
    if (data) {
      const message = `Dear ${customer?.companyName}, \n${workspaceDetails?.spaceName} has requested to pay online using ${data?.linkURL}, Ignore if already paid.\nSimplify collection and Credit.`;
      shareMessage(message);
    }
  };

  return (
    <Header
      leftContainer={
        <View style={styles.container}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBackButtonPress}
          >
            <Icon
              name="chevron-left"
              type="entypo"
              color={colors.white.color}
              size={25}
            />
          </TouchableOpacity>
          <Text style={styles.title}>{_.startCase(_.camelCase(title))}</Text>
        </View>
      }
      rightContainer={
        <>
          {allowShare && (
            <TouchableOpacity
              onPress={sharePaymentLink}
              style={styles.rightButton}
            >
              {/* <Text style={styles.text}>{Strings.PAYMENT_LINK}</Text> */}
              <Icon
                type={'evilicon'}
                name={'share-google'}
                size={25}
                color={colors.mayaBlue.color}
              />
            </TouchableOpacity>
          )}
        </>
      }
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: { paddingRight: wvp(10) },
  title: {
    ...fontConfig.default.light,
    fontSize: 24,
    color: colors.white.color,
  },
  rightButton: {
    paddingHorizontal: wvp(8),
    paddingVertical: hvp(2),
    backgroundColor: 'rgba(41,46,54,1)',
    borderRadius: 6,
    height: hvp(40),
    alignSelf: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  edit: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 12,
  },
  text: {
    color: colors.mayaBlue.color,
    fontSize: 12,
    ...fontConfig.default.regular,
  },
});
