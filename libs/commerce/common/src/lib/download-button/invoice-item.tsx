import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
} from '@zonofi/seller-rtk-store';
import {
  SHARED_SVGS,
  ThemeContext,
  useHandleInvoiceDownload,
} from '@zonofi/shared';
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
    }
  );

  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      // disabled={invoiceDetailsRes?.isLoading}
      // onPress={() => {
      //   handleInvoiceDownload();
      // }}
      onClick={() => {
        if (!invoiceDetailsRes?.isLoading) {
          handleInvoiceDownload();
        }
      }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '10px 16px',
        borderRadius: 4,
        cursor: invoiceDetailsRes?.isLoading ? 'default' : 'pointer',
        backgroundColor: isHovered ? '#EBF6FD' : 'transparent',
        transition: 'background-color 0.2s ease',
        marginTop: 2,
        marginBottom: 0,
      }}
    >
      {invoiceDetailsRes.isLoading ? (
        <ActivityIndicator
          color={theme?.text.primary}
          style={{ marginRight: 5 }}
          size={16}
        />
      ) : (
        // <Icon
        //   type={'antdesign'}
        //   name={'download'}
        //   color={theme.text.primary}
        //   size={16}
        //   style={{ marginRight: 12 }}
        // />
        <img
          src={SHARED_SVGS.Download}
          style={{
            width: 20,
            height: 20,
          }}
        />
      )}
      <Text
        style={{
          color: theme.text.primary,
          fontSize: 16,
          ...theme.fontConfig.regular,
          fontWeight: 400,
        }}
        id="generic-table-cell-text"
      >
        {`Invoice #${invoice.invoiceNumber}`}
      </Text>
    </div>
  );
};
