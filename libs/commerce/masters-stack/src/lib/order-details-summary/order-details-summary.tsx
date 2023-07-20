import { CreateOrderResponse } from '@zonofi/seller-rtk-store';
import {
  getFormattedAmount,
  LoadingSpinner,
  ThemeContext,
  DetailsItem,
  CustomSvg,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useRef, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import _, { isFinite } from 'lodash';
import { Divider } from 'react-native-paper';
import { SVGS } from '@zonofi/commerce-design-system';

/* eslint-disable-next-line */
export interface OrderDetailsSummaryProps {
  summary?: CreateOrderResponse;
  isCfaView: boolean;
  onDownload?: () => void;
}

interface SummaryItem {
  id: string;
  header: string;
  value: string;
  color?: string;
  underline?: boolean;
  size?: number;
  bold?: boolean;
}

export const OrderDetailsSummary: React.FC<OrderDetailsSummaryProps> = ({
  summary,
  isCfaView,
  onDownload,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const ref = useRef(null) as any;
  const [width, setWidth] = useState(0);
  const handleLayout = () => {
    ref.current?.measure((_x: any, _y: any, width: any, _height: any) => {
      setWidth(width);
    });
  };

  const orderedUserTypeLookup: { [key: string]: string } = {
    C: 'Customer',
    CFA: 'CFA',
    Sales: 'Sales',
  };
  const upperSection: SummaryItem[] = [
    {
      id: 'poNumber',
      header: 'PO Number',
      value:
        (!_.isUndefined(summary?.poFile) && !_.isEmpty(summary?.poFile)
          ? summary?.poFile.poNumber
          : '-') ?? '-',
      color: '#4481B4',
      underline: !_.isUndefined(summary?.poFile) && !_.isEmpty(summary?.poFile),
      size: isCfaView ? 1 : 2,
    },
    {
      id: 'orderDate',
      header: 'Order Date',
      value: summary?.documentDate
        ? moment(summary?.documentDate).format('DD/MM/YYYY')
        : '-',
    },
    {
      id: 'orderVia',
      header: 'Mode of Order',
      value: summary?.poFile?.importSource ?? 'manual',
    },
    {
      id: 'skuCount',
      header: 'SKU Count',
      value: summary?.skucount?.toString() ?? '-',
    },
    { id: 'distributor', header: 'Distributor', value: '-' },
    {
      id: 'orderedBy',
      header: 'Ordered By',
      value:
        summary?.createdByName ??
        (orderedUserTypeLookup[summary?.userType || ''] || '-'),
      color: '#4481B4',
      underline: true,
    },
    {
      id: 'cfaName',
      header: 'CFA Name',
      value: summary?.cfaName ?? '-',
      color: '#4481B4',
      underline: true,
      size: 2,
    },
  ];

  const lowerSection: SummaryItem[] = [
    {
      id: 'totalOrderValue',
      header: 'Total Order Value',
      value: getFormattedAmount(
        Number(summary?.subTotal) + Number(summary?.discount)
      ),
      bold: true,
    },
    {
      id: 'schemeSavings',
      header: '(-) Scheme Savings',
      value: getFormattedAmount(Number(summary?.discount)),
      color: '#4F9E52',
      bold: true,
    },
    {
      id: 'grossOrderValue',
      header: '(=) Gross Order Value',
      value: getFormattedAmount(Number(summary?.subTotal)),
      bold: true,
    },
    {
      id: 'tax',
      header: '(+) Tax',
      value: getFormattedAmount(Number(summary?.taxAmount)),
      bold: true,
    },
    {
      id: 'netOrderValue',
      header: '(=) Net Order Value',
      value: getFormattedAmount(Number(summary?.subTotalWithTax)),
      bold: true,
    },
    {
      id: 'invoicedItems',
      header: 'Invoiced Items',
      value: `${
        isFinite(Number(summary?.invoiceSummary?.invoicedItem))
          ? summary?.invoiceSummary?.invoicedItem
          : 0
      } Of ${isFinite(Number(summary?.skucount)) ? summary?.skucount : 0}`,
      bold: true,
    },
    {
      id: 'invoicedAmt',
      header: 'Invoiced Value',
      value: getFormattedAmount(Number(summary?.invoiceSummary?.totalAmount)),
      bold: true,
    },
  ];

  const itemWidth = width / 8;

  const displayDetails = () => (
    <>
      <View style={{ paddingHorizontal: 16 }}>
        <Text
          style={[
            { ...theme.fontConfig.bold, color: theme.filter.text },
            { letterSpacing: 1, fontSize: 10 },
          ]}
        >
          {`${(
            summary?.poFile?.importSource ?? 'manual'
          ).toLocaleUpperCase()} ORDER - FILE DETAILS`}
        </Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View style={{ marginLeft: -10 }}>
            <DetailsItem
              heading="Date of Upload"
              value={moment(summary?.documentDate).format('DD/MM/YYYY')}
              headingFont={theme.fontConfig.bold}
            />
          </View>
          <View>
            <DetailsItem
              heading="Time"
              value={moment(summary?.documentDate).format('hh:mm A')}
              headingFont={theme.fontConfig.bold}
            />
          </View>
        </View>
      </View>
      <Divider
        style={{
          height: 1,
          width: '100%',
          backgroundColor: theme.table.highlight,
        }}
      />
      <TouchableOpacity
        onPress={onDownload}
        style={{
          marginTop: 8,
          paddingHorizontal: 16,
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <CustomSvg
          svg={SVGS.Download}
          colors={{ fill: theme.filter.highlight }}
        />
        <Text
          style={{
            color: theme.filter.highlight,
            fontSize: 16,
            ...theme.fontConfig.regular,
            marginLeft: 5,
          }}
        >
          Download File
        </Text>
      </TouchableOpacity>
    </>
  );

  const displayData = (item: SummaryItem) => {
    const bold = item.bold ?? false;
    const size = item.size ?? 1;

    return (
      <View
        style={[
          { width: itemWidth * size },
          item.id === 'netOrderValue' && {
            borderRightWidth: 1,
            borderRightColor: theme.table.highlight,
          },
        ]}
      >
        {item.id === 'orderVia' ? (
          <DetailsItem
            heading={item.header}
            list={
              <View style={{ marginLeft: -4, alignItems: 'flex-start' }}>
                <OrderTypeTag
                  orderType={item.value}
                  fileDetails={
                    item.value !== 'manual' ? displayDetails() : undefined
                  }
                />
              </View>
            }
            padding={true}
            headingFont={theme.fontConfig.bold}
          />
        ) : (
          <DetailsItem
            heading={item.header}
            value={item.value}
            padding={true}
            headingFont={theme.fontConfig.bold}
            underline={item.underline}
            textColor={item.color}
            valueFont={bold ? theme.fontConfig.bold : theme.fontConfig.regular}
          />
        )}
      </View>
    );
  };

  return (
    <View
      ref={ref}
      onLayout={handleLayout}
      style={{
        backgroundColor: theme.table.linearGradient.primary,
        borderRadius: 4,
        marginVertical: 10,
        height: 144,
        padding: 10,
      }}
    >
      {width === 0 ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center'}}>
            {upperSection
              .filter((x) => (!isCfaView ? x.id !== 'distributor' : x))
              .map((item) => displayData(item))}
          </View>
          <View
            style={{
              height: 1,
              backgroundColor: theme.table.highlight,
              marginVertical: 6,
              marginHorizontal: 10,
            }}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {lowerSection.map((item) => displayData(item))}
          </View>
        </>
      )}
    </View>
  );
};

export default OrderDetailsSummary;
