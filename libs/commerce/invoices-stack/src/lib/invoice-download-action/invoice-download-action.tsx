import React, { useContext, useEffect, useState } from 'react';
import {
  AlertMessage,
  Button,
  CheckListItem,
  CustomPopUp,
  CustomSvg,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import { SVGS } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
} from '@zonofi/seller-rtk-store';
import { CustomFooter } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';

export interface SelectedInvoiceIds {
  id: string;
  docNumber: string;
}

interface Props {
  downLoadOptions?: {
    invoiceIds: string[];
    downloadType: string;
    downloadFormat: string;
    includePayment: boolean;
    startDate: string;
    endDate: string;
  };
  docNumber?: string;
  isFooter?: boolean;
  selectedInvoiceIds: SelectedInvoiceIds[];
  fromDetails?: boolean;
}

enum DownloadType {
  IL = 'IL',
  AIOCD = 'AIOCD',
}

enum SelectedType {
  WITH_HEADER = 'WITH_HEADER',
  WITHOUT_HEADER = 'WITHOUT_HEADER',
}

export const InvoiceDownloadAction: React.FC<Props> = ({
  downLoadOptions,
  docNumber = '',
  isFooter = false,
  selectedInvoiceIds,
  fromDetails = false,
}) => {
  const { theme } = useContext(ThemeContext);
  const [highlight, setHighlight] = useState(false);
  const [downloadType, setDownloadType] = useState<DownloadType>(
    DownloadType.AIOCD
  );
  const [includeHeaders, setIncludeHeaders] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [downloadInvoice, downloadInvoiceResponse] =
    useDownloadOrderInvoiceMutation();
  const [selectedId, setSelectedIds] = useState(SelectedType.WITHOUT_HEADER);

  const isDisable = selectedInvoiceIds?.some(
    (x) => x?.id === downLoadOptions?.invoiceIds[0]
  );

  useEffect(() => {
    if (
      downloadInvoiceResponse?.isSuccess &&
      downloadInvoiceResponse?.data &&
      !isFooter
    ) {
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

  const handleDownload = async (id: string, docNumber: string) => {
    try {
      const response = await downloadInvoice({
        workspaceId: selectedPrincipal.sellerId,
        body: {
          invoiceIds: [id],
          downloadType: downloadType,
          downloadFormat: 'text/csv',
          includePayment: true,
          startDate: '',
          endDate: '',
          includeHeaders: includeHeaders,
        },
      });
      //@ts-ignore
      if (response?.data) {
        //@ts-ignore
        //@ts-ignore
        const blob = new Blob([response?.data], {
          type: 'text/csv',
        });
        const filename = `${docNumber}.csv`;
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);
      }
    } catch (e) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
    }
  };

  const renderOptions = () => (
    <>
      <View style={{ marginLeft: -7, width: '100%' }}>
        <CheckListItem
          listItem={{
            id: SelectedType.WITHOUT_HEADER,
            value: 'Universal CSV without header',
            width: '100%',
            fontSize: 13,
          }}
          onPress={() => {
            setSelectedIds(SelectedType.WITHOUT_HEADER);
            setIncludeHeaders(false);
          }}
          selectedIds={[selectedId]}
          showCheckIcon={true}
        />
      </View>
      <View style={{ marginLeft: -7, width: '100%' }}>
        <CheckListItem
          listItem={{
            id: SelectedType.WITH_HEADER,
            value: 'Universal CSV with header',
            width: '100%',
            fontSize: 13,
          }}
          onPress={() => {
            setSelectedIds(SelectedType.WITH_HEADER);
            setIncludeHeaders(true);
          }}
          selectedIds={[selectedId]}
          showCheckIcon={true}
        />
      </View>
    </>
  );

  const fetchDownload = () => {
    downLoadOptions &&
      downloadInvoice({
        workspaceId: selectedPrincipal.sellerId,
        body: {
          ...downLoadOptions,
          downloadType: downloadType,
          includeHeaders: includeHeaders,
        },
      });
  };

  return isFooter ? (
    <CustomFooter
      left={
        <Text
          style={{
            color: theme.text.primary,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >{`${selectedInvoiceIds.length} Invoices Selected`}</Text>
      }
      right={
        <View
          style={{ flexDirection: 'row', alignItems: 'center', minWidth: 580 }}
        >
          <CheckListItem
            listItem={{
              id: SelectedType.WITHOUT_HEADER,
              value: 'Universal CSV without header',
              fontSize: 13,
              width: 'auto',
              icon: (
                <Image
                  source={{
                    uri:
                      selectedId === SelectedType.WITHOUT_HEADER
                        ? SVGS.Checked
                        : SVGS.CheckBox,
                  }}
                  style={styles.checkBox}
                />
              ),
            }}
            onPress={() => {
              setSelectedIds(SelectedType.WITHOUT_HEADER);
              setIncludeHeaders(false);
            }}
            selectedIds={[selectedId]}
            showCheckIcon={false}
          />
          <CheckListItem
            listItem={{
              id: SelectedType.WITH_HEADER,
              value: 'Universal CSV with header',
              fontSize: 13,
              width: 'auto',
              icon: (
                <Image
                  source={{
                    uri:
                      selectedId === SelectedType.WITH_HEADER
                        ? SVGS.Checked
                        : SVGS.CheckBox,
                  }}
                  style={styles.checkBox}
                />
              ),
            }}
            onPress={() => {
              setSelectedIds(SelectedType.WITH_HEADER);
              setIncludeHeaders(true);
            }}
            selectedIds={[selectedId]}
            showCheckIcon={false}
          />

          <Button
            variant={'gradient'}
            text={'Download'}
            onPress={() => {
              selectedInvoiceIds?.map(
                async (invoice) =>
                  await handleDownload(invoice.id, invoice.docNumber)
              );
            }}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              {
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                color: '#fff',
                fontSize: 15,
              },
            ]}
            style={styles.button}
            icon={
              <Icon
                type={'font-awesome'}
                name={'arrow-circle-right'}
                color={'white'}
                size={16}
                style={{ marginLeft: 8, marginTop: 3 }}
              />
            }
            isLoading={downloadInvoiceResponse?.isLoading}
          />
        </View>
      }
    // top={'60%'}
    />
  ) : (
    <TouchableOpacity disabled={fromDetails ? false : isDisable}>
      <CustomPopUp
        icon={
          <View
            style={[
              styles.icon,
              highlight
                ? theme.filterButton.selected
                : theme.filterButton.unselected,
            ]}
          >
            {fromDetails ? (
              downloadInvoiceResponse?.isLoading ? (
                <ActivityIndicator color={colors.steelBlue.color} size={20} />
              ) : (
                <CustomSvg
                  svg={SVGS.Download}
                  colors={{
                    fill: highlight
                      ? theme.filter.highlight
                      : theme.filter.highlight,
                  }}
                />
              )
            ) : (
              <Image
                source={{
                  uri: isDisable ? SVGS.DownloadGrey : SVGS.DownloadBlue,
                }}
                style={[
                  {
                    height: 17,
                    width: 17,
                  },
                ]}
              />
            )}
          </View>
        }
        event={fromDetails ? 'hover' : 'click'}
        onOpen={() => setHighlight(true)}
        onClose={() => setHighlight(false)}
        content={
          <View
            style={{
              backgroundColor: theme.primary,
              padding: 10,
              width: 215,
              paddingRight: 15,
            }}
          >
            {fromDetails ? (
              <>
                <Text
                  style={{
                    color: '#808285',
                    marginBottom: 10,
                    letterSpacing: 2,
                    fontSize: 16,
                    ...theme.fontConfig.regular,
                  }}
                >
                  Download
                </Text>
                {renderOptions()}
                <TouchableOpacity
                  onPress={() => fetchDownload()}
                  style={{
                    flexDirection: 'row',
                    marginVertical: 12,
                    alignItems: 'center',
                  }}
                >
                  <Image
                    source={{ uri: SVGS.DownloadBlue }}
                    style={{
                      width: 16,
                      height: 16,
                      marginRight: 6,
                    }}
                  />
                  <Text
                    style={{
                      color: colors.steelBlue.color,
                      fontSize: 16,
                      fontFamily: theme.fontConfig.semiBold.fontFamily,
                    }}
                  >
                    Invoice Summary
                  </Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text
                  style={{
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    fontSize: 16,
                    textAlign: 'left',
                    paddingBottom: 10,
                  }}
                >
                  Invoice Download
                </Text>
                {renderOptions()}
                <Button
                  isLoading={downloadInvoiceResponse.isLoading}
                  onPress={() => fetchDownload()}
                  disabled={downloadInvoiceResponse.isLoading}
                  variant={'gradient'}
                  text={'Download'}
                  gradientColors={Object.values(theme.gradientFilter)}
                  plainColor={theme.disabledButton.background}
                  outerStyle={{ marginTop: 8 }}
                  style={{
                    padding: 6,
                    borderRadius: 4,
                    width: 132,
                    alignSelf: 'flex-start',
                    marginLeft: 5,
                  }}
                  textStyle={[
                    {
                      fontSize: 12,
                      textAlign: 'center',
                    },
                    {
                      fontFamily: theme.fontConfig.semiBold.fontFamily,
                      color: colors.white.color,
                    },
                  ]}
                />
              </>
            )}
          </View>
        }
      />
    </TouchableOpacity>
  );
};

export default InvoiceDownloadAction;

const styles = StyleSheet.create({
  icon: {
    paddingVertical: 4,
    borderRadius: 5,
    paddingHorizontal: 8,
    borderWidth: 1,
  },
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  checkBox: {
    height: 16,
    width: 16,
    // marginRight: 8,
  },
});