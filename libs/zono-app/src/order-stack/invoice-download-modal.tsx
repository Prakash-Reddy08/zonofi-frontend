import { Ref, forwardRef, useEffect, useState } from 'react';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React from 'react';
import { colors, globalStyles } from '../styles';
import {
  OrderInvoice,
  dispatch,
  getSelectedPrincipalAccount,
  showToast,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
  useDownloadReturnOrderMutation,
  useLazyDownloadOrderDetailsQuery,
  useLazyDownloadPODetailsQuery,
} from '@zonofi/seller-rtk-store';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { BottomSheetModalWrapper, DownloadItem } from '../common';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { SortDirection, Strings } from '../constants';
import _ from 'lodash';
import { downloadCSVFile } from '../helpers';
import { ErrorVariants } from '../types';

interface InvoiceDownloadModalProps {
  orderNo: string;
  invoices: OrderInvoice[];
  summaryFileName: string;
  variant: 'order' | 'return' | 'po' | 'invoice';
  selectedId: string;
  customerId?: string;
  sellerWorkspaceId?: string;
}

export const InvoiceDownloadModal = forwardRef(
  (props: InvoiceDownloadModalProps, ref: Ref<BottomSheetModal>) => {
    const {
      invoices,
      orderNo,
      summaryFileName,
      variant,
      selectedId,
      customerId,
      sellerWorkspaceId,
    } = props;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[globalStyles.flex1]}
        >
          <InvoiceDownLoadView
            onClose={() => {
              ref.current?.close();
            }}
            summaryFileName={summaryFileName}
            invoices={invoices}
            orderNo={orderNo}
            selectedId={selectedId}
            variant={variant}
            customerId={customerId}
            sellerWorkspaceId={sellerWorkspaceId}
          />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

interface InvoiceDownloadViewProps extends InvoiceDownloadModalProps {
  onClose: () => void;
}
const InvoiceDownLoadView: React.FC<InvoiceDownloadViewProps> = ({
  invoices,
  orderNo,
  selectedId,
  variant,
  summaryFileName,
  onClose,
  customerId,
  sellerWorkspaceId,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [downloadInvoice, downloadInvoiceReponse] =
    useDownloadOrderInvoiceMutation();
  const [downloadOrderSummary, downloadOrderSummaryResponse] =
    useLazyDownloadOrderDetailsQuery();
  const [downloadPoSummary, downloadPoSummaryResponse] =
    useLazyDownloadPODetailsQuery();
  const [downloadReturnsSummary, downloadReturnsSummaryResponse] =
    useDownloadReturnOrderMutation();
  const [selectedInvoice, setSelectedInvoice] = useState<OrderInvoice>();
  const [isDownloadComplete, setIsDownloadComplete] = useState(false);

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

  const returnRequestBody = {
    customerId: selectedPrincipal?.inviteId,
    includeProduct: true,
    includeInvoice: true,
    downloadContentType: 'csv',
    includeComments: true,
    returnOrderId: selectedId,
    sortDirection: SortDirection.DESCENDING,
  };

  useEffect(() => {
    if (downloadInvoiceReponse?.isSuccess && downloadInvoiceReponse?.data) {
      const filename = (
        !downloadInvoiceReponse?.originalArgs?.allInvoices
          ? selectedInvoice?.invoiceId || ''
          : `${orderNo}_all_invoices`
      ).replace(/\//g, '_');
      onDownloadSuccess(filename, downloadInvoiceReponse?.data);
    }
  }, [downloadInvoiceReponse]);

  const downloadFile = () => {
    setIsDownloadComplete(false);
    switch (variant) {
      case 'order':
        downloadOrderSummary({
          workspaceId: selectedPrincipal?.principalWorkspaceId,
          orderId: selectedId,
          customerId: selectedPrincipal?.inviteId,
        });
        break;
      case 'po':
        downloadPoSummary({
          workspaceId: selectedPrincipal?.principalWorkspaceId,
          poFileId: selectedId,
        });
        break;
      case 'return':
        downloadReturnsSummary({
          principalWorkspaceId: selectedPrincipal?.principalWorkspaceId,
          body: {
            customerId: selectedPrincipal?.inviteId,
            includeProduct: true,
            includeInvoice: true,
            downloadContentType: 'csv',
            includeComments: true,
            returnOrderId: selectedId,
            sortDirection: SortDirection.DESCENDING,
          },
        });
        break;
      default:
        break;
    }
  };

  const getApiEndPoint = (variant: string) => {
    switch (variant) {
      case 'order':
        return `order/download/${
          selectedPrincipal.principalWorkspaceId || sellerWorkspaceId
        }?orderId=${selectedId}&downloadContentType=CSV&customerId=${
          selectedPrincipal?.inviteId || customerId
        }`;
      case 'po':
        return `poFile/download/${
          selectedPrincipal?.principalWorkspaceId || sellerWorkspaceId
        }?pofileId=${selectedId}`;
      case 'invoice':
        return `invoiceservice/invoices/download/${
          selectedPrincipal?.principalWorkspaceId || sellerWorkspaceId
        }?sellerWorkspaceId=${
          selectedPrincipal?.principalWorkspaceId || sellerWorkspaceId
        }`;
      case 'return':
        return `/claims/return-orders/download/${
          selectedPrincipal.principalWorkspaceId || sellerWorkspaceId
        }`;
      default:
        return '';
    }
  };

  const onDownloadSuccess = (filename: string, fileData: any) => {
    downloadCSVFile(filename, fileData);
    dispatch(
      showToast({
        canDisplay: true,
        responseStatus: '',
        message: `File ${filename} downloaded successfully`,
        type: ErrorVariants.SUCCESS,
      })
    );
    setIsDownloadComplete(true);
  };

  React.useEffect(() => {
    if (
      downloadReturnsSummaryResponse?.isSuccess &&
      downloadReturnsSummaryResponse?.data
    ) {
      onDownloadSuccess(summaryFileName, downloadReturnsSummaryResponse?.data);
    }
  }, [downloadReturnsSummaryResponse]);

  useEffect(() => {
    if (
      downloadOrderSummaryResponse?.isSuccess &&
      downloadOrderSummaryResponse?.data
    ) {
      onDownloadSuccess(summaryFileName, downloadOrderSummaryResponse?.data);
    }
  }, [downloadOrderSummaryResponse]);

  useEffect(() => {
    if (
      downloadPoSummaryResponse?.isSuccess &&
      downloadPoSummaryResponse?.data
    ) {
      onDownloadSuccess(summaryFileName, downloadPoSummaryResponse?.data);
    }
  }, [downloadPoSummaryResponse]);

  return (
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
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pH12]}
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
          {Strings.SAVE_X.replace(
            'X',
            invoices?.length > 0 ? Strings.INVOICES : _.startCase(variant)
          )}
        </Text>
        <TouchableOpacity
          onPress={() => {
            setIsDownloadComplete(false);
            downloadInvoiceFile(
              invoices.map(({ invoiceId }) => invoiceId),
              true
            );
          }}
          disabled={downloadInvoiceReponse?.isLoading}
        >
          {invoices?.length > 1 &&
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
                <DownloadItem
                  apiEndPoint={getApiEndPoint(variant)}
                  fileName={item.invoiceNumber || item?.invoiceId}
                  displayText={item?.invoiceNumber}
                  requestBody={{
                    invoiceIds: [item.invoiceId],
                    downloadType: 'AIOCD',
                    downloadFormat: 'text/csv',
                    includeHeaders: true,
                    includePayment: true,
                    startDate: '',
                    endDate: '',
                  }}
                  // onDownload={() => {
                  //   setSelectedInvoice(item);
                  //   downloadInvoiceFile([item?.invoiceId], false);
                  // }}
                  isLoading={
                    !downloadInvoiceReponse?.originalArgs?.allInvoices &&
                    item?.invoiceId === selectedInvoice?.invoiceId &&
                    downloadInvoiceReponse?.isLoading
                  }
                  disabled={downloadInvoiceReponse?.isLoading}
                  format="csv"
                  isDownloadComplete={isDownloadComplete}
                  onClose={onClose}
                />
              )}
              ItemSeparatorComponent={() => (
                <Divider style={[globalStyles.divider, globalStyles.mV10]} />
              )}
            />
          </View>
          <Divider style={[globalStyles.divider]} />
        </>
      )}
      {variant !== 'invoice' && (
        <View style={[globalStyles.pH24]}>
          <Text
            style={[
              globalStyles.poppinBold14,
              globalStyles.pV16,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.X_FILE.replace('X', _.startCase(variant))}
          </Text>
          <DownloadItem
            fileName={summaryFileName}
            apiEndPoint={getApiEndPoint(variant)}
            displayText={orderNo || Strings.NOT_AVAILABLE}
            // onDownload={downloadFile}
            isLoading={
              downloadReturnsSummaryResponse?.isLoading ||
              downloadPoSummaryResponse?.isLoading ||
              downloadOrderSummaryResponse?.isLoading
            }
            disabled={_.isEmpty(orderNo)}
            isDownloadComplete={isDownloadComplete}
            format={'csv'}
            requestBody={variant === 'return' ? returnRequestBody : null}
            onClose={onClose}
          />
        </View>
      )}
    </View>
  );
};
