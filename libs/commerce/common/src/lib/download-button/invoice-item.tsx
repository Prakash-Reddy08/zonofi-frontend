import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, useHandleInvoiceDownload } from '@zonofi/shared';
import React, { useContext } from 'react';
import { ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

export const InVoiceItem = ({
  invoice,
}: {
  invoice: { id: string; invoiceNumber: string };
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { handleInvoiceDownload, invoiceDetailsRes } = useHandleInvoiceDownload(
    {
      invoiceId: invoice?.id || invoice?.invoiceNumber || '',
    },
  );

  return (
    <TouchableOpacity
      disabled={invoiceDetailsRes?.isLoading}
      onPress={() => {
        handleInvoiceDownload();
      }}
      style={{
        flexDirection: 'row',
        marginTop: 12,
        marginBottom: 8,
        alignItems: 'center',
      }}
    >
      {invoiceDetailsRes.isLoading ? (
        <ActivityIndicator
          color={theme?.text.primary}
          style={{ marginRight: 5 }}
          size={16}
        />
      ) : (
        <Icon
          type={'antdesign'}
          name={'download'}
          color={theme.text.primary}
          size={16}
          style={{ marginRight: 12 }}
        />
      )}
      <Text
        style={{
          color: theme.text.primary,
          fontSize: 16,
          fontFamily: theme.fontConfig.semiBold.fontFamily,
        }}
      >
        {`Invoice #${invoice.invoiceNumber}`}
      </Text>
    </TouchableOpacity>
  );
};
