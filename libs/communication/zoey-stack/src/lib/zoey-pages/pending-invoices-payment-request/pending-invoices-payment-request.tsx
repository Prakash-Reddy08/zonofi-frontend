import {
  BotMessage,
  dispatch,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  updateZoeyScreen,
  SignedUrlResponse,
} from '@zonofi/seller-rtk-store';
import React, { useState } from 'react';
import './send-payment-request.scss';
import { Theme, ThemeContext, colors } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import Icon from 'react-native-easy-icon';
import { RequestPayment } from './request-payment';
import { PendingInvoiceList } from './pending-invoice-list';
import { sum } from 'lodash';
import { ZoeyPageContainer } from '../../zoey-components';
import moment from 'moment';
import { MessageType } from '@zonofi/common';

interface SendPaymentRequestItem {
  amount: number;
  note?: string;
  invoice?: { id: string; docNumber: string }[];
  inviteId?: string;
}
interface SendPaymentRequestMessage extends BotMessage {
  sendPaymentRequest: Array<SendPaymentRequestItem>;
  fileUrl: string;
}

interface ChatActionSendPaymentRequestProps {
  onPublishMessage: (
    type: MessageType,
    data: any,
    text?: string,
    isBot?: boolean,
    onSuccess?: () => void
  ) => void;
}

type ImageSelection = SignedUrlResponse & { id: string };

export interface paymentRequestSuccess {
  id: string;
  success: boolean;
}

export const ChatActionSendPaymentRequest: React.FC<
  ChatActionSendPaymentRequestProps
