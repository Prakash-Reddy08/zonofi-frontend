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
  const [isLoading, setIsLoading] = useState(false);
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
  const [canViewVendorInvoiceData, setCanViewVendorInvoiceData] =
    useState(false);

  const [getInvoiceRequest, getInvoiceResponse] =
    useLazyGetInvoiceDetailsBySellerQuery();

  useEffect(() => {
    if (getInvoiceResponse?.isSuccess && getInvoiceResponse?.data) {
      setInvoiceData(getInvoiceResponse?.data?.invoices);
    }
  }, [getInvoiceResponse]);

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
        buyerWorkspaceId: custInviteData.buyer?.workspaceId!,
        sellerWorkspaceId: custInviteData.seller?.workspaceId!,
      });
    }
  }, [type]);

  useEffect(() => {
    if (!_.isEmpty(invoiceData)) {
      setTimeout(() => {
        setCanViewVendorInvoiceData(true);
      }, 400);
    }
  }, [invoiceData]);

  const changeTabs = (selectedValue: string) => {
    setType(selectedValue);
    tabs?.map((value, index) => {
      value.tabName === selectedValue
        ? (value.selected = true)
        : (value.selected = false);
    });
    setHeadings(tabs);
  };

  return (
    <ZCard style={styles.cardStyle}>
      <HeadingTabs
        canViewTab={canViewVendorInvoiceData}
        headings={headings}
        switchTabs={changeTabs}
      />
      {invoiceData && (
        <View style={{ flex: 1, height: 100 }}>
          <FlatList
            contentContainerStyle={{ height: hp(37) }}
            ref={flatListRef}
            onContentSizeChange={() => flatListRef?.current?.scrollToEnd()}
            data={invoiceData}
            renderItem={({ item }) => (
              <ListItem
                canView={canViewVendorInvoiceData}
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
