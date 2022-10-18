import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  HeaderSubheader,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
import moment from 'moment';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';

/* eslint-disable-next-line */
export interface LatestSummaryOrderCardProps {}

const DATE_FORMAT = 'DD MMMM,YYYY';
export const LatestSummaryOrderCard: React.FC<
  LatestSummaryOrderCardProps
> = () => {
  const MOCK_DATA = {
    ref: '134498-1657529417',
    date: moment(),
    billed: '98-16575',
    amount: 870458,
    orderNo: '20180-248U23',
  };

  const FORMATTED_AMOUNT = Strings.AMOUNT_RUPPES.replace(
    'X',
    MOCK_DATA.amount.toLocaleString()
  );

  return (
    <View style={styles.container}>
      <Text style={styles.orderNo}>
        {Strings.ORDER_NUMBER_X.replace('X', MOCK_DATA.orderNo)}
      </Text>
      <Divider style={styles.divider} />

      <View style={styles.row}>
        <HeaderSubheader
          header={Strings.REF_ORDER_NO}
          subHeader={MOCK_DATA.ref}
        />
        <HeaderSubheader
          header={Strings.ORDER_DATE}
          subHeader={moment(MOCK_DATA.date).format(DATE_FORMAT)}
        />
      </View>

      <View style={styles.row}>
        <HeaderSubheader header={Strings.BILLED} subHeader={MOCK_DATA.billed} />
        <HeaderSubheader
          header={Strings.BILLED_NUMBER}
          subHeader={FORMATTED_AMOUNT}
        />
      </View>

      <View style={styles.card}>
        <HeaderSubheader
          header={Strings.SUGGESTED_VALUE}
          subHeader={FORMATTED_AMOUNT}
          containerStyle={{ flex: 1, alignItems: 'center' }}
        />
        <View style={{ alignSelf: 'center' }}>
          <Icon name="arrowright" type="antdesign" color={colors.white.color} />
        </View>
        <HeaderSubheader
          header={Strings.CONFIRMED_VALUE}
          subHeader={FORMATTED_AMOUNT}
          containerStyle={{ flex: 1, alignItems: 'center' }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 6,
    backgroundColor: colors.darkGunmetal.primary,
    paddingVertical: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingHorizontal: wvp(10),
    paddingBottom: hvp(20),
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: hvp(12),
    marginHorizontal: wvp(10),
    backgroundColor: colors.manatee.opacity10,
    borderRadius: 4,
  },

  orderNo: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.metallicSilver.primaryShade,
    paddingHorizontal: wvp(10),
    paddingBottom: wvp(5),
  },
  divider: {
    backgroundColor: colors.manatee.color,
    height: 1,
    marginBottom: hvp(10),
  },
});
