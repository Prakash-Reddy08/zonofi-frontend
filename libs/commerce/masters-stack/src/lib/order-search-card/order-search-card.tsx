/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/commerce-design-system';
import { ThemeContext, colors, checkRouteType } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  updateHeaderVisible,
  UpdateProps,
  updateSearchActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Parser from 'html-react-parser';
import OrderStatusTags from '../order-status-tags/order-status-tags';

export interface OrderSearchCardProps {
  id: string;
  date: string;
  poNo: any;
  status: string;
  coNo: string;
  skuCount: string;
  orderedAmt: string;
  invoiceNo: string;
  invoiceAmt: string;
  enableDivider?: boolean;
  navigate: (path?: string) => void;
}

export const OrderSearchCard: React.FC<OrderSearchCardProps> = ({
  id,
  date,
  poNo,
  status,
  coNo,
  skuCount,
  orderedAmt,
  invoiceNo,
  invoiceAmt,
  enableDivider,
  navigate,
}) => {
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const handleNavigate = (id: number) => {
    dispatch(updateSearchActive(false));
    navigate(
      `/admin/${checkRouteType(
        principalWorkspaceDetails?.type ?? ''
      )}/orderDetails?oid=${id}`
    );
    dispatch(updateHeaderVisible(false));
    dispatch(updateSearchActive(false));
  };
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
              {`${id} | Order Date: ${date} | PO No: ${poNo}`}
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
          >{`CO No: ${coNo} | SKU Count: ${skuCount} | Ordered Amt: ${orderedAmt}| Invoice No: ${invoiceNo}| Invoice Amt: ${invoiceAmt}`}</Text>
        </View>
      }
      right={
        <TouchableOpacity
          style={{ flexDirection: 'row', height: 20, alignItems: 'center' }}
          onPress={() => handleNavigate(Number(id))}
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

export default OrderSearchCard;
