import {
  colors,
  fontConfig,
  HeadingTabs,
  ListItem,
  ZCard,
} from '@zonofi/design-system';
import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  FlatList,
} from 'react-native';
import { ROUTES, Strings } from '@zonofi/helpers';
import {
  Invoice,
  useGetInvoiceDetailsBySellerQuery,
  useLazyGetInvoiceDetailsBySellerQuery,
} from '@zonofi/store';
import _ from 'lodash';
import { BottomNavigation } from 'react-native-paper';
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
  console.warn(type);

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
      {getInvoiceResponse?.data?.invoices && (
        <FlatList
          data={getInvoiceResponse?.data?.invoices}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </ZCard>
  );
};

//@ts-ignore
const renderItem = ({ item }) => (
  <Item invoiceDate={item.invoiceDate}
   invoiceAmount={item.invoiceAmount}
   dueDate = {item.dueDate} />
);

//@ts-ignore
const Item = ({ invoiceDate, invoiceAmount, dueDate }) => (
  <>
    <TouchableOpacity>
      <View style={{ flexDirection: 'row', paddingVertical: hp('1%') }}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.leftUpperStyle]}>{formatDate(invoiceDate)}</Text>
          <Text style={[styles.leftLowerStyle]}>
            { `Due ${ formatDate(dueDate)}` }
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.rightUpperStyle]}>
            {Strings.RUPEE_SIGN + Number(invoiceAmount).toFixed(2)}
          </Text>
          <Text style={[styles.rightLowerStyle]}>
            {Number(invoiceAmount).toFixed(2)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
    <View style={styles.HDivider} />
  </>
);

const styles = StyleSheet.create({
  cardStyle: {
    backgroundColor: colors.cardBackgrounds.grey,
    marginVertical: hp('3%'),
    width: wp('90%'),
    flex: 1,
  },
  leftUpperStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 16,
    color: colors.zonoWhite.opacity80,
    paddingRight: wp('2%'),
  },
  leftLowerStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoGrey.opacity80,
    paddingRight: wp('2%'),
  },
  rightUpperStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 16,
    color: colors.zonoRed.color2,
    textAlign: 'right',
  },
  rightLowerStyle: {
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
