import React, { useContext, useEffect, useState } from 'react';
import {
  AlertMessage,
  Button,
  CheckListItem,
  CustomPopUp,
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
import { CustomFooter } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';
import { ZoButton } from '@zonofi/zo-components';
import { ChatActionType, MessageType } from '@zonofi/common';
import { InvoicesKebabMenu } from './invoices-kebab-menu';
import moment from 'moment';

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
        onOpenSendPRDrawer && onOpenSendPRDrawer();
        dispatch(
          updateChatActionDrawer({
            open: true,
            type: ChatActionType.SEND_INVOICES,
          })
        );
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

  return isFooter ? (
    bulkInvoiceDownload ? (
      <CustomFooter
        left={
          <Text
            style={{
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            {`${selectedInvoiceIds.length} Selected`}{' '}
            <span
              className="primary-font-regular"
              onClick={() => setSelectedInvoiceIds?.([])}
              style={{ color: 'red', cursor: 'pointer' }}
            >
              Clear Selection
            </span>
          </Text>
        }
        right={
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              minWidth: 680,
            }}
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
            <ZoButton
              onClick={() => removeCheckboxes && removeCheckboxes()}
              label={'Cancel'}
              endIcon={<img src={SHARED_SVGS.CloseRed} alt="" />}
              size="small"
              style={{
                backgroundColor: 'transparent',
                border: '1px solid red',
                borderRadius: '4px',
                color: '#000',
                padding: '12px 16px',
                marginRight: '10px',
              }}
            />
            <Button
              variant={'gradient'}
              text={'Download'}
              onPress={() => {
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
        top={'60%'}
      />
    ) : (
      bulkSendPaymentRequest && (
        <CustomFooter
          left={
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {`${selectedInvoiceIds.length} selected`}{' '}
              <span
                className="primary-font-regular"
                onClick={() => setSelectedInvoiceIds?.([])}
                style={{ color: 'red', cursor: 'pointer' }}
              >
                Clear Selection
              </span>
            </Text>
          }
          right={
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                minWidth: 250,
              }}
            >
              <ZoButton
                onClick={() => removeCheckboxes && removeCheckboxes()}
                label={'Cancel'}
                endIcon={<img src={SHARED_SVGS.CloseRed} alt="" />}
                size="medium"
                style={{
                  backgroundColor: 'transparent',
                  border: '1px solid #DD360C',
                  borderRadius: '4px',
                  color: '#DD360C',
                  padding: '12px 16px',
                  width: '120px',
                }}
              />
              <ZoButton
                onClick={() => {
                  removeCheckboxes?.();
                  publishMessage(qrImage?.file, '');
                }}
                label={'Send'}
                endIcon={
                  selectedInvoiceIds?.length === 0 ? (
                    <img src={SHARED_SVGS.SendArrowBlack} alt="" />
                  ) : (
                    <img src={SHARED_SVGS.PublishIcon} alt="" />
                  )
                }
                size="medium"
                disabled={selectedInvoiceIds?.length === 0}
                style={{
                  padding: '12px 16px',
                  borderRadius: '4px',
                  width: '120px',
                }}
              />
            </View>
          }
          top={'60%'}
        />
      )
    )
  ) : (
    <InvoicesKebabMenu options={kebabMenuOptions} />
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
