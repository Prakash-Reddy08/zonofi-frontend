import { fontConfig, colors } from '@zonofi/seller-design-system';
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Strings } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import { BankDetailsItem } from '../bank-details-item/bank-details-item';
import { useGetAccountDetailsMutation } from '@zonofi/seller-rtk-store';
/* eslint-disable-next-line */
export interface BankDetailsProps {
  accountName?: string;
  accountNumber?: string;
  ifsc?: string;
}

export const BankDetails: React.FC<BankDetailsProps> = ({
  accountName,
  accountNumber,
  ifsc,
}) => {
  const [request, response] = useGetAccountDetailsMutation();
  useEffect(() => {
    request({
      inviteId: '01774a51-27ac-4f0a-b23c-8183166e4d96',
    });
  }, []);
  const EMPTY = '-';
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{Strings.BANK_DETAILS}</Text>
      <View style={styles.detailsContainer}>
        <View>
          <BankDetailsItem
            heading={Strings.ACCOUNT_NAME}
            value={accountName ?? EMPTY}
          />
          <BankDetailsItem
            heading={Strings.ACCOUNT_NUMBER}
            value={accountNumber ?? EMPTY}
            allowCopy={!_.isUndefined(accountNumber)}
          />
        </View>
        <View style={styles.columnRight}>
          <BankDetailsItem heading={Strings.BANK_NAME} value={'YES Bank'} />
          <BankDetailsItem
            heading={Strings.IFSC_CODE}
            value={ifsc ?? EMPTY}
            allowCopy={!_.isUndefined(ifsc)}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp(2.5),
  },
  heading: {
    ...fontConfig.default.medium,
    fontSize: 16,
    color: colors.white.color,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: hp(2),
  },
  columnRight: {
    marginRight: wp(8),
  },
});
