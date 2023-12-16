/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/seller-design-system';
import { ThemeContext, colors, getFormattedAmount } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
  useLazyDownloadOrderDetailsQuery,
  updateDefaultSelectOrderItems,
} from '@zonofi/seller-rtk-store';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import Parser from 'html-react-parser';
import { ActivityIndicator } from 'react-native';
import { v4 as uuid } from 'uuid';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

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
  handleNavigate: (id: number) => void;
  orderId: string;
  refOrderNumber: string;
  customerId?: string;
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
  handleNavigate,
  orderId,
  refOrderNumber,
  customerId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const loggedInUserType = useGetLoggedInUserType();
  const [downloadOrderDetails, downloadOrderDetailsResponse] =
    useLazyDownloadOrderDetailsQuery();

  const isDownloading =
    downloadOrderDetailsResponse.isLoading ||
    downloadOrderDetailsResponse.isFetching;

  React.useEffect(() => {
    if (downloadOrderDetailsResponse?.isSuccess) {
      const blob = new Blob([downloadOrderDetailsResponse?.data], {
        type: 'text/csv',
      });
      const filename = `${refOrderNumber}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadOrderDetailsResponse]);

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      default:
        return status;
    }
  };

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
              {Parser(`${id} | Order Date: ${date} | `)}
            </Text>
            <OrderStatusTags orderStatus={getStatus(status)} inList={true} />
          </View>
          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
            }}
          >
            {`CO No: ${coNo} | SKU Count: ${skuCount} | Ordered Amt: ${getFormattedAmount(
              Number(orderedAmt)
            )} | Invoice No: ${invoiceNo} | Invoice Amt: ${getFormattedAmount(
              Number(invoiceAmt)
            )}`}
          </Text>
        </View>
      }
      right={
        <View style={styles.right}>
          {loggedInUserType !== 'principal' && (
            <TouchableOpacity
              style={{ flexDirection: 'row', height: 20, alignItems: 'center' }}
              onPress={() => {
                handleNavigate(Number(id));
                dispatch(updateSearchActive(false));
                dispatch(updateSearchKey(''));
                dispatch(updateDefaultSelectOrderItems(true));
              }}
            >
              <Text
                style={{
                  color: colors.steelBlue.color,
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  fontSize: 12,
                }}
              >
                Re-Order
              </Text>
              <Icon
                type={'material-community'}
                name={'card-plus'}
                color={colors.steelBlue.color}
                size={14}
                style={{ marginLeft: 8, marginTop: 3 }}
              />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={{ flexDirection: 'row', height: 20, alignItems: 'center' }}
            onPress={() => {
              handleNavigate(Number(id));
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
          {isDownloading && (
            <ActivityIndicator color={colors.steelBlue.color} size={20} />
          )}
          <TouchableOpacity
            disabled={isDownloading}
            style={{ flexDirection: 'row', height: 20, alignItems: 'center' }}
            onPress={() => {
              downloadOrderDetails({
                workspaceId: selectedPrincipal?.sellerId,
                orderId,
                customerId: customerId || selectedPrincipal?.inviteId,
              });
            }}
          >
            <Icon
              type={'antdesign'}
              name={'download'}
              color={colors.steelBlue.color}
              size={16}
            />
          </TouchableOpacity>
        </View>
      }
      enableDivider={enableDivider}
    />
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  right: {
    gap: 20,
    flexDirection: 'row',
  },
});

export default OrderSearchCard;
