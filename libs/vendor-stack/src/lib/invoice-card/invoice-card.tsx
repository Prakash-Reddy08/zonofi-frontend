import {
  ZCard,
  GradientText,
  colors,
  fontConfig,
  ShimmerPlaceHolder,
  SvgAsset,
} from '@zonofi/design-system';
import { Strings, formatDate, currencyFormat } from '@zonofi/helpers';
import React, { useEffect, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import {
  getCustomerInvite,
  Invoice,
  InvoiceStatusCode,
  PaymentDetails,
  store,
  useLazyGetInvoiceByIdQuery,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';
import { useDispatch } from 'react-redux';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface InvoiceCardProps {
  invoiceId?: string;
}

export const InvoiceCard: React.FC<InvoiceCardProps> = ({ invoiceId }) => {
  const [getInvoiceRequest, getInvoiceResponse] = useLazyGetInvoiceByIdQuery();
  const [invoiceData, setInvoiceData] = useState<Invoice>();
  const custInviteData = getCustomerInvite(store.getState());
  const [getWorkSpaceData, workSpaceDetails] =
    useLazyGetWorkSpaceDetailsByIdQuery();

  useEffect(() => {
    if (custInviteData.seller?.workspaceId) {
      getWorkSpaceData(custInviteData.seller.workspaceId);
    }
  }, [custInviteData.seller?.workspaceId]);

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
    }
  }, [getInvoiceResponse]);

  const addTag = (status?: string) => {
    let tag = { color: '', text: '' };
    if (status === InvoiceStatusCode.partiallyPaid) {
      tag = {
        color: colors.tagColor.purple,
        text: Strings.PARTIALLY_PAID,
      };
    } else if (status === InvoiceStatusCode.paid) {
      tag = { color: colors.tagColor.purple, text: Strings.PAID };
    }
    return tag;
  };

  const invoiceElement = (
    heading: string,
    shimmerWidthHeading: number,
    data?: string,
    shimmerWidthData?: number,
    tag?: {
      color: string;
      text: string;
    }
  ) => {
    return (
      <View style={styles.elementStyle}>
        <ShimmerPlaceHolder
          visible={canViewVendorInvoiceData}
          shimmerStyle={[
            styles.headingShimmerStyle,
            {
              width: shimmerWidthHeading,
            },
          ]}
        >
          <Text style={styles.headingFontStyle}>{heading}</Text>
        </ShimmerPlaceHolder>
        <ShimmerPlaceHolder
          visible={canViewVendorInvoiceData}
          shimmerStyle={[
            styles.dataShimmerStyle,
            {
              width: shimmerWidthData,
            },
          ]}
        >
          <View style={styles.row}>
            <Text style={styles.dataFontStyle}>{data} </Text>
            {!_.isUndefined(tag) && (
              <View
                style={[
                  {
                    backgroundColor: tag.color,
                    paddingHorizontal: wp(3),
                  },
                  styles.tagStyle,
                ]}
              >
                <Text style={styles.tagTextStyle}>{tag.text}</Text>
              </View>
            )}
          </View>
        </ShimmerPlaceHolder>
      </View>
    );
  };

  const invoiceDetails = () => {
    return (
      <View>
        <View style={styles.row}>
          <View style={styles.elementContainer}>
            {invoiceElement(
              Strings.INVOICE_NUMBER,
              20,
              invoiceData?.docNumber,
              48,
              addTag(invoiceData?.invoiceStatus)
            )}
            {invoiceElement(
              Strings.AMOUNT,
              15,
              currencyFormat.format(invoiceData?.invoiceAmount!),
              15
            )}
          </View>
          <View>
            {invoiceElement(
              Strings.DATE,
              12,
              formatDate(invoiceData?.invoiceDate!),
              23
            )}
            {invoiceElement(
              Strings.DUE_DATE,
              15,
              formatDate(invoiceData?.dueDate!),
              20
            )}
          </View>
        </View>
        {!InvoiceStatusCode.paid ||
          (!InvoiceStatusCode.partiallyPaid &&
            invoiceElement(
              Strings.DESCRIPTION,
              18,
              'You have purchased electrical items for John’s house',
              78
            ))}
      </View>
    );
  };

  switch (invoiceData?.invoiceStatus) {
    case InvoiceStatusCode.paid:
    case InvoiceStatusCode.partiallyPaid:
      return (
        <ZCard style={styles.cardStyle}>
          <View style={styles.companyContainer}>
            <ShimmerPlaceHolder
              visible={canViewVendorInvoiceData}
              shimmerStyle={styles.companyShimmerStyle}
            >
              <GradientText text={workSpaceDetails.data?.spaceName} />
            </ShimmerPlaceHolder>
            {/* <SvgAsset SVGComponent={''} height={0} width={0}/> */}
          </View>
          <View style={styles.HDividerCard} />
          {invoiceDetails()}
          <View style={styles.HDividerCard} />
          <View style={styles.historyHeadingContainer}>
            <Text style={styles.historyHeading}>{Strings.PAYMENT_HISTORY}</Text>
          </View>
        </ZCard>
      );
    default:
      return (
        <View style={styles.defaultContainer}>
          <ShimmerPlaceHolder
            visible={canViewVendorInvoiceData}
            shimmerStyle={styles.companyShimmerStyle}
          >
            <GradientText text={workSpaceDetails.data?.spaceName} />
          </ShimmerPlaceHolder>
          <View style={styles.HDivider} />
          {invoiceDetails()}
        </View>
      );
  }
};

