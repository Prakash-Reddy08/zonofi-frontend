import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  Avatar,
  Header,
  widthPercentageToDPBoundsViewPort as wvp,
  heightPercentageToDPBoundsViewPort as hvp,
  shareMessage,
} from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-rtk-store';
import {
  getCustomerInvoiceItemData,
  getWorkspace,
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
}

export const CustomerStackHeader: React.FC<CustomerStackHeaderProps> = ({
  onBackPress,
  navigation,
  title,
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
  const [fetch, response] = useLazyGetPaymentLinkQuery();
  const workspaceDetails = useAppSelector(getWorkspace);

  const sharePaymentLink = () => {
    fetch({
      workspaceId: workspaceDetails?.id,
      inviteId: customer?.inviteId,
    });
  };

  React.useEffect(() => {
    if (
      !response?.isFetching &&
      response?.isSuccess &&
      response?.data?.linkURL
    ) {
      const message = `Dear ${customer?.companyName}, \n${workspaceDetails?.spaceName} has requested to pay online using ${response?.data?.linkURL}, Ignore if already paid.\nSimplify collection and Credit.`;
      shareMessage(message);
    }
  }, [response, customer?.inviteId]);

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
        <TouchableOpacity onPress={sharePaymentLink} style={styles.rightButton}>
          <Icon
            type={'evilicon'}
            name={'share-google'}
            size={25}
            color={colors.mayaBlue.color}
          />
        </TouchableOpacity>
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
    paddingHorizontal: wvp(4),
    paddingVertical: hvp(2),
    backgroundColor: 'rgba(41,46,54,1)',
    borderRadius: 4,
    height: hvp(40),
    alignSelf: 'center',
    justifyContent: 'center',
  },
  edit: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 12,
  },
});
