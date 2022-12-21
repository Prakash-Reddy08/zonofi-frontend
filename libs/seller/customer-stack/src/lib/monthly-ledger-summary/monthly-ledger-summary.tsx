import { StyleSheet, View } from 'react-native';
import React from 'react';
import {
  HeaderSubheader,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import moment from 'moment';
import {
  getCustomerInvoiceItemData,
  getWorkspaceId,
  useGetCustomerInvoicesMutation,
} from '@zonofi/seller-rtk-store';
import {
  getFormattedAmount,
  getFormattedDate,
  useAppSelector,
} from '@zonofi/seller-utilities';
import { areNil, Strings } from '@zonofi/zono-money-helpers';
import { colors } from '@zonofi/seller-design-system';
/* eslint-disable-next-line */
export interface MonthlyLedgerSummaryProps {}

export const MonthlyLedgerSummary: React.FC<
  MonthlyLedgerSummaryProps
> = ({}) => {
  const month = moment().format('MMMM');
  const [fetch, response] = useGetCustomerInvoicesMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const inviteId = useAppSelector(getCustomerInvoiceItemData)?.inviteId;

  React.useEffect(() => {
    if (!areNil([workspaceId, inviteId])) {
      fetch({
        sellerWorkspaceId: workspaceId,
        inviteId: inviteId,
        startDate: getFormattedDate(
          moment().startOf('month').toString(),
          'date-time-start'
        ),
        endDate: getFormattedDate(
          moment().endOf('month').toString(),
          'date-time-end'
        ),
      });
    }
  }, [workspaceId, inviteId]);

  const customerDetails = response.data?.customers[0];
  return (
    <View style={styles.row}>
      <View style={styles.paddingR}>
        <HeaderSubheader
          header={month}
          subHeader={Strings.TRANSACTION_DETAILS}
          headerColor={colors.metallicSilver.color}
          subHeaderColor={colors.white.color}
        />
      </View>
      <HeaderSubheader
        header={Strings.CREDITED}
        subHeader={getFormattedAmount(customerDetails?.totalCredit)}
        headerColor={colors.metallicSilver.color}
        subHeaderColor={colors.munsellGreen.color}
        // loading={response.isLoading}
        loading={false}
      />
      <HeaderSubheader
        header={Strings.DEBITED}
        subHeader={getFormattedAmount(customerDetails?.totalDebit)}
        headerColor={colors.metallicSilver.color}
        subHeaderColor={colors.venetianRed.color}
        // loading={response.isLoading}
        loading={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  paddingR: { paddingRight: wvp(96) },
});
export default MonthlyLedgerSummary;
