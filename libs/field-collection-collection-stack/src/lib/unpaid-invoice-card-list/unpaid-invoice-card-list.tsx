import { fontConfig, LoadingSpinner } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import {
  areNil,
  getOverDueDays,
  InvoiceDetailsCardType,
  Strings,
  useAppSelector,
  useCreatePayment,
} from '@zonofi/helpers';
import {
  CustomersEntity,
  getUnpaidInvoiceItemArray,
  selectUnpaidInvoiceItems,
  useGetInvoiceDetailsBySellerMutation,
} from '@zonofi/store';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import { InvoiceDetailsCard } from '../invoice-details-card/invoice-details-card';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface UnpaidInvoiceCardListProps {
  customerInfo: CustomersEntity;
  navigate: (paymentRequestId: string) => void;
}

export const UnpaidInvoiceCardList: React.FC<UnpaidInvoiceCardListProps> = ({
  customerInfo,
  navigate,
}) => {
  const dispatch = useDispatch();
  const [fetch, response] = useGetInvoiceDetailsBySellerMutation();
  const args = [
    customerInfo,
    customerInfo.sellerWorkspaceId,
    customerInfo.inviteId,
  ];

  useEffect(() => {
    dispatch(selectUnpaidInvoiceItems([]));
  }, []);

  const { onCollectPayment, isLoading } = useCreatePayment(navigate);
  const unpaidInvoiceItems = useAppSelector(getUnpaidInvoiceItemArray);

  React.useEffect(() => {
    if (!areNil(args)) {
      fetch({
        inviteId: customerInfo?.inviteId,
        sellerWorkspaceId: customerInfo?.sellerWorkspaceId,
        invoiceStatus: 'UD',
      });
    }
  }, [customerInfo]);

  const onItemPress = (docNumber: string, invoiceAmount: number) => {
    onCollectPayment(invoiceAmount, [{ docNumber, invoiceAmount }], true);
  };

  return response.isLoading ? (
    <View style={{ marginTop: hp(20) }}>
      <LoadingSpinner size={'large'} />
    </View>
  ) : !_.isEmpty(response?.data?.invoices) ? (
    <View>
      {_.orderBy(response.data?.invoices, 'dueDate', 'asc')?.map(
        (value, index) => (
          <InvoiceDetailsCard
            key={value.id}
            dueDays={getOverDueDays(value.dueDate)}
            invoiceAmount={_.subtract(
              value.invoiceAmount,
              value.paidAmount
            ).toLocaleString()}
            invoiceDate={moment(value.invoiceDate).format('Do MMM YY')}
            invoiceNumber={value.referenceInvoiceNumber}
            type={
              _.isEmpty(unpaidInvoiceItems) && index === 0
                ? InvoiceDetailsCardType.NOW
                : unpaidInvoiceItems.find(
                    (x) => x.docNumber === value.docNumber
                  )
                ? InvoiceDetailsCardType.NOW
                : InvoiceDetailsCardType.NEXT
            }
            onPress={() => {
              onItemPress(
                value.referenceInvoiceNumber,
                _.subtract(value.invoiceAmount, value.paidAmount)
              );
            }}
            isLoading={isLoading}
          />
        )
      )}
    </View>
  ) : (
    <View style={styles.view}>
      <Text style={styles.text}>{Strings.NO_INVOICES}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    ...fontConfig.default.circularStdBold,
    fontSize: 24,
    color: colors.white.color,
  },
  view: {
    backgroundColor: colors.charlestonGrey.color,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(4),
    paddingVertical: hp(4),
    borderRadius: 10,
    marginVertical: hp(2),
  },
});