const styles = StyleSheet.create({
  defaultContainer: { width: wp(90) },
  cardStyle: {
    width: wp(95),
    backgroundColor: colors.cardBackgrounds.grey,
    borderRadius: 10,
    paddingHorizontal: wp(5),
    paddingVertical: hp(3),
  },
  companyContainer: {
    flexDirection: 'row',
    width: wp(80),
    justifyContent: 'space-between',
  },
  companyShimmerStyle: {
    borderRadius: 10,
    height: hp('3%'),
    marginBottom: hp(2),
    width: wp('50%'),
  },
  HDivider: {
    backgroundColor: colors.darkGreyBorderColor.color,
    width: wp('90%'),
    marginTop: hp(2),
    marginBottom: hp(3),
    height: 1,
  },
  HDividerCard: {
    backgroundColor: colors.darkGreyBorderColor.color,
    width: wp(85),
    marginTop: hp(2),
    marginBottom: hp(3),
    height: 1,
  },
  row: { flexDirection: 'row' },
  elementContainer: { width: wp(50) },
  elementStyle: { paddingBottom: hp(3) },
  headingShimmerStyle: { borderRadius: 10, height: hp(1), marginBottom: hp(1) },
  headingFontStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.headingColor.color,
  },
  dataShimmerStyle: { borderRadius: 10, height: hp(2.5), marginBottom: hp(2) },
  dataFontStyle: {
    fontSize: 16,
    fontFamily: fontConfig.default.RupeeForadianRegular.fontFamily,
    fontWeight: fontConfig.default.RupeeForadianRegular.fontWeight,
    color: colors.zonoWhite.color,
  },
  tagStyle: {
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagTextStyle: {
    color: colors.zonoWhite.color,
    fontSize: 10,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    lineHeight: 13,
  },
  historyHeadingContainer: {
    backgroundColor: colors.cardBackgrounds.darkgrey,
    borderRadius: 6,
    justifyContent: 'center',
    height: hp(5),
  },
  historyHeading: {
    fontSize: 16,
    fontFamily: fontConfig.default.RupeeForadianRegular.fontFamily,
    fontWeight: fontConfig.default.RupeeForadianRegular.fontWeight,
    color: colors.zonoWhite.color,
    textAlign: 'center',
  },
});
