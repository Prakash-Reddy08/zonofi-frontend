import { ZCard, GradientText, colors, fontConfig } from '@zonofi/design-system';
import { Strings, formatDate } from '@zonofi/helpers';
import React, { useEffect, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import {
  getCustomerInvite,
  Invoice,
  store,
  updatePaymentDetails,
  useLazyGetInvoiceByIdQuery,
} from '@zonofi/store';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface InvoiceCardProps {
  invoiceId?: string;
}

export const InvoiceCard: React.FC<InvoiceCardProps> = ({ invoiceId }) => {
  const [getInvoiceRequest, getInvoiceResponse] = useLazyGetInvoiceByIdQuery();
  const [invoiceData, setInvoiceData] = useState<Invoice>();
  const custInviteData = getCustomerInvite(store.getState());
  const dispatch = useDispatch();

  useEffect(() => {
    if (invoiceId) {
      getInvoiceRequest(invoiceId);
    }
  }, [invoiceId]);

  useEffect(() => {
    if (!getInvoiceResponse.isUninitialized && getInvoiceResponse.isSuccess) {
      setInvoiceData(getInvoiceResponse?.data);
      if (custInviteData?.seller && custInviteData?.buyer) {
        dispatch(
          updatePaymentDetails({
            amountToPay: Number(
              Number(getInvoiceResponse?.data?.invoiceAmount).toFixed(2)
            ),
            sellerDetails: {
              id: custInviteData?.seller?.workspaceId,
              name: custInviteData?.seller?.name,
            },
            buyerDetails: {
              id: custInviteData?.buyer?.workspaceId,
              name: custInviteData?.buyer?.name,
            },
            inviteId: custInviteData?.inviteId,
          })
        );
      }
    }
  }, [getInvoiceResponse]);
  return (
    <View style={styles.container}>
      <View style={styles.cardStyle}>
        <GradientText
          colors={[
            colors.textLinearGradient.firstcolor,
            colors.textLinearGradient.secondcolor,
            colors.textLinearGradient.thirdcolor,
          ]}
          size={20}
        >
          {custInviteData?.seller?.name}
        </GradientText>
        <View style={styles.DividerPadding}>
          <View style={styles.HDivider} />
        </View>
        <View style={styles.infoContainer}>
          <View style={styles.columnOne}>
            <View style={styles.alignment}>
              <Text style={[styles.fontStyle, styles.invoiceNumber]}>
                {Strings.INVOICE_NUMBER}
              </Text>
              <Text style={[styles.valueFontStyle, styles.valueColors]}>
                {invoiceData?.id}
              </Text>
            </View>
            <View style={styles.alignment}>
              <Text style={[styles.fontStyle, styles.invoiceNumber]}>
                {Strings.AMOUNT}
              </Text>
              <Text style={[styles.valueFontStyle, styles.valueColors]}>
                {Number(Number(invoiceData?.invoiceAmount).toFixed(2))}
              </Text>
            </View>
          </View>

          <View style={styles.columnTwo}>
            <View style={styles.alignment}>
              <Text style={[styles.fontStyle, styles.invoiceNumber]}>
                {Strings.DATE}
              </Text>
              <Text style={[styles.valueFontStyle, styles.valueColors]}>
                {formatDate(invoiceData?.invoiceDate!)}
              </Text>
            </View>
            <View style={styles.alignment}>
              <Text style={[styles.fontStyle, styles.invoiceNumber]}>
                {Strings.DUE_DATE}
              </Text>
              <Text style={[styles.valueFontStyle, styles.valueColors]}>
                {formatDate(invoiceData?.dueDate!)}
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.alignment}>
          <Text style={[styles.fontStyle, styles.invoiceNumber]}>
            {Strings.DESCRIPTION}
          </Text>
          <Text style={[styles.valueFontStyle, styles.valueColors]}>
            You have purchased electrical items for John’s house
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginVertical: hp('1%'),
  },
  cardStyle: {
    width: wp('90%'),
    borderWidth: 0,
  },
  fontStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
  },
  valueFontStyle: {
    fontFamily: fontConfig.default.RupeeForadianRegular.fontFamily,
    fontWeight: fontConfig.default.RupeeForadianRegular.fontWeight,
    fontSize: 16,
  },
  alignment: {
    flexDirection: 'column',
    paddingBottom: hp('3%'),
  },
  alignmentInDate: {
    flexDirection: 'column',
    paddingBottom: hp('3%'),
  },
  alignmentInDueDate: {
    flexDirection: 'column',
    paddingBottom: hp('3%'),
  },
  HDivider: {
    backgroundColor: colors.darkGreyBorderColor.color,
    borderColor: colors.darkGreyBorderColor.color,
    width: wp('90%'),
    marginVertical: hp('0.5%'),
    height: 1,
    borderWidth: 0.5,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  DividerPadding: {
    paddingTop: hp('1.5%'),
    paddingBottom: hp('1.5%'),
  },
  invoiceNumber: { color: colors.invoiceColors.invNumber },
  valueColors: { color: colors.text.dark },
  businessDetails: { color: colors.zonoWhite.color },
  infoContainer: { flexDirection: 'row', width: '100%' },
  columnOne: { flex: 2 },
  columnTwo: { flex: 1 },
});
