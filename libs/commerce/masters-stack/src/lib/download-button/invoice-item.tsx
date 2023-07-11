import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

export const InVoiceItem = ({ invoiceId }: { invoiceId: string }) => {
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
      const filename = `${invoiceId}.csv`;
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
            invoiceIds: [invoiceId],
            downloadType: 'IL',
            downloadFormat: 'text/csv',
            startDate: '',
            endDate: '',
          },
        });
      }}
      style={{ flexDirection: 'row', marginVertical: 20, alignItems: 'center'}}
    >
      <Icon
        type={'antdesign'}
        name={'download'}
        color={theme.text.primary}
        size={16}
        style={{ marginRight: 5 }}
      />
      <Text
        style={{
          color: theme.text.primary,
          fontSize: 16,
          fontFamily: theme.fontConfig.semiBold.fontFamily,
        }}
      >
        {`Invoice #${invoiceId}`}
      </Text>
    </TouchableOpacity>
  );
};
