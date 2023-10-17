import { Ref, forwardRef, useEffect, useState } from 'react';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React from 'react';
import { colors, globalStyles } from '../styles';
import { InvoiceItem } from './invoice-item';
import {
  OrderInvoice,
  getSelectedPrincipalAccount,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
} from '@zonofi/seller-rtk-store';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { BlurBackground } from '../common';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import _ from 'lodash';
import { downloadCSVFile } from '../helpers';

interface InvoiceDownloadModal {
  orderNo: string;
  onClose: () => void;
  invoices: OrderInvoice[];
  downloadOrderSummary: () => void;
  orderSummaryLoading?: boolean;
  summaryFileName?: string;
}

export const InvoiceDownloadModal = forwardRef(
  (props: InvoiceDownloadModal, ref: Ref<BottomSheetModal>) => {
    const {
      invoices,
      onClose,
      orderNo,
      downloadOrderSummary,
      orderSummaryLoading = false,
      summaryFileName,
    } = props;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
    const [downloadInvoice, downloadInvoiceReponse] =
      useDownloadOrderInvoiceMutation();
    const [selectedInvoice, setSelectedInvoice] = useState<OrderInvoice>();

    const downloadInvoiceFile = (id: string[], allInvoices = false) => {
      downloadInvoice({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        body: {
          invoiceIds: id,
          downloadType: 'IL',
          downloadFormat: 'text/csv',
          startDate: '',
          endDate: '',
        },
        allInvoices: allInvoices,
      });
    };

    useEffect(() => {
      if (downloadInvoiceReponse?.isSuccess && downloadInvoiceReponse?.data) {
        const filename = (
          !downloadInvoiceReponse?.originalArgs?.allInvoices
            ? selectedInvoice?.invoiceNumber || ''
            : `${orderNo}_all_invoices`
        ).replace(/\//g, '_');
        downloadCSVFile(filename, downloadInvoiceReponse?.data);
      }
    }, [downloadInvoiceReponse]);

    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
        backdropComponent={() => <BlurBackground />}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[globalStyles.flex1]}
        >
          <View
            style={[
              globalStyles.pV12,
              globalStyles.topBorderR24,
              {
                backgroundColor: colors['lightTheme'].secondary,
              },
            ]}
          >
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.pH12,
              ]}
            >
              <TouchableOpacity onPress={onClose}>
                <Icon
                  type="antdesign"
                  name="close"
                  size={22}
                  color={colors['lightTheme'].textSecondary}
                />
              </TouchableOpacity>
              <Text
                style={[
                  globalStyles.poppinSemiBold18,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {Strings.SAVE_INV}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  downloadInvoiceFile(
                    invoices.map(({ invoiceId }) => invoiceId),
                    true
                  );
                }}
                disabled={downloadInvoiceReponse?.isLoading}
              >
                {!_.isEmpty(invoices) &&
                  (downloadInvoiceReponse?.originalArgs?.allInvoices &&
                  downloadInvoiceReponse?.isLoading ? (
                    <ActivityIndicator
                      size={'small'}
                      color={colors['lightTheme'].brandiesBlue}
                    />
                  ) : (
                    <Text
                      style={[
                        globalStyles.poppinSemiBold14,
                        { color: colors['lightTheme'].brandiesBlue },
                      ]}
                    >
                      {Strings.SAVE_ALL}
                    </Text>
                  ))}
              </TouchableOpacity>
            </View>
            <Divider style={[globalStyles.divider, globalStyles.mT10]} />
            {!_.isEmpty(invoices) && (
              <>
                <View style={[globalStyles.pH24]}>
                  <Text
                    style={[
                      globalStyles.poppinBold14,
                      globalStyles.pV16,
                      { color: colors['lightTheme'].textPrimary },
                    ]}
                  >
                    {Strings.INVOICES}
                  </Text>
                  <FlatList
                    data={invoices}
                    renderItem={({ item }) => (
                      <InvoiceItem
                        invoiceNo={item?.invoiceNumber}
                        onDownload={() => {
                          setSelectedInvoice(item);
                          downloadInvoiceFile([item?.invoiceId], false);
                        }}
                        isLoading={
                          !downloadInvoiceReponse?.originalArgs?.allInvoices &&
                          item?.invoiceId === selectedInvoice?.invoiceId &&
                          downloadInvoiceReponse?.isLoading
                        }
                        disabled={downloadInvoiceReponse?.isLoading}
                      />
                    )}
                    ItemSeparatorComponent={() => (
                      <Divider
                        style={[globalStyles.divider, globalStyles.mV10]}
                      />
                    )}
                  />
                </View>
                <Divider style={[globalStyles.divider]} />
              </>
            )}
            <View style={[globalStyles.pH24]}>
              <Text
                style={[
                  globalStyles.poppinBold14,
                  globalStyles.pV16,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {Strings.ORDER_FILE}
              </Text>
              <InvoiceItem
                fileName={summaryFileName}
                invoiceNo={orderNo || Strings.NOT_AVAILABLE}
                onDownload={downloadOrderSummary}
                isLoading={orderSummaryLoading}
                disabled={_.isEmpty(orderNo)}
              />
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);
