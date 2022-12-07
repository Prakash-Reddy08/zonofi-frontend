import { colors } from '@zonofi/seller-design-system';
import {
  getWorkspace,
  useLazyGetPrincipalLedgerBalanceQuery,
} from '@zonofi/seller-rtk-store';
import {
  getFormattedAmount,
  getFormattedDate,
  useAppSelector,
} from '@zonofi/seller-utilities';
import { HeaderSubheader } from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { DividerSplitDataItem } from '../divider-split-data-item/divider-split-data-item';

/* eslint-disable-next-line */
export interface LedgerBalanceCardProps {
  workspaceId: string;
  partyWorkspaceId: string;
  range: { startDate: Date; endDate: Date };
  listView: boolean;
  searchOpen: boolean;
}

export const LedgerBalanceCard: React.FC<LedgerBalanceCardProps> = ({
  workspaceId,
  partyWorkspaceId,
  range,
  listView,
  searchOpen,
}) => {
  const [fetch, response] = useLazyGetPrincipalLedgerBalanceQuery();

  React.useEffect(() => {
    if (workspaceId && partyWorkspaceId) {
      fetch({
        workspaceId: workspaceId,
        params: {
          partyWorkspaceId: partyWorkspaceId,
          fromDate: getFormattedDate(range.startDate, 'slashed'),
          toDate: getFormattedDate(range.endDate, 'slashed'),
        },
      });
    }
  }, [workspaceId, partyWorkspaceId, range]);

  const PAY_OR_RECIEVE =
    (response?.data?.closingBalance ?? 0) >= 0
      ? Strings.TO_RECEIVE
      : Strings.TO_PAY;

  const getContentColor = (value?: number) => {
    if (!_.isUndefined(value)) {
      if (value > 0) return colors.munsellGreen.color;
      else if (value < 0) return colors.venetianRed.color;
      else return colors.white.color;
    } else return colors.manatee.color;
  };

  const primaryContent = `${getFormattedAmount(
    response?.data?.openingBalance
  )} ${response.data?.openingBalanceType[0]}r`;
  const secondaryContent = `${getFormattedAmount(
    response?.data?.closingBalance
  )} ${response.data?.closingBalanceType[0]}r`;

  const dateRange = `${getFormattedDate(
    range.startDate,
    'short-reverse'
  )} - ${getFormattedDate(range.endDate, 'short-reverse')}`;

  return (
    <View style={{ marginBottom: hp(2) }}>
      {!searchOpen && (
        <View style={styles.container}>
          <DividerSplitDataItem
            dividerColor={colors.metallicSilver.color}
            primaryContent={primaryContent}
            primaryHeader={Strings.OPENG_BALANCE}
            // primaryContentLoading={response?.isLoading}
            primaryContentLoading={false}
            primaryContentColor={getContentColor(response.data?.openingBalance)}
            secondaryHeader={PAY_OR_RECIEVE}
            secondaryContent={secondaryContent}
            secondaryContentLoading={false}
            // secondaryContentLoading={response?.isLoading}
            secondaryContentColor={getContentColor(
              response.data?.closingBalance
            )}
          />
        </View>
      )}
      <Divider style={styles.divider} />
      <View style={styles.row}>
        <View style={styles.paddingR}>
          <HeaderSubheader
            header={dateRange}
            subHeader={listView ? Strings.DETAILS : Strings.SUMMARY}
            headerColor={colors.metallicSilver.color}
            subHeaderColor={colors.white.color}
          />
        </View>
        <HeaderSubheader
          header={Strings.CREDITED}
          subHeader={getFormattedAmount(response.data?.creditAmount)}
          headerColor={colors.metallicSilver.color}
          subHeaderColor={colors.munsellGreen.color}
          // loading={response.isLoading}
          loading={false}
        />
        <HeaderSubheader
          header={Strings.DEBITED}
          subHeader={getFormattedAmount(response.data?.debitAmount)}
          headerColor={colors.metallicSilver.color}
          subHeaderColor={colors.venetianRed.color}
          // loading={response.isLoading}
          loading={false}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkGunmetal.primary,
    borderRadius: 4,
    marginVertical: hp(2),
    marginHorizontal: wp(3),
  },
  row: { flexDirection: 'row' },
  paddingR: { width: wp(55) },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginVertical: hp(1),
  },
});

export default LedgerBalanceCard;