> = ({ onPublishMessage }) => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);

  const currentChannel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedCustomers, setSelectedCustomers] = useState<string[]>([]);
  const [paymentRequestSuccess, setPaymentRequestSuccess] = useState<
    paymentRequestSuccess[]
  >([]);

  const [mode, setMode] = useState<{
    view: 'select' | 'review';
    invoices: {
      id: string;
      docNumber: string;
      invoiceDate: string;
      invoiceAmount: number;
      inviteId: string;
    }[];
    amount: number;
  }>({ view: 'select', invoices: [], amount: 0 });
  const [selected, setSelected] = useState<ImageSelection>();
  const [searchKey, setSearchKey] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string>('');

  const onContinue = (
    invoices: {
      id: string;
      docNumber: string;
      invoiceAmount: number;
      invoiceDate: string;
      inviteId: string;
    }[]
  ) => {
    setMode({
      view: 'review',
      invoices,
      amount: sum(invoices.map((x) => x.invoiceAmount)),
    });
  };

  const onBack = () => {
    setMode({ ...mode, view: 'select' });
  };

  const onCloseActionDrawer = () => {
    setMode({ view: 'select', invoices: [], amount: 0 });

    setPaymentRequestSuccess((prevState) => {
      const filteredState = prevState?.map((x) => {
        if (x?.id === selectedId) {
          return { ...x, success: true };
        } else {
          return x;
        }
      });
      return filteredState;
    });
  };

  const publishMessage = (amount: number, url: string, note?: string) => {
    const sentPaymentRequestPayload = mode.invoices?.map((item) => ({
      amount: item.invoiceAmount,
      inviteId: item.inviteId,
      invoiceId: item.id,
      docNumber: item.docNumber,
      invoiceDate: item.invoiceDate,
    }));

    const sortedPaymentRequestPayload = sentPaymentRequestPayload
      .sort((a, b) => {
        const dateA = moment(a.invoiceDate);
        const dateB = moment(b.invoiceDate);
        //@ts-ignore
        return dateB - dateA;
      })
      .map((item) => ({
        ...item,
        invoiceDate: moment(item.invoiceDate).format('Do MMM YYYY'),
      }));

    const data: SendPaymentRequestMessage = {
      type: 'PaymentRequest',
      intent: 'PaymentRequest',
      conversation: { id: selectedCustomers[0] ?? '' },
      channelId: currentChannel?.id,
      inviteId: selectedCustomers[0] ?? '',
      workspaceId: workspaceId,
      text: 'Payment Request',
      sendPaymentRequest: sortedPaymentRequestPayload,
      fileUrl: url,
    };
    if (mode.view === 'review' && mode.invoices.length !== 0) {
      // data.sendPaymentRequest.invoice = mode.invoices;
    }
    onPublishMessage(MessageType.PAYMENT, data, 'Payment Request', true, onCloseActionDrawer);
  };

  return (
    <ZoeyPageContainer>
      <div className="zoey-pending-invoices" style={{ width: '100%' }}>
        <div className="zoey-pending-invoices-header">
          <div
            className="zoey-pending-invoices-header-action"
            onClick={() => {
              if (mode.view === 'select') {
                dispatch(updateZoeyScreen('chat'));
              } else {
                setMode({ ...mode, view: 'select' });
              }
            }}
          >
            <COMMS_SVGS.RightArrow className="arrow" />
            <span style={{ ...theme.fontConfig.semiBold, ...{ fontSize: 16 } }}>
              Back
            </span>
          </div>
        </div>
        {mode.view === 'select' ? (
          <div className="accordion-list">
            <div
              className="accordion-item"
              // style={styles.borderOpen}
            >
              <div className="header-card">
                <div className="title">
                  <div style={styles.accordionTitle}>
                    Send payment request for the pending invoices
                  </div>
                  <div style={styles.accordionSubtitle}>
                    Select invoices and send the payment request.
                  </div>
                </div>
                <div className="container" style={{ width: '50%' }}>
                  <div className="search_bar">
                    <COMMS_SVGS.Search className="icon" />
                    <input
                      onChange={(e) => {
                        setSearchKey(e.target.value);
                      }}
                      placeholder={'Search with invoice number'}
                      style={theme.fontConfig.regular}
                      value={searchKey}
                    />
                    {searchKey?.length !== 0 && (
                      <COMMS_SVGS.CloseCross
                        className="close-icon"
                        onClick={() => setSearchKey('')}
                      />
                    )}
                  </div>
                </div>
              </div>

              <div className="panel">
                <PendingInvoiceList
                  onContinue={onContinue}
                  searchKey={searchKey}
                  setSelectedCustomers={setSelectedCustomers}
                  setSelectedId={setSelectedId}
                  selectedId={selectedId}
                  paymentRequestSuccess={paymentRequestSuccess}
                  setPaymentRequestSuccess={setPaymentRequestSuccess}
                  // invoiceIds={}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="review-view">
            <div style={styles.reviewHeader}>
              <div
                style={{ marginRight: 8, cursor: 'pointer' }}
                onClick={onBack}
              >
                <Icon
                  type="ionicon"
                  name="chevron-back"
                  color={theme.text.primary}
                  size={18}
                />
              </div>
              Payment request for pending {mode.invoices.length} invoices
            </div>
            <div className="panel">
              <RequestPayment
                publishMessage={publishMessage}
                amount={mode.amount}
                selected={selected}
                setSelected={setSelected}
              />
            </div>
          </div>
        )}
      </div>
    </ZoeyPageContainer>
  );
};

type styleKeys =
  | 'accordionTitle'
  | 'accordionSubtitle'
  | 'orText'
  | 'border'
  | 'borderOpen'
  | 'reviewHeader';

const getStyles = (theme: Theme): Record<styleKeys, React.CSSProperties> => ({
  accordionTitle: {
    ...theme.fontConfig.semiBold,
    color: theme.text.primary,
    fontSize: 16,
  },
  accordionSubtitle: {
    ...theme.fontConfig.regular,
    color: colors.gray.primary,
    fontSize: 12,
    letterSpacing: -0.12,
  },
  orText: {
    ...theme.fontConfig.semiBold,
    color: theme.text.primary,
    fontSize: 14,
    textAlign: 'center',
  },
  border: {
    border: '1px solid #dfe0e0',
  },
  borderOpen: {
    border: `1px solid ${theme.secondary}`,
    boxShadow: '0px 3px 6px #00000029',
  },
  reviewHeader: {
    ...theme.fontConfig.semiBold,
    fontSize: 16,
    color: theme.text.primary,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    display: 'flex',
  },
});
