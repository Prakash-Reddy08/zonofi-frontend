/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/seller-design-system';
import { ThemeContext, colors } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  updateSearchActive,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import Parser from 'html-react-parser';
import { OrderStatusTags } from '@zonofi/commerce-common';
import { getFormattedAmount } from '@zonofi/common';

export interface PoorderSearchCardProps {
  id: string;
  orderNo: string;
  date: string;
  poNo: any;
  status: string;
  skuCount: string;
  orderedAmt: string;
  invoiceNo: string;
  invoiceAmt: string;
  enableDivider?: boolean;
  handleNavigate: (id: string) => void;
  coNo?: string | number;
}

export const PoorderSearchCard: React.FC<PoorderSearchCardProps> = ({
  id,
  date,
  orderNo,
  poNo,
  status,
  skuCount,
  orderedAmt,
  invoiceNo,
  invoiceAmt,
  enableDivider,
  handleNavigate,
  coNo,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <SearchCard
      left={
        <View>
          <View style={{ flexDirection: 'row' }}>
            <Text
              style={{
                fontSize: 16,
                paddingBottom: 8,
                color: theme.text.primary,
              }}
            >
              {Parser(`Order Date: ${date} | PO No: ${poNo ?? '-'} | `)}
              {/* {Parser(`${code ?? ''}-${name ?? ''}`)} */}
            </Text>
            <OrderStatusTags orderStatus={status} inList={true} />
          </View>
          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
            }}
          >{`SKU Count: ${skuCount} | Ordered Amt:  ${getFormattedAmount(
            Number(orderedAmt)
          )} | Invoice No: ${invoiceNo} | Invoice Amt: ${getFormattedAmount(
            Number(invoiceAmt)
          )}`}</Text>
        </View>
      }
      right={
        <TouchableOpacity
          style={{ flexDirection: 'row', height: 20, alignItems: 'center' }}
          onPress={() => {
            handleNavigate(id);
            dispatch(updateSearchActive(false));
            dispatch(updateSearchKey(''));
          }}
        >
          <Text
            style={{
              color: colors.steelBlue.color,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              fontSize: 12,
            }}
          >
            View Details
          </Text>
          <Icon
            type={'font-awesome'}
            name={'arrow-circle-right'}
            color={colors.steelBlue.color}
            size={12}
            style={{ marginLeft: 8, marginTop: 3 }}
          />
        </TouchableOpacity>
      }
      enableDivider={enableDivider}
    />
  );
};

export default PoorderSearchCard;
