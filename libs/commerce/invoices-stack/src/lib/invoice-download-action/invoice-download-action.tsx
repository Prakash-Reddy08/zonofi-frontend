import React, { useContext, useEffect, useState } from 'react';
import {
  AlertMessage,
  Button,
  CheckListItem,
  CustomPopUp,
  CustomFooter,
  CustomSvg,
  SHARED_SVGS,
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
  BotMessage,
  dispatch,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  SignedUrlResponse,
  updateChatActionDrawer,
  updateCurrentChannel,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
  useLazyGetSignedUrlListQuery,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { ZoButton } from '@zonofi/zo-components';
import { ChatActionType, MessageType } from '@zonofi/common';
import { InvoicesKebabMenu } from './invoices-kebab-menu';
import moment from 'moment';
import { InvoiceDownloadOptions } from './invoice-download-options/invoice-download-options';
import { Tooltip } from '@mui/material';
import { SegmentActionsFooter } from '@zonofi/seller-design-system';

type ImageSelection = SignedUrlResponse & { id: string };

export interface SelectedInvoiceIds {
  id: string;
  docNumber: string;
  inviteId: string;
  amount: string;
  invoiceDate: string;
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
  setSelectedInvoiceIds?: React.Dispatch<
    React.SetStateAction<
      {
        id: '';
        docNumber: '';
        inviteId: '';
        amount: '';
        invoiceDate: '';
      }[]
    >
  >;
  fromDetails?: boolean;
  onOpenSendPRDrawer?: () => void;
  bulkInvoiceDownload?: boolean;
  bulkSendPaymentRequest?: boolean;
  removeCheckboxes?: () => void;
  onPublishMessage?: (
    type: MessageType,
    data: any,
    text?: string,
    isBot?: boolean,
    onSuccess?: () => void
  ) => void;
  bulkSendPayment?: () => void;
  individualInvoiceStatus?: string;
  onOpenSendInvoiceDrawer?: () => void;
  openPaymentReminderDrawer?: boolean;
  setOpenPaymentReminderDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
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
  setSelectedInvoiceIds,
  fromDetails = false,
  onOpenSendPRDrawer,
  bulkInvoiceDownload,
  bulkSendPaymentRequest,
  removeCheckboxes,
  onPublishMessage,
  bulkSendPayment,
  individualInvoiceStatus,
  onOpenSendInvoiceDrawer,
  openPaymentReminderDrawer,
  setOpenPaymentReminderDrawer,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [highlight, setHighlight] = useState(false);
  const [downloadType, setDownloadType] = useState<DownloadType>(
    DownloadType.AIOCD
  );
  const [includeHeaders, setIncludeHeaders] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [downloadInvoice, downloadInvoiceResponse] =
    useDownloadOrderInvoiceMutation();
  const [fetch, response] = useLazyGetSignedUrlListQuery();
  const [qrImage, setQrImage] = useState<ImageSelection>();
  const [selectedId, setSelectedIds] = useState(SelectedType.WITHOUT_HEADER);
  const [popupOpen, setPopupOpen] = useState<boolean>(false);
  const isDisable = selectedInvoiceIds?.some(
    (x) => x?.id === downLoadOptions?.invoiceIds[0]
  );
  const [closeHovered, setCloseHovered] = useState<boolean>(false);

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

  const publishMessage = (url: string, note?: string) => {
    let amount = 0;
    const sentPaymentRequestPayload = selectedInvoiceIds?.map((item) => {
      amount += Number(item?.amount);
      return {
        amount: item?.amount,
        inviteId: item?.inviteId,
        invoiceId: item?.id,
        docNumber: item?.docNumber,
        invoiceDate: moment(item?.invoiceDate).format('Do MMM YYYY'),
      };
    });
    const data: any = {
      type: 'PaymentRequest',
      intent: 'PaymentRequest',
      conversation: { id: selectedInvoiceIds[0].inviteId },
      inviteId: selectedInvoiceIds[0].inviteId,
      workspaceId: workspaceId,
      text: 'Payment Request',
      sendPaymentRequest: sentPaymentRequestPayload,
      fileUrl: url,
      //@ts-ignore
      amount,
      note,
    };
    onPublishMessage?.(MessageType.PAYMENT, data, 'Payment Request', true);
  };

  const handleDownload = async (
    id: string,
    docNumber: string,
    inviteId: string,
    amount: string
  ) => {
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

  const sendInvoiceClick = () => {
    onOpenSendInvoiceDrawer && onOpenSendInvoiceDrawer();
  };

  const kebabMenuOptions = [
    {
      text: 'Invoice Download',
      icon: SVGS.DownloadBlue,
      onClick: () => fetchDownload(),
    },
    {
      text: 'Send Payment Request',
      icon: SHARED_SVGS.SendArrowBlack,
      onClick: (inviteId: string) => {
        if (individualInvoiceStatus && individualInvoiceStatus !== 'PD') {
          onOpenSendPRDrawer && onOpenSendPRDrawer();
          dispatch(
            updateChatActionDrawer({
              open: true,
              type: ChatActionType.SEND_INVOICES,
            })
          );
        }
      },
    },
    {
      text: 'Send Invoice',
      icon: SHARED_SVGS.SendArrowBlack,
      onClick: () => {
        sendInvoiceClick();
      },
    },
    {
      text: 'Send Payment Remainder',
      icon: SHARED_SVGS.ReminderIcon,
      onClick: () => {
        setOpenPaymentReminderDrawer?.(true);
      },
    },
  ];

  const fetchUploadedFiles = () => {
    fetch({
      id: 'payment',
      destination: 'workspaces',
      path: `workspaces/${workspaceId}`,
    });
  };

  useEffect(() => {
    fetchUploadedFiles();
  }, []);

  useEffect(() => {
    if (response?.isSuccess && response?.data) {
      const qrFiles = response?.data?.map((item, index) => ({
        ...item,
        id: index.toString(),
      }));
      setQrImage(qrFiles?.[0]);
    }
  }, [response]);

  useEffect(() => {
    if (downloadInvoiceResponse?.isSuccess) {
      removeCheckboxes?.();
    }
  }, [downloadInvoiceResponse, removeCheckboxes]);

  return isFooter ? (
    bulkInvoiceDownload ? (
      <div
        style={{
          margin: '0px 8px 8px 8px',
          padding: '0px 12px 8px 12px',
          backgroundColor: '#ffffff',
        }}
      >
        <div
          className="customer-selection-bar primary-font-regular"
          style={{ backgroundColor: '#132C45' }}
        >
          <div className="left">
            <span className="customer-info">
              {selectedInvoiceIds?.length} Invoices Selected
            </span>
            {selectedInvoiceIds?.length !== 0 && (
              <span
                className="primary-font-regular"
                onClick={() =>
                  setSelectedInvoiceIds && setSelectedInvoiceIds([])
                }
                style={{ color: 'red', cursor: 'pointer' }}
              >
                Clear Selection
              </span>
            )}
          </div>
          <div className="right">
            <CustomPopUp
              open={popupOpen}
              onOpen={() => setPopupOpen(true)}
              onClose={() => setPopupOpen(false)}
              icon={
                <ZoButton
                  onClick={() => {}}
                  label={'Download'}
                  endIcon={<SHARED_SVGS.DownloadWhite />}
                  style={{ width: '120px' }}
                />
              }
              event={'click'}
              position={'top right'}
              content={
                <InvoiceDownloadOptions
                  withHeaderClick={() => {
                    setIncludeHeaders(false);
                    selectedInvoiceIds?.map(
                      async (invoice) =>
                        await handleDownload(
                          invoice.id,
                          invoice.docNumber,
                          invoice.inviteId,
                          invoice.amount
                        )
                    );
                  }}
                  withoutHeaderClick={() => {
                    setIncludeHeaders(true);
                    selectedInvoiceIds?.map(
                      async (invoice) =>
                        await handleDownload(
                          invoice.id,
                          invoice.docNumber,
                          invoice.inviteId,
                          invoice.amount
                        )
                    );
                  }}
                />
              }
            />
            <Tooltip
              style={{
                padding: '8px 12px',
                fontSize: '14px',
              }}
              title="Esc to Close"
              arrow
            >
              <div
                style={{
                  ...styles.cancel,
                  ...(closeHovered ? styles.hovered : {}),
                }}
                onMouseEnter={() => setCloseHovered(true)}
                onMouseLeave={() => setCloseHovered(false)}
                onClick={() => removeCheckboxes?.()}
              >
                {!closeHovered ? (
                  <img src={SHARED_SVGS.CloseWhiteIcon} alt="" />
                ) : (
                  <img src={SHARED_SVGS.CloseBlueIcon} alt="" />
                )}
              </div>
            </Tooltip>
          </div>
        </div>
      </div>
    ) : (
      bulkSendPaymentRequest && (
        <div
          style={{
            margin: '0px 8px 8px 8px',
            padding: '0px 12px 8px 12px',
            backgroundColor: '#ffffff',
          }}
        >
          <div
            className="customer-selection-bar primary-font-regular"
            style={{ backgroundColor: '#132C45' }}
          >
            <div className="left">
              <span className="customer-info">
                {selectedInvoiceIds?.length} Invoices Selected
              </span>
              {selectedInvoiceIds?.length !== 0 && (
                <span
                  className="primary-font-regular"
                  onClick={() =>
                    setSelectedInvoiceIds && setSelectedInvoiceIds([])
                  }
                  style={{ color: 'red', cursor: 'pointer' }}
                >
                  Clear Selection
                </span>
              )}
            </div>
            <div className="right">
              <button
                className={`select-segments-btn btn ${
                  selectedInvoiceIds?.length === 0 && 'btn-disable'
                }`}
                onClick={() => {
                  removeCheckboxes?.();
                  bulkSendPayment && bulkSendPayment();
                }}
                disabled={selectedInvoiceIds?.length === 0}
              >
                <span>Select Payment Method</span>{' '}
                {selectedInvoiceIds?.length === 0 ? (
                  <img src={SHARED_SVGS.SendArrowBlack} alt="" />
                ) : (
                  <img src={SHARED_SVGS.PublishIcon} alt="" />
                )}
              </button>
              <Tooltip
                style={{
                  padding: '8px 12px',
                  fontSize: '14px',
                }}
                title="Esc to Close"
                arrow
              >
                <div
                  style={{
                    ...styles.cancel,
                    ...(closeHovered ? styles.hovered : {}),
                  }}
                  onMouseEnter={() => setCloseHovered(true)}
                  onMouseLeave={() => setCloseHovered(false)}
                  onClick={() => removeCheckboxes?.()}
                >
                  {!closeHovered ? (
                    <img src={SHARED_SVGS.CloseWhiteIcon} alt="" />
                  ) : (
                    <img src={SHARED_SVGS.CloseBlueIcon} alt="" />
                  )}
                </div>
              </Tooltip>
            </div>
          </div>
        </div>
      )
    )
  ) : (
    <InvoicesKebabMenu
      individualInvoiceStatus={individualInvoiceStatus}
      options={kebabMenuOptions}
    />
  );
};

export default InvoiceDownloadAction;

const styles = {
  cancel: {
    width: '44px',
    height: '44px',
    borderRadius: '2px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  hovered: {
    backgroundColor: '#EBF6FD',
  },
};
