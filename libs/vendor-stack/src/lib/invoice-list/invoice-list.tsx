import {
  colors,
  fontConfig,
  HeadingTabs,
  ZCard,
  ListItem,
} from '@zonofi/design-system';
import React, { Fragment } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import {
  Strings,
  formatDate,
  formatDueDays,
  currencyFormat,
  getZcoins,
  roundedCurrencyFormat,
  isNative,
} from '@zonofi/helpers';
import {
  Invoice,
  InvoiceStatus,
  InvoiceStatusCode,
  SellerInvoice,
  updateSellerWorkSpaceIdAndInviteId,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';
import _ from 'lodash';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { InvoiceListVariants } from '../invoice-list-card/invoice-list-card';
import { useDispatch } from 'react-redux';
// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import { InvoiceNoRecordsFoundCard } from '@zonofi/vendor-stack';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface InvoiceListProps {
  navigateToListItem: (id: string) => void;
  canView: boolean;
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
  pageNo?: number;
  type?: string;
  canViewNewNotifyTag?: boolean;
  extraLoading: boolean;
  viewHeadingTabs: boolean;
}

export const InvoiceList: React.FC<InvoiceListProps> = ({
  navigateToListItem,
  headings,
  changeTabs,
  info,
  canView,
  type,
  canViewNewNotifyTag,
  extraLoading,
  viewHeadingTabs,
}) => {
  const dispatch = useDispatch();
  const [getWorkSpaceData, workSpaceDetails] =
    useLazyGetWorkSpaceDetailsByIdQuery();
  //@ts-ignore
  const renderInvoiceItem = ({ item }) => (
    <ListItem
      canView={canView}
      mainInfo={formatDate(item?.invoiceDate)}
      amount={currencyFormat.format(getAmountByType(item, type))}
      amountStyle={{
        color: item?.invoiceAmount
          ? colors.zonoRed.color2
          : colors.zonoWhite.opacity80,
      }}
      due={
        type === InvoiceStatus.paid
          ? //TODO: should remove space
            item.invoiceStatus === InvoiceStatusCode.partiallyPaid
            ? `Due ${formatDate(item?.dueDate)}`
            : item?.paymentDate
            ? `Paid on ${formatDate(item?.paymentDate)}`
            : ''
          : formatDueDays(item?.dueDate)
      }
      extra={getZcoins(getAmountByType(item, type))}
      id={item?.id}
      triggerFunction={navigateToListItem}
      tag={
        type === InvoiceStatus.paid || type === InvoiceStatus.unpaid
          ? getTagPartiallyPaid(item.invoiceStatus)
          : undefined
      }
      amountTag={
        type === InvoiceStatus.paid || type === InvoiceStatus.unpaid
          ? //TODO: should remove space
            item.invoiceStatus === InvoiceStatusCode.partiallyPaid
            ? Strings.TOTAL_AMOUNT
            : undefined
          : undefined
      }
      extraIsZcoin={true}
      totalAmount={
        type === InvoiceStatus.paid || type === InvoiceStatus.unpaid
          ? //TODO: should remove space
            item.invoiceStatus === InvoiceStatusCode.partiallyPaid
            ? roundedCurrencyFormat.format(getAmountByType(item))
            : undefined
          : undefined
      }
    />
  );

  //@ts-ignore
  const renderSellerItem = ({ item }) => (
    <ListItem
      canView={canView}
      mainInfo={item?.sellerWorksapce.spaceName}
      amount={currencyFormat.format(item?.outstandingAmount)}
      due={
        isNative()
          ? item?.latestDueDate
            ? formatDate(item?.latestDueDate)
            : ''
          : getSellerLocation(item?.sellerWorksapce.id)
      }
      extra={isNative() ? formatDueDays(item?.latestDueDate) : ''}
      id={item?.sellerWorksapce.id}
      triggerFunction={(id) => {
        dispatch(
          updateSellerWorkSpaceIdAndInviteId({
            sellerWorkSpaceId: item?.sellerWorksapce.id,
            inviteId: item?.inviteId,
          })
        );
        navigateToListItem(id);
      }}
    />
  );

  const getAmountByType = (item: Invoice, Type?: string) => {
    let amountToDisplay = 0;
    switch (Type) {
      case InvoiceStatus.unpaid: {
        amountToDisplay = item.invoiceAmount - item.paidAmount;
        break;
      }
      case InvoiceStatus.paid: {
        amountToDisplay = item.paidAmount;
        break;
      }
      case InvoiceStatus.new: {
        amountToDisplay = item.invoiceAmount - item.paidAmount;
        break;
      }
      default: {
        amountToDisplay = item.invoiceAmount;
        break;
      }
    }
    return amountToDisplay;
  };

  const getTagPartiallyPaid = (status?: string) => {
    let tag = { color: '', text: '' };
    if (status === InvoiceStatusCode.partiallyPaid) {
      tag = {
        color: colors.tagColor.purple,
        text: Strings.PARTIALLY_PAID,
      };
    }
    return tag;
  };

  const getSellerLocation = (id: string) => {
    getWorkSpaceData(id);
    return workSpaceDetails.data?.businessDetails?.physicalAddress?.city;
  };

  return (
    <ZCard style={styles.cardStyle}>
      {info.variant === InvoiceListVariants.invoice_details ? (
        <Fragment>
          <HeadingTabs
            headings={headings}
            switchTabs={changeTabs}
            canViewTab={viewHeadingTabs}
            canViewNewNotifyTag={canViewNewNotifyTag}
          />
          {!_.isUndefined(info.data) && !_.isEmpty(info.data) ? (
            <View style={styles.listStyle}>
              <FlatList
                showsVerticalScrollIndicator={false}
                scrollEnabled={true}
                data={info.data}
                renderItem={renderInvoiceItem}
                keyExtractor={(item) => item.id}
                initialNumToRender={20}
                maxToRenderPerBatch={20}
                keyboardShouldPersistTaps="always"
                numColumns={1}
                ItemSeparatorComponent={() => <View style={styles.HDivider} />}
              />
              {extraLoading && (
                <ListItem
                  canView={false}
                  amount={'1'}
                  due={''}
                  extra={''}
                  id={''}
                  mainInfo={''}
                  triggerFunction={() => void {}}
                />
              )}
            </View>
          ) : (
            <InvoiceNoRecordsFoundCard type={type} />
          )}
        </Fragment>
      ) : info.variant === InvoiceListVariants.by_seller ? (
        <Fragment>
          {isNative() && (
            <HeadingTabs
              headings={headings}
              switchTabs={changeTabs}
              canViewTab={viewHeadingTabs}
              canViewNewNotifyTag={canViewNewNotifyTag}
            />
          )}
          <View style={styles.listStyle}>
            <FlatList
              showsVerticalScrollIndicator={false}
              scrollEnabled={true}
              data={info.data}
              renderItem={renderSellerItem}
              keyExtractor={(item) => item.sellerWorksapce.id}
              ItemSeparatorComponent={() => <View style={styles.HDivider} />}
            />
          </View>
        </Fragment>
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
    paddingHorizontal: wp('1%'),
    borderRadius: 10,
    borderColor: 'transparent',
    width: wp('90%'),
  },
  listStyle: { paddingHorizontal: wp(5) },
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
});
