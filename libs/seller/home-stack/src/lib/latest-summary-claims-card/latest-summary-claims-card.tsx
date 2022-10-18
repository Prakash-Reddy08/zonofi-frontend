import { ShimmerText } from '@zonofi/field-collection-design-system';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  HeaderSubheader,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { ShimmerTextRefObject, Strings } from '@zonofi/zono-money-helpers';
import moment from 'moment';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';

/* eslint-disable-next-line */
export interface LatestSummaryClaimsCardProps {}

export const LatestSummaryClaimsCard: React.FC<
  LatestSummaryClaimsCardProps
> = () => {
  const MOCK_DATA = {
    amount: 870458,
    loading: false,
    amount1: 340458,
    claimsNo: '20180-248U23',
    lastSubmissionDate: moment(),
    lastMonth: 'August',
  };
  const contentRef = React.useRef<ShimmerTextRefObject>(null);

  const getFormattedAmount = (amount: number) => {
    return Strings.AMOUNT_RUPPES.replace('X', amount.toLocaleString());
  };

  React.useEffect(() => {
    setTimeout(() => {
      if (!MOCK_DATA.loading) {
        contentRef.current?.show();
      } else {
        contentRef.current?.hide();
      }
    }, 800);
  }, []);

  const FORMATTED_SUBMISSION_DATE = Strings.LAST_SUBMISSION_DATE.replace(
    'X',
    MOCK_DATA.lastMonth
  ).replace('Y', moment(MOCK_DATA.lastSubmissionDate).format('Do MMMM'));
  return (
    <View style={styles.container}>
      <Text style={styles.claimsNo}>
        {Strings.CLAIM_NUMBER_X.replace('X', MOCK_DATA.claimsNo)}
      </Text>
      <Divider style={styles.divider} />
      <View style={styles.row}>
        <HeaderSubheader
          header={Strings.TOTAL_ACT_AMT}
          subHeader={getFormattedAmount(MOCK_DATA.amount)}
        />
        <HeaderSubheader
          header={Strings.TOTAL_CLM_AMT}
          subHeader={getFormattedAmount(MOCK_DATA.amount1)}
        />
      </View>

      <View style={styles.card}>
        <Icon name="info" type="feather" color={colors.white.color} size={22} />
        <ShimmerText
          ref={contentRef}
          width={wvp(144)}
          text={FORMATTED_SUBMISSION_DATE}
          textStyle={styles.submissionDateDisclaimer}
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
    justifyContent: 'space-between',
    paddingHorizontal: wvp(10),
    paddingBottom: hvp(20),
  },
  card: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingVertical: hvp(16),
    paddingHorizontal: wvp(10),
    backgroundColor: colors.manatee.opacity10,
    borderRadius: 4,
    marginHorizontal: wvp(10),
  },
  claimsNo: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.metallicSilver.primaryShade,
    paddingHorizontal: wvp(10),
  },
  divider: {
    backgroundColor: colors.manatee.color,
    height: 1,
    marginVertical: hvp(10),
  },
  submissionDateDisclaimer: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.white.color,
    paddingLeft: wvp(13),
  },
});
