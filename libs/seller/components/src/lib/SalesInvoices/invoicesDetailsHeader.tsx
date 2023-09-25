import React, { useContext, useState } from 'react';
import {
  colors,
  CustomSvg,
  LinearGradientCard,
  OrderStatusEnum,
  ThemeContext,
  CustomPopUp,
} from '@zonofi/shared';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { getStatus } from './InvoicesList';
import DownloadButton from './downloadButton';
import { SVGS } from '@zonofi/commerce-design-system';

/* eslint-disable-next-line */
export interface OrderDetailsHeaderProps {
  value?: string;
  goBack: () => void;
  status?: string;
  onDownload?: () => void;
  isDownloading?: boolean;
  invoices?: { id: string; invoiceNumber: string }[];
  isPaidInvoice?: boolean;
  paymentStatus?: string;
}

export const OrderDetailsHeader: React.FC<OrderDetailsHeaderProps> = ({
  value,
  goBack,
  status,
  isDownloading = false,
  onDownload,
  invoices,
  isPaidInvoice,
  paymentStatus,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <LinearGradientCard cardStyle={styles.container}>
      <View style={styles.left}>
        <Icon
          type={'entypo'}
          name={'chevron-thin-left'}
          style={{ marginRight: 12 }}
          onPress={() => goBack()}
          size={16}
        />
        <Text
          style={{
            color: theme.text.primary,
            fontSize: 16,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          onPress={() => goBack()}
        >
          {value}
        </Text>
        {status && (
          <View style={{ marginLeft: 20 }}>{getStatus(status, theme)}</View>
        )}
        {isPaidInvoice && (
          <>
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
              onPress={() => goBack()}
            >
              {paymentStatus}
            </Text>
            {status && (
              <View style={{ marginLeft: 20 }}>{getStatus(paymentStatus, theme)}</View>
            )}
          </>
        )}
      </View>
      <View style={styles.right}>
        {isDownloading && (
          <ActivityIndicator color={theme?.text.primary} size={20} />
        )}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity disabled={isDownloading}>
            <DownloadButton
              invoices={invoices}
              onSubmit={() => onDownload && onDownload()}
              id={0}
            />
          </TouchableOpacity>
          <Text
            style={{
              color: theme.enableEdit ? theme.text.primary : '#4481B4',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
              marginLeft: -10,
            }}
          >
            Download
          </Text>
        </View>
      </View>
    </LinearGradientCard>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 4,
    marginTop: 10,
    // marginHorizontal: 10,
    height: 56,
    alignItems: 'center',
    paddingHorizontal: 10,
    marginHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 5,
  },
  button: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    marginVertical: 10,
    marginHorizontal: 7,
    borderRadius: 6,
    borderWidth: 1,
    cursor: 'pointer',
  },
  reorderButton: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    marginVertical: 10,
    marginHorizontal: 7,
  },
});
export default OrderDetailsHeader;
