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
  latestViewedDate
} from '@zonofi/store';
import _ from 'lodash';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { config } from 'localforage';
// import {latestViewedDate, store, updateLastViewedDate} from '@zonofi/store';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface InvoiceListProps {
  navigateToInvoiceScreen: (invoiceId: string) => void;
  // latestDataViewed?:boolean;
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
  // const lastViewed = latestViewedDate(store.getState());
  // console.log(lastViewed)
  let lastViewed = new Date("2022-02-22");
  let latestViewed = new Date("2022-02-24");
  // console.log(formatDate(lastViewed))
  const configDate = 7;
  const [redDot, setRedDot]= useState(false)
  const custInviteData = getCustomerInvite(store.getState());
  const [firstDate,setFirstdate] = useState<Date>();
  const tabs = [...headings];
  const [type, setType] = useState('unpaid');
  const [invoiceData, setInvoiceData] = useState<Invoice[]>();
  
  const [getInvoiceRequest, getInvoiceResponse] =
    useLazyGetInvoiceDetailsBySellerQuery();
  useEffect(() => {
    if (getInvoiceResponse?.isSuccess && getInvoiceResponse?.data) {
      setInvoiceData(getInvoiceResponse?.data?.invoices);
      // console.log(formatDate(getInvoiceResponse?.data?.invoices[0]?.invoiceDate))
      setFirstdate(getInvoiceResponse?.data?.invoices[0]?.invoiceDate)
    }
  }, [getInvoiceResponse]);
  // const diff =formatDate(firstDate-lastViewed);
  // const diffDays = (date, otherDate) => Math.ceil(Math.abs(date - otherDate) / (1000 * 60 * 60 * 24));
  // diffDays(firstDate,lastViewed);
  const diff = latestViewed.getDate() - lastViewed.getDate();
  console.log(diff)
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

  const changeTabs = (selectedValue: string) => {
    // if (selectedValue=='N'){
      if (diff > 0 && diff < configDate){
        console.log('done')
        setRedDot(true)
      }
      else{
        setRedDot(false)
      }
    // }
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
      <HeadingTabs headings={headings} switchTabs={changeTabs} canViewRedDot={redDot}/>
      {invoiceData &&
        invoiceData.map((value, index) => {
          return (
            <ListItem
              key={index}
              date={formatDate(value?.invoiceDate)}
              amount={
                Strings.RUPEE_SIGN + Number(value?.invoiceAmount).toFixed(2)
              }
              due={value?.dueDate ? `Due ${formatDate(value?.dueDate)}` : ''}
              zcoins={Number(value.invoiceAmount.toString()).toFixed(0)}
              amountStyle={{
                color: value.invoiceAmount
                  ? colors.zonoRed.color2
                  : colors.zonoWhite.opacity80,
              }}
              navigateToInvoiceScreen={(invoiceId) => {
                navigateToInvoiceScreen(invoiceId);
              }}
              invoiceId={value?.id}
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
function newDate(arg0: string) {
  throw new Error('Function not implemented.');
}

