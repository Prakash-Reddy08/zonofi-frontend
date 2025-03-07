/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/seller-design-system';
import { ThemeContext, colors } from '@zonofi/shared';
import OrderDownloadButton from '../orders-list/order-download-button';
import { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
  useLazyDownloadOrderDetailsQuery,
  updateDefaultSelectOrderItems,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import Parser from 'html-react-parser';
import { ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getFormattedAmount } from '@zonofi/common';
import { OrderStatusTags } from '@zonofi/seller-design-system';
import { downloadOrder } from '../orders-list/download-order';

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

  // function downloadPdfFromString(pdfString, fileName) {
  //   // Convert the PDF string to an array of bytes
  //   const byteNumbers = new Array(pdfString.length);
  //   for (let i = 0; i < pdfString.length; i++) {
  //     byteNumbers[i] = pdfString.charCodeAt(i);
  //   }
  //   console.log('Byte numbers:', byteNumbers);

  //   // Create a Uint8Array from the byte numbers
  //   const byteArray = new Uint8Array(byteNumbers);
  //   console.log('Uint8Array:', byteArray);

  //   // Create a blob from the Uint8Array
  //   const blob = new Blob([byteArray], { type: 'application/pdf' });
  //   console.log('Blob:', blob);
  //   console.log('Blob size:', blob.size);

  //   // Create a link to download the PDF
  //   const link = document.createElement('a');
  //   const url = URL.createObjectURL(blob);
  //   link.href = url;
  //   link.download = fileName;

  //   // Add the link to the document body and trigger the download
  //   document.body.appendChild(link);
  //   link.click();
  //   document.body.removeChild(link);

  //   // Revoke the URL to free up memory
  //   URL.revokeObjectURL(url);
  // }

  // React.useEffect(() => {
  //   if (downloadOrderDetailsResponse?.isSuccess) {
  //     try {
  //       const pdfString = downloadOrderDetailsResponse.data;
  //       const fileName = `${refOrderNumber}.pdf`;
  //       downloadPdfFromString(pdfString, fileName);
  //     } catch (error) {
  //       console.error('Error downloading PDF:', error);
  //     }
  //   }
  // }, [downloadOrderDetailsResponse]);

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

  const onDownload = (type: string, downloadtype: string) => {
    downloadOrder({
      workspaceId: selectedPrincipal?.sellerId,
      orderId,
      fileName: refOrderNumber,
      customerId: customerId || selectedPrincipal?.inviteId,
      type: type,
      downloadtype: downloadtype,
    });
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
          <TouchableOpacity disabled={isDownloading}>
            <OrderDownloadButton
              fromTable={true}
              onSubmit={(type: string, downloadtype: string) =>
                onDownload && onDownload(type, downloadtype)
              }
              id={0}
            />
          </TouchableOpacity>
        </View>
      }
      enableDivider={enableDivider}
    />
  );
};

const styles = EStyleSheet.create({
  right: {
    gap: 20,
    flexDirection: 'row',
  },
});

export default OrderSearchCard;
