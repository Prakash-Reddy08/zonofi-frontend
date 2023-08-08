import {
  DetailsItem,
  LoadingSpinner,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import React, { useContext, useRef, useState } from 'react';
import { View } from 'react-native';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import _ from 'lodash';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

/* eslint-disable-next-line */
export interface ReturnDetailsSummaryProps {
  status: string;
  refOrderNumber?: string;
  createdByName?: string;
  createdAt?: string;
  source?: string;
  returnAmt?: number;
  skuCount?: string;
  cfaName?: string;
}

interface Summary {
  id: string;
  heading: string;
  value: string;
  underline?: boolean;
  color?: string;
}

export const ReturnDetailsSummary: React.FC<ReturnDetailsSummaryProps> = ({
  status,
  refOrderNumber,
  createdByName,
  createdAt,
  source,
  returnAmt,
  skuCount,
  cfaName,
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
  const user = useGetLoggedInUserType();
  const isCfa = user === 'cfa';

  const summaryData: Summary[] = [
    {
      id: 'erpReturnNo',
      heading: 'ERP Return Number',
      value: refOrderNumber ?? '',
    },
    {
      id: 'createdBy',
      heading: 'Return Created By',
      value: createdByName ?? 'You',
    },
    {
      id: 'createdOn',
      heading: 'Return Created on',
      value: createdAt ?? '',
    },
    { id: 'mode', heading: 'Mode of Return', value: source ?? 'manual' },
    { id: 'skuCount', heading: 'SKU Count', value: skuCount ?? '-' },
    {
      id: 'returnAmount',
      heading: 'Return Goods Value',
      value: getFormattedAmount(returnAmt),
    },
    {
      id: 'cfa',
      heading: isCfa ? 'DT Name' : 'CFA Name',
      value: cfaName ?? '-',
      underline: !_.isUndefined(cfaName),
      color: colors.steelBlue.color,
    },
  ];

  const displayData = (item: Summary) => {
    return item.id === 'mode' ? (
      <DetailsItem
        heading={item.heading}
        list={
          <View style={{ marginLeft: -4, alignItems: 'flex-start' }}>
            <OrderTypeTag type={item.value} category="Return" />
          </View>
        }
        headingColor={theme.filter.text}
        headingFont={theme.fontConfig.regular}
      />
    ) : (
      <DetailsItem
        heading={item.heading}
        value={item.value}
        headingColor={theme.filter.text}
        underline={item.underline}
        textColor={item.color}
        headingFont={theme.fontConfig.regular}
      />
    );
  };

  const itemWidth = width / 7;

  return (
    <View
      ref={ref}
      onLayout={handleLayout}
      style={{
        backgroundColor: theme.table.linearGradient.primary,
        borderRadius: 4,
        marginVertical: 10,
        height: 71,
        paddingVertical: 17,
        paddingHorizontal: 10,
        flexDirection: 'row',
        alignItems: 'center',
      }}
    >
      {width === 0 ? (
        <LoadingSpinner size={'large'} />
      ) : status === 'DRAFT' &&
        summaryData.find((x) => x.id === 'mode')?.value === 'manual' ? (
        summaryData
          .slice(1)
          .map((item) => (
            <View style={{ width: itemWidth }}>{displayData(item)}</View>
          ))
      ) : (
        summaryData.map((item) => (
          <View style={{ width: itemWidth }}>{displayData(item)}</View>
        ))
      )}
    </View>
  );
};

export default ReturnDetailsSummary;
