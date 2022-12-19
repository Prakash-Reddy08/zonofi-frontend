import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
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
} from '@zonofi/seller-rtk-store';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface CustomerStackHeaderProps {
  onBackPress?: () => void;
  title: string;
  allowShare?: boolean;
}

export const CustomerStackHeader: React.FC<CustomerStackHeaderProps> = ({
  onBackPress,
  title,
  allowShare = true,
}) => {
  const customer = useAppSelector(getCustomerInvoiceItemData);
  const workspaceDetails = useAppSelector(getWorkspace);
  const { data } = useGetPaymentLinkQuery(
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
          <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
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
    backgroundColor: colors.gunMetal.opacity50,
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
