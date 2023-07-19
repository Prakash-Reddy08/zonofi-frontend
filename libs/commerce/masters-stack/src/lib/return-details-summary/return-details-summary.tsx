import { SVGS } from '@zonofi/commerce-design-system';
import {
  CustomPopUp,
  CustomSvg,
  DetailsItem,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useRef, useState } from 'react';
import { View, Text } from 'react-native';
import OrderTypeTag from '../order-type-tag/order-type-tag';

/* eslint-disable-next-line */
export interface ReturnDetailsSummaryProps {
  status: string;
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
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const ref = useRef(null) as any;
  const [info, setInfo] = useState(false);
  const [width, setWidth] = useState(0);
  const handleLayout = () => {
    ref.current?.measure((_x: any, _y: any, width: any, _height: any) => {
      setWidth(width);
    });
  };

  const summaryData: Summary[] = [
    { id: 'erpReturnNo', heading: 'ERP Return Number', value: 'WHW2WE6HD8' },
    { id: 'createdBy', heading: 'Return Created By', value: 'You' },
    {
      id: 'createdOn',
      heading: 'Return Created on',
      value: moment().format('DD/MM/YYYY, hh:mm A'),
    },
    { id: 'mode', heading: 'Mode of Return', value: 'manual' },
    { id: 'skuCount', heading: 'SKU Count', value: '50' },
    {
      id: 'returnAmount',
      heading: 'Return Amount',
      value: getFormattedAmount(20854),
    },
    {
      id: 'cfa',
      heading: 'CFA Name',
      value: 'Pakshi Nigam',
      underline: true,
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
      />
    ) : (
      <DetailsItem
        heading={item.heading}
        value={item.value}
        headingColor={theme.filter.text}
        underline={item.underline}
        textColor={item.color}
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
      {status === 'draft' &&
      summaryData.find((x) => x.id === 'mode')?.value === 'manual'
        ? summaryData
            .slice(1)
            .map((item) => (
              <View style={{ width: itemWidth }}>{displayData(item)}</View>
            ))
        : summaryData.map((item) => (
            <View style={{ width: itemWidth }}>{displayData(item)}</View>
          ))}
    </View>
  );
};

export default ReturnDetailsSummary;
