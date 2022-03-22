import {
  colors,
  fontConfig,
  HeadingTabs,
  ZCard,
  ListItem,
  Shimmer_PlaceHolder,
} from '@zonofi/design-system';
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  FlatList,
  VirtualizedList,
} from 'react-native';
import { Strings, formatDate } from '@zonofi/helpers';
import { Invoice, SellerInvoice } from '@zonofi/store';
import _ from 'lodash';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { InvoiceListVariants } from '../invoice-list-card/invoice-list-card';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface InvoiceListProps {
  navigateToListItem: (id: string) => void;
  canView:boolean;
  headings: {
    tabName: string;
    selected: boolean;
    badge: boolean;
  }[];
  changeTabs: (selectedValue: string) => void;
  info:
    | {
        variant: InvoiceListVariants.invoice_details;
        data: Invoice[] | undefined;
      }
    | {
        variant: InvoiceListVariants.by_seller;
        data: SellerInvoice[] | undefined;
      }
    | { variant: string; data: never[] };
}

export const InvoiceList: React.FC<InvoiceListProps> = ({
  navigateToListItem,
  headings,
  changeTabs,
  info,
  canView,
}) => {
  //@ts-ignore
  const renderInvoiceItem = ({ item }) => (
    <ListItem
      canView={canView}
      mainInfo={formatDate(item?.invoiceDate)}
      amount={Strings.RUPEE_SIGN + Number(item?.invoiceAmount).toFixed(2)}
      due={item?.dueDate ? `Due ${formatDate(item?.dueDate)}` : ''}
      extra={Number(item?.invoiceAmount.toString()).toFixed(0)}
      id={item?.id}
      navigateToListItem={(id) => navigateToListItem(id)}
    />
  );

  //@ts-ignore
  const renderSellerItem = ({ item }) => (
    <ListItem
      canView={canView}
      mainInfo={item?.sellerWorksapce.spaceName}
      amount={Strings.RUPEE_SIGN + Number(item?.outstandingAmount).toFixed(2)}
      due={item?.latestDueDate ? formatDate(item?.latestDueDate) : ''}
      extra={
        item?.latestDueDate ? `Due ${formatDate(item?.latestDueDate)}` : ''
      }
      id={item?.sellerWorksapce.id}
      navigateToListItem={(id) => navigateToListItem(id)}
    />
  );

  return (
    <ZCard style={styles.cardStyle}>
      <HeadingTabs headings={headings} switchTabs={changeTabs} canViewTab={canView} />
      {info.variant === InvoiceListVariants.invoice_details ? (
        <FlatList
          showsVerticalScrollIndicator={true}
          scrollEnabled={true}
          data={info.data}
          renderItem={renderInvoiceItem}
          keyExtractor={(item) => item.id}
        />
      ) : info.variant === InvoiceListVariants.by_seller ? (
        <FlatList
          showsVerticalScrollIndicator={true}
          scrollEnabled={true}
          data={info.data}
          renderItem={renderSellerItem}
          keyExtractor={(item) => item.sellerWorksapce.id}
        />
      ) : (
        <View />
      )}
    </ZCard>
  );
};

const styles = StyleSheet.create({
  cardStyle: {
    backgroundColor: colors.cardBackgrounds.grey,
    marginHorizontal: wp('2%'),
    marginTop: hp('3%'),
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('3%'),
    marginBottom: hp('15%'),
    borderRadius: 10,
    borderColor: 'transparent',
    width: wp('90%'),
  },
  invoiceItemStyle: { flexDirection: 'row', paddingVertical: hp('1%') },
  columnStyle: { flex: 1 },
  invoiceDateStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 16,
    color: colors.zonoWhite.opacity80,
    paddingRight: wp('2%'),
  },
  invoiceDueStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoGrey.opacity80,
    paddingRight: wp('2%'),
  },
  invoiceAmountStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 16,
    color: colors.zonoRed.color2,
    textAlign: 'right',
  },
  invoiceZcoinsStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoWhite.opacity60,
    textAlign: 'right',
  },
  HDivider: {
    backgroundColor: colors.zonoWhite.opacity5,
    width: '100%',
    marginVertical: hp('1%'),
    height: 1,
  },
  shimmerStyle: {
    borderRadius: 6,
    width: wp('83.5%'),
    height: hp('5%'),
    marginBottom: 5,
  },
  subshimmerStyle: {
    borderRadius: 6,
    width: wp('83.5%'),
    height: hp('2%'),
    marginBottom: 5,
  },
});
