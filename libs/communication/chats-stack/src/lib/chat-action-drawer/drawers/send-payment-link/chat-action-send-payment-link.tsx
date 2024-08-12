import {
  BotMessage,
  SignedUrlResponse,
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  MessageType,
} from '@zonofi/seller-rtk-store';
import React, { useState } from 'react';
import { DrawerWrapper } from '../../drawer-wrapper';
import './send-payment.scss';
import { Theme, ThemeContext, ToastType, TostMsg, colors } from '@zonofi/shared';
import { Avatar } from '../../../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import Icon from 'react-native-easy-icon';
import { RequestPayment } from './request-payment';
import { PendingInvoiceList } from './pending-invoice-list';
import { sum } from 'lodash';
import moment from 'moment';
import { Toast } from '@zonofi/seller-design-system';
import Item from 'libs/seller/components/src/lib/Events/Item';


interface SendPaymentRequestMessage extends BotMessage {
  sendPaymentRequest: any;
  fileUrl: string;
}

interface ChatActionSendPaymentLinkProps {
  onPublishMessage: (
    type: MessageType,
    data: any,
    text?: string,
    isBot?: boolean,
    onSuccess?: () => void
  ) => void;
}

type ImageSelection = SignedUrlResponse & { id: string };

export const ChatActionSendPaymentLink: React.FC<
  ChatActionSendPaymentLinkProps
> = ({ onPublishMessage }) => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const currentChannel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { id, channelName, emojiId } = currentChannel || {};
  const { open } = actionDrawer;

  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const [openCard, setOpenCard] = useState(0);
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
    setOpenCard(1);
  };

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
    setOpenCard(0);
    setMode({ view: 'select', invoices: [], amount: 0 });
  };

  const publishMessage = (amount: number, url: string, note?: string) => {
    const sentPaymentRequestPayload = mode.invoices?.map((item) => ({
      amount: item.invoiceAmount,
      inviteId: item.inviteId,
      invoiceId: item.id,
      docNumber: item.docNumber,
      invoiceDate: item.invoiceDate,
    }));

    let sortedPaymentRequestPayload = sentPaymentRequestPayload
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

    if (mode.invoices.length === 0) {
      sortedPaymentRequestPayload = {
        //@ts-ignore
        amount,
        inviteId: currentChannel?.customerId,
      };
    }
    const data: SendPaymentRequestMessage = {
      type: 'PaymentRequest',
      intent: 'PaymentRequest',
      conversation: { id: currentChannel?.customerId },
      channelId: currentChannel?.id,
      inviteId: currentChannel?.customerId,
      workspaceId: workspaceId,
      text: 'Payment Request',
      //@ts-ignore
      sendPaymentRequest: sortedPaymentRequestPayload,
      fileUrl: url,
      //@ts-ignore
      amount,
      note,
    };
    if (mode.view === 'review' && mode.invoices.length !== 0) {
      //@ts-ignore
      data.sendPaymentRequest.invoice = mode.invoices;
    }
    onPublishMessage(MessageType.PAYMENT, data, '', true, onCloseActionDrawer);
  };

  const accordionData = [
    {
      title: 'Send payment request',
      subtitle:
        'Enter the invoice amount and send the payment request. You can also manage your QR code image from here to receive the payment.',
      component: (
        <RequestPayment
          publishMessage={publishMessage}
          selected={selected}
          setSelected={setSelected}
          setToastMsg={setToastMsg}
        />
      ),
      showSearch: false,
    },
    {
      title: 'Send payment request for the pending invoices',
      subtitle: 'Select invoices and send the payment request.',
      component: (
        <PendingInvoiceList onContinue={onContinue} searchKey={searchKey} setToastMsg={setToastMsg} />
      ),
      showSearch: true,
    },
  ];

  return (
    <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
      <main className="send-payment chat-drawer-main">
        <div className="header">
          <div className="title">
            <span className="heading" style={theme.fontConfig.regular}>
              {actionDrawer?.type + ` to`}
            </span>
            <span className="sub-heading" style={theme.fontConfig.semiBold}>
              <Avatar
                size="x_mini"
                title={channelName}
                id={id}
                emoji={emojiId}
              />
              {` ${channelName}`}
            </span>
          </div>
          <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onCloseActionDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
        {mode.view === 'select' ? (
          <div className="accordion-list">
            {accordionData.map(
              ({ title, subtitle, component, showSearch }, index) => {
                return (
                  <>
                    <div
                      className="accordion-item"
                      onClick={() => setOpenCard(index)}
                      style={
                        openCard === index ? styles.borderOpen : styles.border
                      }
                    >
                      <div className="header-card">
                        <div className="title">
                          <div style={styles.accordionTitle}>{title}</div>
                          <div style={styles.accordionSubtitle}>{subtitle}</div>
                        </div>
                        <div
                          className="container"
                          style={{ width: showSearch ? '50%' : '20%' }}
                        >
                          {showSearch && openCard === index && (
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
                          )}
                          <Icon
                            type="fontisto"
                            name={
                              index === openCard ? 'angle-up' : 'angle-down'
                            }
                            color={theme.secondary}
                            size={20}
                          />
                        </div>
                      </div>
                      {openCard === index && (
                        <div className="panel">{component}</div>
                      )}
                    </div>
                    {index !== accordionData.length - 1 && (
                      <div style={styles.orText}>Or</div>
                    )}
                  </>
                );
              }
            )}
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
                  size={20}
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
                setToastMsg={setToastMsg}
              />
            </div>
          </div>
        )}
      </main>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </DrawerWrapper>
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
