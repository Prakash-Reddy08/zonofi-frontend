import { CreateOrderResponse } from '@zonofi/seller-rtk-store';
import {
  getFormattedAmount,
  LoadingSpinner,
  ThemeContext,
  DetailsItem,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useRef, useState } from 'react';
import { View } from 'react-native';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import _, { isFinite } from 'lodash';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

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
  const loggedInUserType = useGetLoggedInUserType();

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
      size: 1,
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
      header: 'Import Source',
      value: summary?.poFile?.importSource ?? 'manual',
    },
    {
      id: 'skuCount',
      header: 'SKU Count',
      value: summary?.skucount?.toString() ?? '-',
    },
    {
      id: 'distributor',
      header: 'Distributor',
      value: summary?.distributorName ?? '-',
    },
    {
      id: 'orderedBy',
      header: 'Ordered By',
      value: `${summary?.createdByName ?? ''} (${
        orderedUserTypeLookup[summary?.userType || ''] || '-'
      })`,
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

  const itemWidth = 1500 / 8;

  const displayData = (item: SummaryItem) => {
    const bold = item.bold ?? false;
    const size = item.size ?? 1;

    if (item.id === 'netOrderValue') {
      return (
        <View
          key={item?.id}
          style={[
            // { width: itemWidth * size },
            item.id === 'netOrderValue' && {
              borderRightWidth: 1,
              borderRightColor: theme.table.highlight,
            },
            {
              flex: 1,
            },
          ]}
        >
          <DetailsItem
            heading={item.header}
            value={item.value}
            padding={false}
            headingFont={theme.fontConfig.bold}
            underline={item.underline}
            textColor={item.color}
            valueFont={bold ? theme.fontConfig.bold : theme.fontConfig.regular}
          />
        </View>
      );
    }

    return item.id === 'orderVia' ? (
      <DetailsItem
        heading={item.header}
        list={
          <View style={{ marginLeft: -4, alignItems: 'flex-start' }}>
            <OrderTypeTag
              type={item.value}
              category="Order"
              fileDateTime={summary?.documentDate}
              downloadFile={onDownload}
            />
          </View>
        }
        padding={false}
        headingFont={theme.fontConfig.bold}
      />
    ) : (
      <DetailsItem
        heading={item.header}
        value={item.value}
        padding={false}
        headingFont={theme.fontConfig.bold}
        underline={item.underline}
        textColor={item.color}
        valueFont={bold ? theme.fontConfig.bold : theme.fontConfig.regular}
      />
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
        minHeight: 144,
        paddingVertical: 10,
        paddingHorizontal: 8,
      }}
    >
      {width === 0 ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
            {upperSection
              .filter((x) =>
                loggedInUserType === 'distributor' ? x.id !== 'distributor' : x
              )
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
          <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
            {lowerSection.map((item) => displayData(item))}
          </View>
        </>
      )}
    </View>
  );
};

export default OrderDetailsSummary;
