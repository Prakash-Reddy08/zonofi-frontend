import {
  colors,
  fontConfig,
  HeadingTabs,
  ZCard,
  ListItem,
} from '@zonofi/design-system';
import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, FlatList, VirtualizedList } from 'react-native';
import { Strings, formatDate } from '@zonofi/helpers';
import {
  getCustomerInvite,
  store,
  useLazyGetInvoiceDetailsBySellerQuery,
  Invoice,
} from '@zonofi/store';
import _ from 'lodash';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface InvoiceListProps {
  navigateToInvoiceScreen: (invoiceId: string) => void;
}

const getStatusByType = (Type: string) => {
  let status = '';
  switch (Type) {
    case 'unpaid': {
      status = 'UD';
      break;
    }
    case 'paid': {
      status = 'PD';
      break;
    }
    default: {
      status = 'N';
      break;
    }
  }
  return status;
};

export interface HeadingTabsProps {
  tabName: string;
  selected: boolean;
  badge: boolean;
}

export const InvoiceList: React.FC<InvoiceListProps> = ({
  navigateToInvoiceScreen,
}) => {
  const [pageNo, setPageNo] = useState(1);
  const flatListRef = useRef<FlatList>(null);
  const [stopFetching, setStopFetching] = useState(false);
  const [headings, setHeadings] = useState<HeadingTabsProps[]>([
    {
      tabName: 'unpaid',
      selected: true,
      badge: false,
    },
    {
      tabName: 'paid',
      selected: false,
      badge: false,
    },
    {
      tabName: 'new',
      selected: false,
      badge: true,
    },
  ]);

  const custInviteData = getCustomerInvite(store.getState());

  const tabs = [...headings];
  const [type, setType] = useState('unpaid');
  const [invoiceData, setInvoiceData] = useState<Invoice[]>();

  const [getInvoiceRequest, getInvoiceResponse] =
    useLazyGetInvoiceDetailsBySellerQuery();

  useEffect(() => {
    if (
      type &&
      custInviteData.buyer?.workspaceId &&
      custInviteData.seller?.workspaceId
    ) {
      getInvoiceRequest({
        pageNo: 1,
        pageSize: 20,
        invoiceStatus: getStatusByType(type),
        buyerWorkspaceId: custInviteData.buyer?.workspaceId,
        sellerWorkspaceId: custInviteData.seller?.workspaceId,
      });
    }
  }, [type]);

  useEffect(() => {
    if (!getInvoiceResponse.isUninitialized && getInvoiceResponse.isSuccess) {
      setInvoiceData(getInvoiceResponse?.data?.invoices);
      if (invoiceData) {
        setInvoiceData([...invoiceData, ...getInvoiceResponse?.data?.invoices]);
      } else if (!_.isEmpty(getInvoiceResponse?.data?.invoices)) {
        setInvoiceData(getInvoiceResponse?.data?.invoices);
      }
    }
  }, [getInvoiceResponse]);

  const changeTabs = (selectedValue: string) => {
    setType(selectedValue);
    if(selectedValue && !_.isEmpty(getInvoiceResponse?.data?.invoices)){
      onPagination();
      setInvoiceData(getInvoiceResponse?.data?.invoices)
    }
    tabs?.map((value, index) => {
      value.tabName === selectedValue
        ? (value.selected = true)
        : (value.selected = false);
    });
    setHeadings(tabs);
  };

  useEffect(() => {
    onPagination();
  }, [
    pageNo,
    custInviteData.buyer?.workspaceId,
    custInviteData.seller?.workspaceId,
    type,
  ]);

  const onPagination = () => {
    getInvoiceRequest({
      pageNo: pageNo,
      pageSize: 20,
      invoiceStatus: getStatusByType(type),
      buyerWorkspaceId: custInviteData.buyer?.workspaceId,
      sellerWorkspaceId: custInviteData.seller?.workspaceId,
    });
  };

  return (
    <ZCard style={styles.cardStyle}>
      <HeadingTabs headings={headings} switchTabs={changeTabs} />
      {invoiceData && (
        <View style={{ flex: 1, height: 100 }}>
          <FlatList
            contentContainerStyle={{ height: hp(37) }}
            ref={flatListRef}
            onContentSizeChange={() => flatListRef?.current?.scrollToEnd()}
            data={invoiceData}
            renderItem={({ item }) => (
              <ListItem
                date={formatDate(item.invoiceDate)}
                amount={
                  Strings.RUPEE_SIGN + Number(item?.invoiceAmount).toFixed(2)
                }
                due={item?.dueDate ? `Due ${formatDate(item?.dueDate)}` : ''}
                zcoins={Number(item.invoiceAmount.toString()).toFixed(0)}
                invoiceId={item?.id}
                amountStyle={{
                  color: item.invoiceAmount
                    ? colors.zonoRed.color2
                    : colors.zonoWhite.opacity80,
                }}
                navigateToInvoiceScreen={(invoiceId) => {
                  navigateToInvoiceScreen(invoiceId);
                }}
                {...item}
              />
            )}
            keyExtractor={(item) => item.id}
            // onEndReachedThreshold={0.6}
            initialNumToRender={20}
            onEndReached={() => {
              // onPagination();
              setPageNo(pageNo + 1);
            }}
            maxToRenderPerBatch={20}
            keyboardShouldPersistTaps="always"
            numColumns={1}
          />
        </View>

        // invoiceData.map((value, index) => {
        // return (
        // <ListItem
        // data={value}
        //   key={index}
        //   date={formatDate(value?.invoiceDate)}
        //   amount={
        //     Strings.RUPEE_SIGN + Number(value?.invoiceAmount).toFixed(2)
        //   }
        //   due={value?.dueDate ? `Due ${formatDate(value?.dueDate)}` : ''}
        //   zcoins={Number(value.invoiceAmount.toString()).toFixed(0)}
        //   amountStyle={{
        //     color: value.invoiceAmount
        //       ? colors.zonoRed.color2
        //       : colors.zonoWhite.opacity80,
        //   }}
        //   navigateToInvoiceScreen={(invoiceId) => {
        //     navigateToInvoiceScreen(invoiceId);
        //   }}
        //   invoiceId={value?.id}
        // />
        // );
        // })
      )}
    </ZCard>
  );
};

const styles = StyleSheet.create({
  cardStyle: {
    backgroundColor: colors.cardBackgrounds.grey,
    marginHorizontal: wp('2%'),
    marginVertical: hp('3%'),
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('3%'),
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
});
