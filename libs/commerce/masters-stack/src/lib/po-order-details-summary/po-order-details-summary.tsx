import React, { useContext, useRef, useState } from 'react';
import {
  ThemeContext,
  getFormattedAmount,
  DetailsItem,
  CustomSvg,
  LoadingSpinner,
} from '@zonofi/shared';
import { View, Text, TouchableOpacity } from 'react-native';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import { PoOrderDetailsResponse } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isFinite } from 'lodash';
import { Divider } from 'react-native-paper';
import { SVGS } from '@zonofi/commerce-design-system';

export interface PoOrderDetailsSummaryProps {
  summary: PoOrderDetailsResponse;
  onDownload?: () => void;
}

interface SummaryItem {
  id: string;
  header: string;
  value: string;
  color?: string;
  underline?: boolean;
  bold?: boolean;
}

export const PoOrderDetailsSummary: React.FC<PoOrderDetailsSummaryProps> = ({
  summary,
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

  const totalOrderValue =
    Number(summary?.totalWithTax) -
    Number(summary?.tax) +
    Number(summary?.discount);
  const grossOrderValue = totalOrderValue - Number(summary?.discount);

  const summaryLine1: SummaryItem[] = [
    {
      id: 'orderDate',
      header: 'Order Date',
      value: summary?.uploadedDate
        ? moment(summary?.uploadedDate).format('DD/MM/YYYY')
        : '-',
    },
    {
      id: 'skuCount',
      header: 'SKU Count',
      value: summary?.skuCount?.toString() ?? '-',
    },
    {
      id: 'orderVia',
      header: 'Mode of Order',
      value: summary?.importSource ?? 'manual',
    },
    {
      id: 'orderedBy',
      header: 'Ordered By',
      value: summary?.orderedBy?.userName
        ? `${summary?.orderedBy?.userName} (${
            summary?.orderedBy?.userType ?? ''
          })`
        : '',
      color: '#4481B4',
      underline: true,
    },
  ];

  const summaryLine2: SummaryItem[] = [
    {
      id: 'totalOrderValue',
      header: 'Total Order Value',
      value: getFormattedAmount(totalOrderValue),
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
      value: getFormattedAmount(grossOrderValue),
      bold: true,
    },
    {
      id: 'tax',
      header: '(+) Tax',
      value: getFormattedAmount(Number(summary?.tax)),
      bold: true,
    },
    {
      id: 'netOrderValue',
      header: '(=) Net Order Value',
      value: getFormattedAmount(grossOrderValue + Number(summary?.tax)),
      bold: true,
    },
  ];

  const summaryLine3: SummaryItem[] = [
    {
      id: 'totalInvoicedValue',
      header: 'Total Invoiced Value',
      value: getFormattedAmount(Number(summary?.invoiceSummary?.totalAmount)),
      bold: true,
    },
    {
      id: 'schemeSavings',
      header: '(-) Scheme Savings',
      value: getFormattedAmount(Number(summary?.invoiceSummary?.discount)),
      color: '#4F9E52',
      bold: true,
    },
    {
      id: 'grossInvoicedValue',
      header: '(=) Gross Invoiced Value',
      value: getFormattedAmount(
        Number(summary?.invoiceSummary?.totalAmount) -
          Number(
            isFinite(Number(summary?.invoiceSummary?.discount))
              ? summary?.invoiceSummary?.discount
              : 0
          )
      ),
      bold: true,
    },
    {
      id: 'tax',
      header: '(+) Tax',
      value: getFormattedAmount(Number(summary?.invoiceSummary?.taxAmount)),
      bold: true,
    },
    {
      id: 'netOrderValue',
      header: '(=) Net Order Value',
      value: getFormattedAmount(Number(summary?.invoiceSummary?.totalAmount)),
      bold: true,
    },
    {
      id: 'invoicedQty',
      header: 'Invoiced Qty',
      value: isFinite(Number(summary?.invoiceSummary?.totalQty))
        ? summary?.invoiceSummary?.totalQty.toLocaleString()
        : '0',
      bold: true,
    },
  ];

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
            summary?.importSource ?? 'manual'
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
              value={moment(summary?.uploadedDate).format('DD/MM/YYYY')}
              headingFont={theme.fontConfig.bold}
            />
          </View>
          <View>
            <DetailsItem
              heading="Time"
              value={moment(summary?.uploadedDate).format('hh:mm A')}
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

  const itemWidth = width / 6;

  const displayData = (data: SummaryItem[]) => {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {data.map((item) => {
          const bold = item.bold ?? false;
          return (
            <View style={{ width: itemWidth }}>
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
                  valueFont={
                    bold ? theme.fontConfig.bold : theme.fontConfig.regular
                  }
                />
              )}
            </View>
          );
        })}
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
        height: 196,
        padding: 10,
      }}
    >
      {width === 0 ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <>
          {displayData(summaryLine1)}
          <View
            style={{
              height: 1,
              backgroundColor: theme.table.highlight,
              marginVertical: 6,
              marginHorizontal: 10,
            }}
          />
          {displayData(summaryLine2)}
          {displayData(summaryLine3)}
        </>
      )}
    </View>
  );
};

export default PoOrderDetailsSummary;
