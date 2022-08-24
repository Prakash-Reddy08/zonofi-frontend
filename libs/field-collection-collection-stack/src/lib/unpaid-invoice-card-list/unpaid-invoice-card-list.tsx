import { fontConfig, LoadingSpinner } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import {
  areNil,
  ErrorVariants,
  getOverDueDays,
  InvoiceDetailsCardType,
  Strings,
  useAppSelector,
  useCreatePayment,
} from '@zonofi/helpers';
import {
  CustomersEntity,
  selectUnpaidInvoiceItems,
  showToast,
  updateAmountPaid,
  useGetInvoiceDetailsBySellerMutation,
} from '@zonofi/store';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { InvoiceDetailsCard } from '../invoice-details-card/invoice-details-card';
import { PaymentCollectionButton } from '@zonofi/field-collection-payment-stack';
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
  const [fetch, response] = useGetInvoiceDetailsBySellerMutation();
  const args = [
    customerInfo,
    customerInfo.sellerWorkspaceId,
    customerInfo.inviteId,
  ];

  const [selectedItem, setSelectedItem] = useState('');
  const [showModel, setShoModel] = useState(false);
  const dispatch = useDispatch();

  const collectPayment = (docNumber: string, invoiceAmount: number) => {
    setShoModel(true);
    setSelectedItem(docNumber);
    dispatch(selectUnpaidInvoiceItems([{ docNumber, invoiceAmount }]));
    dispatch(updateAmountPaid(invoiceAmount));
  };

  React.useEffect(() => {
    if (!areNil(args)) {
      fetch({
        inviteId: customerInfo?.inviteId,
        sellerWorkspaceId: customerInfo?.sellerWorkspaceId,
        invoiceStatus: 'UD',
      });
    }
  }, [customerInfo]);

  React.useEffect(() => {
    if (response.isError) {
      if (response.error) {
        dispatch(
          showToast({
            canDisplay: true,
            //@ts-ignore
            message: response?.error?.data?.message,
            responseStatus: 'Error',
            type: ErrorVariants.DANGER,
          })
        );
      }
    }
  }, [response]);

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
              _.isEmpty(selectedItem) && index === 0
                ? InvoiceDetailsCardType.NOW
                : selectedItem === value.docNumber
                ? InvoiceDetailsCardType.NOW
                : InvoiceDetailsCardType.NEXT
            }
            toBePaidNow={index === 0}
            onPress={() => {
              collectPayment(
                value.referenceInvoiceNumber,
                _.subtract(value.invoiceAmount, value.paidAmount)
              );
            }}
          />
        )
      )}
      {showModel && (
        <PaymentCollectionButton
          navigate={navigate}
          visible={showModel}
          onPress={() => setShoModel(false)}
        />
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
