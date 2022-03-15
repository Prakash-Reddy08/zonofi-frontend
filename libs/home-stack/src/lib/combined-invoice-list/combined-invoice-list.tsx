import {
  colors,
  fontConfig,
  HeadingTabs,
  ZCard,
  ListItem,
} from '@zonofi/design-system';
import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Strings, formatDate } from '@zonofi/helpers';
import {
  getCustomerInvite,
  store,
  useLazyGetInvoiceDetailsBySellerQuery,
  Invoice,
  useLazyGetInvoiceBySellerQuery,
  SellerInvoice,
} from '@zonofi/store';
import _ from 'lodash';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface CombinedInvoiceListProps {
  // navigateToInvoiceScreen: (invoiceId: string) => void;
}

const getStatusByType = (Type: string) => {
  let status = '';
  switch (Type) {
    case 'overdue': {
      status = 'OD';
      break;
    }
    case 'due': {
      status = 'D';
      break;
    }
    case 'new': {
      status = 'N';
      break;
    }
    default: {
      break;
    }
  }
  return status;
};

interface HeadingTabsProps {
  tabName: string;
  selected: boolean;
  badge: boolean;
}

export const CombinedInvoiceList: React.FC<CombinedInvoiceListProps> = (
  {
    // navigateToInvoiceScreen,
  }
) => {
  const [headings, setHeadings] = useState<HeadingTabsProps[]>([
    {
      tabName: 'all',
      selected: true,
      badge: false,
    },
    {
      tabName: 'overdue',
      selected: false,
      badge: false,
    },
    {
      tabName: 'due',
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
  const [type, setType] = useState('all');
  const [sellerData, setSellerData] = useState<SellerInvoice[]>();

  const [getSellerRequest, getSellerResponse] =
    useLazyGetInvoiceBySellerQuery();

  useEffect(() => {
    if (!getSellerResponse.isUninitialized && getSellerResponse.isSuccess) {
      setSellerData(getSellerResponse?.data?.invoices);
    }
  }, [getSellerResponse]);

  useEffect(() => {
    if (
      type &&
      custInviteData.buyer?.workspaceId &&
      custInviteData.seller?.workspaceId
    ) {
      getSellerRequest({
        pageNo: 1,
        pageSize: 20,
        invoiceStatus: getStatusByType(type),
        buyerWorkspaceId: custInviteData.buyer?.workspaceId,
      });
    }
  }, [type]);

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
      <HeadingTabs headings={headings} switchTabs={changeTabs} />
      {sellerData &&
        sellerData.map((value, index) => {
          return (
            <ListItem
              key={index}
              date={value?.sellerWorksapce.spaceName}
              amount={
                Strings.RUPEE_SIGN + Number(value?.outstandingAmount).toFixed(2)
              }
              due={value?.latestDueDate ? formatDate(value?.latestDueDate) : ''}
              zcoins={
                value?.latestDueDate
                  ? `Due ${formatDate(value?.latestDueDate)}`
                  : ''
              }
              // amountStyle={{
              //   color: value.outstandingAmount
              //     ? colors.zonoRed.color2
              //     : colors.zonoWhite.opacity80,
              // }}
              // navigateToInvoiceScreen={(invoiceId) => {
              //   navigateToInvoiceScreen(invoiceId);
              // }}
              invoiceId={value?.sellerWorksapce.id}
              navigateToInvoiceScreen={() => void {}}
            />
          );
        })}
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
