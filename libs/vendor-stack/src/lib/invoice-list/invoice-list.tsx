import { colors, HeadingTabs, ListItem, ZCard } from '@zonofi/design-system';
import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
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

export const InvoiceList: React.FC<InvoiceListProps> = ({}) => {
  const [headings, setHeadings] = useState([
    {
      tabName: 'unpaid',
      selected: true,
    },
    {
      tabName: 'paid',
    },
    {
      tabName: 'new',
      badge: true,
    },
  ]);

  const tabs = [...headings];
  const [type, setType] = useState('unpaid');

  //   const{data, isLoading, isFetching, error}
  //   = useGetInvoiceDetailsBySellerQuery({
  //     pageNo: 1,
  //     pageSize: 20,
  //     status: getStatusByType(type),
  //     buyerWorkspaceId:  getWorkSpaceIdByType(type),
  //     sellerWorkspaceId: '7d78bdce-7eca-4794-b483-3cc913d8903a'
  // });
  // console.warn(data, error)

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
      if (value.badge && value.tabName === selectedValue) {
        value.badge = false;
      }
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
                leftUpper={new Date(value?.createdDate).toUTCString()}
                rightUpper={Strings.RUPEE_SIGN + value?.invoiceAmount}
                leftLower={value.invoiceAmount.toString()}
                rightLower={value.invoiceAmount.toString()}
                rightUpperStyle={{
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
    marginVertical: hp('3%'),
    width: wp('30%'),
  },
});
