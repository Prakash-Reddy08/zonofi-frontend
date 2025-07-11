import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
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
  const [downloadInvoice, downloadInvoiceRequest] =
    useDownloadOrderInvoiceMutation();
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );

  React.useEffect(() => {
    if (downloadInvoiceRequest?.isSuccess) {
      const blob = new Blob([downloadInvoiceRequest?.data], {
        type: 'text/csv',
      });
      const filename = `${invoice.invoiceNumber}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadInvoiceRequest]);

  return (
    <TouchableOpacity
      disabled={downloadInvoiceRequest?.isLoading}
      onPress={() => {
        downloadInvoice({
          workspaceId: principalWorkspaceDetails?.sellerId,
          body: {
            invoiceIds: [invoice.id || invoice.invoiceNumber],
            downloadType: 'AIOCD',
            downloadFormat: 'text/csv',
            startDate: '',
            endDate: '',
            includeHeaders: false,
          },
        });
      }}
      style={{
        flexDirection: 'row',
        marginTop: 12,
        marginBottom: 8,
        alignItems: 'center',
      }}
    >
      {downloadInvoiceRequest.isLoading ? (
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
