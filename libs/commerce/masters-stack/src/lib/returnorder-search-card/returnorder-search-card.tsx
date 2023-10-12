/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/seller-design-system';
import { ThemeContext, colors, getFormattedAmount, highlight } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  updateSearchActive,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import Parser from 'html-react-parser';


export interface ReturnorderSearchCardProps {
  id: string;
  orderNo: string;
  erpOrderNo: string;
  date: string;
  status: string;
  skuCount: string;
  returnAmt: string;
  cfaName: string;
  enableDivider?: boolean;
  handleNavigate: (id: string) => void;
  searchKey:string;
}

export const ReturnorderSearchCard: React.FC<ReturnorderSearchCardProps> = ({
  id,
  orderNo,
  erpOrderNo,
  date,
  status,
  skuCount,
  returnAmt,
  cfaName,
  enableDivider,
  handleNavigate,
  searchKey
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
                fontSize: 14,
                paddingBottom: 8,
                color: theme.text.primary,
              }}
            >
              {`Return Order No: ${orderNo} | Return CO No: ${erpOrderNo} | Date: ${date} | `}
            </Text>
            <OrderStatusTags orderStatus={status} inList={true} />
          </View>
          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
            }}
          >{`SKU Count: ${skuCount} | Return Goods Value: ₹  ${getFormattedAmount(
            Number(returnAmt))} | CFA Name : ${cfaName}`}</Text>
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
}

export default ReturnorderSearchCard;
