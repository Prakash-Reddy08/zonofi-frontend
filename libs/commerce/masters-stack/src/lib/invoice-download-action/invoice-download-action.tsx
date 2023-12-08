import React, { useContext, useEffect, useState } from 'react';
import {
  Button,
  CheckListItem,
  CustomPopUp,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { StyleSheet, Text, View, Image } from 'react-native';

import { Z_SVGS } from '@zonofi/seller-design-system';
import Icon from 'react-native-easy-icon';
import { useDownloadOrderInvoiceMutation } from '@zonofi/seller-rtk-store';

interface Props {
  downLoadOptions: {
    workspaceId: string;
    body: {
      invoiceIds: string[];
      downloadType: string;
      downloadFormat: string;
      includePayment: boolean;
      startDate: string;
      endDate: string;
    };
  };
  docNumber: string;
}

enum DownloadType {
  IL = 'IL',
  AIOCD = 'AIOCD',
}

export const InvoiceDownloadAction: React.FC<Props> = ({
  downLoadOptions,
  docNumber,
}) => {
  const { theme } = useContext(ThemeContext);
  const [highlight, setHighlight] = useState(false);
  const [downloadType, setDownloadType] = useState<DownloadType>(
    DownloadType.IL
  );
  const [downloadInvoice, downloadInvoiceResponse] =
    useDownloadOrderInvoiceMutation();

  useEffect(() => {
    if (downloadInvoiceResponse?.isSuccess && downloadInvoiceResponse?.data) {
      const blob = new Blob([downloadInvoiceResponse?.data], {
        type: `text/csv`,
      });
      const filename = `${docNumber}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadInvoiceResponse.data]);

  return (
    <CustomPopUp
      icon={
        <View
          style={[
            highlight
              ? theme.filterButton.selected
              : theme.filterButton.unselected,
          ]}
        >
          <Image
            source={{
              uri: Z_SVGS.DownloadGrey,
            }}
            style={[
              {
                height: 18,
                width: 18,
                margin: 6,
              },
            ]}
          />
        </View>
      }
      event="click"
      onOpen={() => setHighlight(true)}
      onClose={() => setHighlight(false)}
      content={
        <View style={{ backgroundColor: theme.primary, padding: 10 }}>
          <Text
            style={{
              fontFamily: theme.fontConfig.bold.fontFamily,
              fontSize: 16,
              textDecorationLine: 'underline',
              textAlign: 'center',
              paddingBottom: 10,
            }}
          >
            Invoice Download
          </Text>
          <CheckListItem
            listItem={{
              id: DownloadType.IL,
              value: 'CSV',
            }}
            onPress={() => {
              setDownloadType(DownloadType.IL);
            }}
            selectedIds={[downloadType]}
            showCheckIcon={true}
          />
          <CheckListItem
            listItem={{
              id: DownloadType.AIOCD,
              value: 'AIOCD',
            }}
            onPress={() => {
              setDownloadType(DownloadType.AIOCD);
            }}
            selectedIds={[downloadType]}
            showCheckIcon={true}
          />
          <Button
            isLoading={downloadInvoiceResponse.isLoading}
            onPress={() => {
              downloadInvoice({
                ...downLoadOptions,
                body: {
                  ...downLoadOptions.body,
                  downloadType: downloadType,
                },
              });
            }}
            disabled={downloadInvoiceResponse.isLoading}
            variant={'gradient'}
            text={'Download'}
            gradientColors={Object.values(theme.gradientFilter)}
            plainColor={theme.disabledButton.background}
            outerStyle={{ marginVertical: 8 }}
            style={{
              paddingVertical: 8,
              borderRadius: 4,
              width: 150,
            }}
            textStyle={[
              {
                fontSize: 16,
                textAlign: 'center',
              },
              {
                ...theme.fontConfig.bold,
                color: colors.white.color,
              },
            ]}
          />
        </View>
      }
    />
  );
};

export default InvoiceDownloadAction;

const styles = StyleSheet.create({
  icon: {
    paddingVertical: 4,
    borderRadius: 6,
    paddingHorizontal: 10,
    borderWidth: 1,
  },
});
