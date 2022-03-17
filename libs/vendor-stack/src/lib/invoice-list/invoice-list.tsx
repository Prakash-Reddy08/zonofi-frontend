import {
  colors,
  fontConfig,
  HeadingTabs,
  ZCard,
  ListItem,
  Shimmer_PlaceHolder,
  ListInvoiceItem,
  // listItemVariant,
} from '@zonofi/design-system';
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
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
// import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder'
// import LinearGradient from 'react-native-linear-gradient';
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
// const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient)
export const InvoiceList: React.FC<InvoiceListProps> = ({
  navigateToInvoiceScreen,
}) => {
  // Handle animation
  // const headingsRef = React.createRef()
  // const firstLineRef = React.createRef()

  // React.useEffect(() => {
  //   const facebookAnimated = Animated.stagger(
  //     400,
  //     [
  //       firstLineRef.current.getAnimated(),
  //     ]
  //   );
  //   Animated.loop(facebookAnimated).start();
  // }, [])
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
  const [canViewVendorInvoiceData, setCanViewVendorInvoiceData] =useState(false);
  // const [invoiceData, setInvoiceData] = useState<Invoice[]>([

  //   {

  //     invoiceDate: '29mar2022',

  //     invoiceAmount: 5000,

  //     dueDate: '30mar2022',

  //   },

  //   {

  //     invoiceDate: '29mar2022',

  //     invoiceAmount: 5000,

  //     dueDate: '30mar2022',

  //   },

  //   {

  //     invoiceDate: '29mar2022',

  //     invoiceAmount: 5000,

  //     dueDate: '30mar2022',

  //   },

  // ]);
  //
  const [getInvoiceRequest, getInvoiceResponse] =
    useLazyGetInvoiceDetailsBySellerQuery();

  useEffect(() => {
    if (getInvoiceResponse?.isSuccess && getInvoiceResponse?.data) {
      setInvoiceData(getInvoiceResponse?.data?.invoices);
      setCanViewVendorInvoiceData(true);
    }
  }, [getInvoiceResponse]);

  useEffect(() => {
    if (
      type &&
      custInviteData.buyer?.workspaceId &&
      custInviteData.seller?.workspaceId
    ) {
      setTimeout(() => {
        getInvoiceRequest({
          pageNo: 1,
          pageSize: 20,
          invoiceStatus: getStatusByType(type),
          buyerWorkspaceId: custInviteData.buyer?.workspaceId!,
          sellerWorkspaceId: custInviteData.seller?.workspaceId!,
        });
      }, 4000);
    }
  }, [type]);
  //   useEffect(() => {
  //     if (getInvoiceResponse.data && getInvoiceResponse.isSuccess) {
  //       setCanViewVendorInvoiceData(true);
  //     }
  //   }, [getInvoiceResponse]);
  // console.log(getInvoiceResponse.data);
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
      <Shimmer_PlaceHolder
        shimmerColors={[
          colors.containerColor.color,
          colors.cardBackgrounds.darkgrey70opacity,
        ]}
        visible={canViewVendorInvoiceData}
        shimmerStyle={{borderRadius:10,height:hp('1.5%'),margin:hp('2%'),width:wp('12%')}}
      >
      <HeadingTabs headings={headings} switchTabs={changeTabs} />
      </Shimmer_PlaceHolder>

      {invoiceData &&
        invoiceData.map((value, index) => {
          // return canViewVendorInvoiceData ? (
          //   <ListItem
          //     canView={canViewVendorInvoiceData}
          //     // variant={listItemVariant.shimmer_effect}
          //     key={index}
          //     // date={value?.invoiceDate}
          //     date={formatDate(value?.invoiceDate)}
          //     amount={
          //       Strings.RUPEE_SIGN + Number(value?.invoiceAmount).toFixed(2)
          //     }
          //     // due={value?.dueDate ? `Due ${value?.dueDate}` : ''}
          //     due={value?.dueDate ? `Due ${formatDate(value?.dueDate)}` : ''}
          //     zcoins={Number(value.invoiceAmount.toString()).toFixed(0)}
          //     amountStyle={{
          //       color: value.invoiceAmount
          //         ? colors.zonoRed.color2
          //         : colors.zonoWhite.opacity80,
          //     }}
          //     navigateToInvoiceScreen={(invoiceId) => {
          //       navigateToInvoiceScreen(invoiceId);
          //     }}
          //     invoiceId={value?.id}
          //   />
          // ) : (
            // <Shimmer_PlaceHolder
            //   shimmerColors={[
            //     colors.containerColor.color,
            //     colors.cardBackgrounds.darkgrey70opacity,
            //   ]}
            //   // visible={canViewVendorInvoiceData}
            // >
            return(
              // <Shimmer_PlaceHolder>
              canViewVendorInvoiceData ?
              <ListItem
                canView={canViewVendorInvoiceData}
                // variant={listItemVariant.shimmer_effect}
                key={index}
                // date={value?.invoiceDate}
                date={formatDate(value?.invoiceDate)}
                amount={
                  Strings.RUPEE_SIGN + Number(value?.invoiceAmount).toFixed(2)
                }
                // due={value?.dueDate ? `Due ${value?.dueDate}` : ''}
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
              /> : <ListInvoiceItem
                // variant={listItemVariant.shimmer_effect}
                key={index}
                // date={value?.invoiceDate}
                date={formatDate(value?.invoiceDate)}
                amount={
                  Strings.RUPEE_SIGN + Number(value?.invoiceAmount).toFixed(2)
                }
                // due={value?.dueDate ? `Due ${value?.dueDate}` : ''}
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
                  
             
            )
          
          // );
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
