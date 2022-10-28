import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  areNil,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/zono-money-helpers';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ProgressBar } from 'react-native-paper';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { ShimmerText } from '@zonofi/field-collection-design-system';
import {
  getCurrentFinancialYearDates,
  getFormattedAmount,
} from '@zonofi/seller-utilities';
import _ from 'lodash';
import {
  DaybookSummaryResponse,
  useLazyGetDaybookSummaryQuery,
} from '@zonofi/seller-rtk-store';
import { DividerSplitDataItem } from '../divider-split-data-item/divider-split-data-item';
import moment from 'moment';

interface CustomerActivityFinanceSummaryCardProps {
  workspaceId: string;
}
export const CustomerActivityFinanceSummaryCard: React.FC<
  CustomerActivityFinanceSummaryCardProps
> = ({ workspaceId }) => {
  const [fetch, response] = useLazyGetDaybookSummaryQuery();

  React.useEffect(() => {
    if (!areNil([workspaceId])) {
      fetch({
        workspaceId: workspaceId,
        daybookSummaryRequest: {
          startDate: `${
            getCurrentFinancialYearDates('YYYY-MM-DD').fiscalStart
          } 00:00:00`,
          endDate: `${moment().format('YYYY-MM-DD')} 23:59:59`,
        },
      });
    }
  }, [workspaceId]);

  const contentRef = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    if (!response.isLoading) {
      contentRef.current?.show();
    } else {
      contentRef.current?.hide();
    }
  }, [response.isLoading]);

  const calculatePercentage = (partialValue: number, totalValue: number) => {
    let percentage = 100 - _.round((100 * partialValue) / totalValue, 0);
    percentage = isNaN(percentage) ? 0 : percentage;
    return { asDecimal: percentage / 100, asString: `${percentage}%` };
  };

  const percentage = calculatePercentage(
    response?.data?.unpaid || 0,
    response?.data?.total || 0
  );

  return (
    <View style={styles.container}>
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryHeader={Strings.TOTAL_AMT}
        primaryContent={getFormattedAmount(response?.data?.total)}
        secondaryHeader={Strings.TOTAL_INVOICES}
        secondaryContent={response?.data?.invoiceCount.toString() ?? '0'}
      />
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryHeader={Strings.PAID}
        primaryContent={getFormattedAmount(response?.data?.paid)}
        secondaryHeader={Strings.UNPAID_INVOICES}
        secondaryContent={response?.data?.unpaidInvoiceCount.toString() ?? '0'}
      />
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryHeader={Strings.UNPAID}
        primaryContent={getFormattedAmount(response?.data?.unpaid)}
        secondaryHeader={Strings.DUE_CUSTOMERS}
        secondaryContent={response?.data?.unpaidCustomerCount.toString() ?? '0'}
      />

      <ProgressBar
        progress={percentage.asDecimal}
        indeterminate={response.isLoading}
        color={colors.emerald.color}
        style={styles.progressBar}
      />

      <ShimmerText
        ref={contentRef}
        width={wvp(105)}
        text={`${percentage.asString} ${Strings.COMPLETED}`}
        textStyle={styles.progressCompletionText}
        shimmerStyle={{ alignItems: 'center' }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkGunmetal.primary,
    marginVertical: hvp(10),
    borderRadius: 6,
  },
  progressBar: {
    borderRadius: 5,
    backgroundColor: colors.manatee.color,
    marginHorizontal: wvp(20),
  },
  progressCompletionText: {
    textAlign: 'center',
    ...fontConfig.default.medium,
    color: colors.white.color,
    paddingTop: hvp(7),
    paddingBottom: hvp(15),
  },
});
