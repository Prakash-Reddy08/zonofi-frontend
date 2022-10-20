import { colors, fontConfig } from '@zonofi/seller-design-system';
import { ShimmerTextRefObject } from '@zonofi/zono-money-helpers';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ProgressBar } from 'react-native-paper';
import { DividerSplitDataItem } from '../divider-split-data-item/divider-split-data-item';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { ShimmerText } from '@zonofi/field-collection-design-system';
import { Strings } from '@zonofi/seller-utilities';
import _ from 'lodash';
import {
  DaybookSummaryResponse,
  useLazyGetDaybookSummaryQuery,
} from '@zonofi/seller-rtk-store';

interface CustomerActivityFinanceSummaryCardProps {}
export const CustomerActivityFinanceSummaryCard: React.FC<
  CustomerActivityFinanceSummaryCardProps
> = () => {
  const [fetch, response] = useLazyGetDaybookSummaryQuery();
  const [data, setData] = useState<DaybookSummaryResponse>();
  const workSpaceId = '70fd720e-d151-4cd2-ae4d-021dad4c55bc';
  React.useEffect(() => {
    if (workSpaceId) {
      fetch({
        workspaceId: workSpaceId,
        params: { startDate: '', endDate: '' },
      });
    }
  }, [workSpaceId]);

  React.useEffect(() => {
    if (response.isSuccess) {
      setData(response.data);
    }
  }, [response]);

  const contentRef = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    if (!response.isLoading) {
      contentRef.current?.show();
    } else {
      contentRef.current?.hide();
    }
  }, [response.isLoading]);

  const calculatePercentage = (partialValue?: number, totalValue?: number) => {
    let percentage = 0;
    if (!_.isUndefined(partialValue) && !_.isUndefined(totalValue)) {
      percentage = 100 - _.round((100 * partialValue) / totalValue, 0);
    }
    return { asDecimal: percentage / 100, asString: `${percentage}%` };
  };

  const percentage = calculatePercentage(data?.unpaid, data?.total);

  const getFormattedAmount = (amt?: number) => {
    if (!_.isUndefined(amt)) {
      return Strings.AMOUNT_RUPPES.replace('X', amt.toLocaleString());
    }
    return Strings.AMOUNT_RUPPES.replace('X', '0');
  };

  return (
    <View style={styles.container}>
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryHeader={Strings.TOTAL_AMT}
        primaryContent={getFormattedAmount(data?.total)}
        secondaryHeader={Strings.TOTAL_INVOICES}
        secondaryContent={data?.invoiceCount.toString() ?? '0'}
      />
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryHeader={Strings.PAID}
        primaryContent={getFormattedAmount(data?.paid)}
        secondaryHeader={Strings.UNPAID_INVOICES}
        secondaryContent={data?.unpaidInvoiceCount.toString() ?? '0'}
      />
      <DividerSplitDataItem
        dividerColor={colors.metallicSilver.color}
        primaryHeader={Strings.UNPAID}
        primaryContent={getFormattedAmount(data?.unpaid)}
        secondaryHeader={Strings.DUE_CUSTOMERS}
        secondaryContent={data?.customerCount.toString() ?? '0'}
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
