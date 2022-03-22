import {
  ZCard,
  GradientText,
  colors,
  fontConfig,
  Shimmer_PlaceHolder,
} from '@zonofi/design-system';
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
  PaymentDetails,
  store,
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
  const [paymentData, SetPaymentData] = useState<PaymentDetails>();

  const dispatch = useDispatch();
  const [canViewVendorInvoiceData, setCanViewVendorInvoiceData] =
    useState(false);
  useEffect(() => {
    if (invoiceId) {
      getInvoiceRequest(invoiceId);
    }
  }, [invoiceId]);

  useEffect(() => {
    if (getInvoiceResponse?.isSuccess && getInvoiceResponse?.data) {
      setInvoiceData(getInvoiceResponse?.data);
      setCanViewVendorInvoiceData(true);
      // if (custInviteData?.seller && custInviteData?.buyer) {
      //   dispatch(
      //     updatePaymentDetails({
      //       amountToPay: Number(
      //         Number(getInvoiceResponse?.data?.invoiceAmount).toFixed(2)
      //       ),
      //       sellerDetails: {
      //         id: custInviteData?.seller?.workspaceId!,
      //         name: custInviteData?.seller?.name!,
      //       },
      //       buyerDetails: {
      //         id: custInviteData?.buyer?.workspaceId!,
      //         name: custInviteData?.buyer?.name!,
      //       },
      //       inviteId: custInviteData?.inviteId,
      //     })
      //   );
      // }
    }
  }, [getInvoiceResponse]);
  return (
    <View style={styles.container}>
      <View style={styles.cardStyle}>
        <Shimmer_PlaceHolder
          visible={canViewVendorInvoiceData}
          shimmerStyle={styles.companyShimmerStyle}
          shimmerColors={[
            colors.containerColor.color,
            colors.cardBackgrounds.darkgrey70opacity,
          ]}
        >
          <GradientText text={custInviteData?.seller?.name} />
        </Shimmer_PlaceHolder>
        <View style={styles.DividerPadding}>
          <View style={styles.HDivider} />
        </View>
        <View style={styles.infoContainer}>
          <View style={styles.columnOne}>
            <View style={styles.alignment}>
              <Shimmer_PlaceHolder
                visible={canViewVendorInvoiceData}
                shimmerStyle={styles.invoiceShimmerStyle}
                shimmerColors={[
                  colors.containerColor.color,
                  colors.cardBackgrounds.darkgrey70opacity,
                ]}
              >
                <Text style={[styles.fontStyle, styles.invoiceNumber]}>
                  {Strings.INVOICE_NUMBER}
                </Text>
              </Shimmer_PlaceHolder>
              <Shimmer_PlaceHolder
                visible={canViewVendorInvoiceData}
                shimmerStyle={styles.invoiceinputShimmerStyle}
                shimmerColors={[
                  colors.containerColor.color,
                  colors.cardBackgrounds.darkgrey70opacity,
                ]}
              >
                <Text style={[styles.valueFontStyle, styles.valueColors]}>
                  {invoiceData?.docNumber}
                </Text>
              </Shimmer_PlaceHolder>
            </View>
            <View style={styles.alignment}>
              <Shimmer_PlaceHolder
                visible={canViewVendorInvoiceData}
                shimmerStyle={styles.amountShimmerStyle}
                shimmerColors={[
                  colors.containerColor.color,
                  colors.cardBackgrounds.darkgrey70opacity,
                ]}
              >
                <Text style={[styles.fontStyle, styles.invoiceNumber]}>
                  {Strings.AMOUNT}
                </Text>
              </Shimmer_PlaceHolder>
              <Shimmer_PlaceHolder
                visible={canViewVendorInvoiceData}
                shimmerStyle={styles.amountinputShimmerStyle}
                shimmerColors={[
                  colors.containerColor.color,
                  colors.cardBackgrounds.darkgrey70opacity,
                ]}
              >
                <Text style={[styles.valueFontStyle, styles.valueColors]}>
                  {Number(Number(invoiceData?.invoiceAmount).toFixed(2))}
                </Text>
              </Shimmer_PlaceHolder>
            </View>
          </View>

          <View style={styles.columnTwo}>
            <View style={styles.alignment}>
              <Shimmer_PlaceHolder
                visible={canViewVendorInvoiceData}
                shimmerStyle={styles.dateShimmerStyle}
                shimmerColors={[
                  colors.containerColor.color,
                  colors.cardBackgrounds.darkgrey70opacity,
                ]}
              >
                <Text style={[styles.fontStyle, styles.invoiceNumber]}>
                  {Strings.DATE}
                </Text>
              </Shimmer_PlaceHolder>
              <Shimmer_PlaceHolder
                visible={canViewVendorInvoiceData}
                shimmerStyle={styles.dateinputShimmerStyle}
                shimmerColors={[
                  colors.containerColor.color,
                  colors.cardBackgrounds.darkgrey70opacity,
                ]}
              >
                <Text style={[styles.valueFontStyle, styles.valueColors]}>
                  {formatDate(invoiceData?.invoiceDate!)}
                </Text>
              </Shimmer_PlaceHolder>
            </View>
            <View style={styles.alignment}>
              <Shimmer_PlaceHolder
                visible={canViewVendorInvoiceData}
                shimmerStyle={styles.dueShimmerStyle}
                shimmerColors={[
                  colors.containerColor.color,
                  colors.cardBackgrounds.darkgrey70opacity,
                ]}
              >
                <Text style={[styles.fontStyle, styles.invoiceNumber]}>
                  {Strings.DUE_DATE}
                </Text>
              </Shimmer_PlaceHolder>
              <Shimmer_PlaceHolder
                visible={canViewVendorInvoiceData}
                shimmerStyle={styles.dueinputShimmerStyle}
                shimmerColors={[
                  colors.containerColor.color,
                  colors.cardBackgrounds.darkgrey70opacity,
                ]}
              >
                <Text style={[styles.valueFontStyle, styles.valueColors]}>
                  {formatDate(invoiceData?.dueDate!)}
                </Text>
              </Shimmer_PlaceHolder>
            </View>
          </View>
        </View>
        <View style={styles.alignment}>
          <Shimmer_PlaceHolder
            visible={canViewVendorInvoiceData}
            shimmerStyle={styles.descriptionShimmerStyle}
            shimmerColors={[
              colors.containerColor.color,
              colors.cardBackgrounds.darkgrey70opacity,
            ]}
          >
            <Text style={[styles.fontStyle, styles.invoiceNumber]}>
              {Strings.DESCRIPTION}
            </Text>
          </Shimmer_PlaceHolder>
          <Shimmer_PlaceHolder
            visible={canViewVendorInvoiceData}
            shimmerStyle={styles.descriptioninputShimmerStyle}
            shimmerColors={[
              colors.containerColor.color,
              colors.cardBackgrounds.darkgrey70opacity,
            ]}
          >
            <Text style={[styles.valueFontStyle, styles.valueColors]}>
              You have purchased electrical items for John’s house
            </Text>
          </Shimmer_PlaceHolder>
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
  companyShimmerStyle: {
    borderRadius: 10,
    height: hp('3%'),
    marginBottom: 30,
    width: wp('50%'),
  },
  invoiceShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 10,
    width: wp('20%'),
  },
  invoiceinputShimmerStyle: {
    borderRadius: 10,
    height: hp('2.5%'),
    marginBottom: 10,
    width: wp('48%'),
  },
  amountShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 10,
    width: wp('15%'),
  },
  descriptionShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 10,
    width: wp('18%'),
  },
  dateShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 10,
    width: wp('12%'),
  },
  dueShimmerStyle: {
    borderRadius: 10,
    height: hp('1%'),
    marginBottom: 10,
    width: wp('15%'),
  },
  amountinputShimmerStyle: {
    borderRadius: 10,
    height: hp('2.5%'),
    marginBottom: 10,
    width: wp('15%'),
  },
  dueinputShimmerStyle: {
    borderRadius: 10,
    height: hp('2.5%'),
    marginBottom: 10,
    width: wp('20%'),
  },
  dateinputShimmerStyle: {
    borderRadius: 10,
    height: hp('2.5%'),
    marginBottom: 10,
    width: wp('23%'),
  },
  descriptioninputShimmerStyle: {
    borderRadius: 10,
    height: hp('2.5%'),
    marginBottom: 10,
    width: wp('78%'),
  },
});
