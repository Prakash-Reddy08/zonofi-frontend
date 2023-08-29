import {
  CustomPopUp,
  DetailsItem,
  LoadingSpinner,
  Strings,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import React, { useContext, useRef, useState } from 'react';
import { Text, View } from 'react-native';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import _ from 'lodash';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';
import moment from 'moment';
import HeaddivisionsTags from '../headdivisions-tags/headdivisions-tags';

/* eslint-disable-next-line */
export interface ReturnDetailsSummaryProps {
  status: string;
  erpOrderNumber?: string;
  createdByName?: string;
  createdAt?: string;
  source?: string;
  returnAmt?: number;
  skuCount?: string;
  cfaName?: string;
  customerName?: string;
  headDivisionName: string;
}

interface Summary {
  id: string;
  heading: string;
  value: string | JSX.Element;
  underline?: boolean;
  color?: string;
}

export const ReturnDetailsSummary: React.FC<ReturnDetailsSummaryProps> = ({
  status,
  erpOrderNumber,
  createdByName,
  createdAt,
  source = 'manual',
  returnAmt,
  skuCount,
  cfaName,
  customerName,
  headDivisionName,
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
  const isPrincipal = user === 'principal';
  const summaryData: Summary[] = [
    {
      id: 'erpReturnNo',
      heading: 'ERP Return Number',
      value: erpOrderNumber ?? '',
    },
    {
      id: 'createdBy',
      heading: 'Return Created By',
      value: createdByName ?? 'You',
    },
    {
      id: 'createdOn',
      heading: 'Return Created on',
      value: createdAt ? moment(createdAt).format('DD/MM/YYYY, hh:mm A') : '-',
    },
    {
      id: 'mode',
      heading: 'Mode of Return',
      value: (
        <View style={{ marginLeft: -4, alignItems: 'flex-start' }}>
          <OrderTypeTag
            type={source ?? 'manual'}
            category="Return"
            fileDateTime={createdAt}
          />
        </View>
      ),
    },
    { id: 'skuCount', heading: 'SKU Count', value: skuCount ?? '-' },
    {
      id: 'headDivisionName', heading: 'Head Division', value: (
        <View style={{ marginLeft: -4, alignItems: 'flex-start' }}>
          <HeaddivisionsTags
            headDivisionName={headDivisionName ?? '-'}
            inList={true}
          />
        </View>
      )
    },
    {
      id: 'returnAmount',
      heading: 'Return Goods Value',
      value: (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          {getFormattedAmount(returnAmt)}{' '}
          <CustomPopUp
            icon={
              <Icon
                type={'material'}
                name={'info'}
                color={colors.steelBlue.color}
                style={{
                  fontSize: 15,
                }}
              />
            }
            iconStyles={{
              width: 100,
            }}
            event="hover"
            arrow={true}
            color={theme.primary}
            content={
              <View
                style={[
                  { backgroundColor: theme.primary },
                  {
                    padding: 16,
                    width: 250,
                    shadowColor: colors.black.color,
                    shadowOpacity: 0.08,
                    shadowRadius: 12,
                    shadowOffset: { height: 4, width: 0 },
                  },
                ]}
              >
                <Text
                  style={[
                    {
                      ...theme.fontConfig.bold,
                      color: theme.filter.text,
                    },
                    { letterSpacing: 1, fontSize: 10 },
                  ]}
                >
                  Return Goods Value
                </Text>
                <Text
                  style={{
                    ...theme.fontConfig.regular,
                    color: theme.text.primary,
                    fontSize: 16,
                    paddingTop: 12,
                  }}
                >
                  {Strings.RETURN_GOODS_VALUE}
                </Text>
              </View>
            }
          />
        </View>
      ),
    },
    {
      id: 'cfa',
      heading: isCfa || isPrincipal ? 'DT Name' : 'CFA Name',
      value: isCfa || isPrincipal ? customerName || '-' : cfaName || '-',
      underline: !_.isUndefined(cfaName) || !_.isUndefined(customerName),
      color: colors.steelBlue.color,
    },
  ];

  const displayData = (item: Summary) => {
    return !_.isString(item.value) ? (
      <DetailsItem
        heading={item.heading}
        list={item.value}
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
        height: 76,
        paddingVertical: 17,
        paddingHorizontal: 10,
        flexDirection: 'row',
        alignItems: 'center',
        overflow: 'scroll',
      }}
    >
      {width === 0 ? (
        <LoadingSpinner size={'large'} />
      ) : status === 'DRAFT' && source === 'manual' ? (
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
