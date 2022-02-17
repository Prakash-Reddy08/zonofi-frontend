import {
  colors,
  fontConfig,
  HeadingTabs,
  ZCard,
  ListItem,
} from '@zonofi/design-system';
import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Strings } from '@zonofi/helpers';
import { useLazyGetInvoiceDetailsBySellerQuery } from '@zonofi/store';
import _ from 'lodash';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface InvoiceListProps {}

const getStatusByType = (Type: string) => {
  let status = '';
  switch (Type) {
    case 'unpaid': {
      status = 'P';
      break;
    }
    case 'paid': {
      status = 'PD';
      break;
    }
    default: {
      status = 'PP';
      break;
    }
  }
  return status;
};
const getWorkSpaceIdByType = (Type: string) => {
  let status = '';
  switch (Type) {
    case 'unpaid': {
      status = 'dd1c8978-919a-4faf-8780-a7f1a80d52c7';
      break;
    }
    case 'paid': {
      status = 'dd1c8978-919a-4faf-8780-a7f1a80d52c7';
      break;
    }
    default: {
      status = 'dd1c8978-919a-4faf-8780-a7f1a80d52c5';
      break;
    }
  }
  return status;
};

const formatDate = (inputDate: Date) => {
  var months: { [key: number]: string } = {
    0: 'Jan',
    1: 'Feb',
    2: 'Mar',
    3: 'Apr',
    4: 'May',
    5: 'Jun',
    6: 'Jul',
    7: 'Aug',
    8: 'Sep',
    9: 'Oct',
    10: 'Nov',
    11: 'Dec',
  };
  const d = new Date(inputDate);
  const year = d.getFullYear()?.toString()?.substring(2, 4);
  const date = d.getDate();
  const monthIndex = d.getMonth();
  const monthName = months[monthIndex];
  const formatted = `${date} ${monthName} ${year}`;
  return formatted.toString();
};

export interface HeadingTabsProps {
  tabName: string;
  selected: boolean;
  badge: boolean;
}

export const InvoiceList: React.FC<InvoiceListProps> = ({}) => {
  const [headings, setHeadings] = useState<HeadingTabsProps[]>([
    {
      tabName: 'unpaid',
      selected: false,
      badge: false,
    },
    {
      tabName: 'paid',
      selected: true,
      badge: false,
    },
    {
      tabName: 'new',
      selected: false,
      badge: true,
    },
  ]);

  const tabs = [...headings];
  const [type, setType] = useState('unpaid');

  const [getInvoiceRequest, getInvoiceResponse] =
    useLazyGetInvoiceDetailsBySellerQuery();

  useEffect(() => {
    if (type) {
      getInvoiceRequest({
        pageNo: 1,
        pageSize: 20,
        status: getStatusByType(type),
        buyerWorkspaceId: getWorkSpaceIdByType(type),
        sellerWorkspaceId: '7d78bdce-7eca-4794-b483-3cc913d8903a',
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
      {getInvoiceResponse?.data?.invoices &&
        getInvoiceResponse?.data?.invoices.map((value, index) => {
          return (
            <View key={index}>
              <ListItem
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
              />
            </View>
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
    flex: 1,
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
