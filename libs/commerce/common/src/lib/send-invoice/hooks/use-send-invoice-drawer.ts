import { usePublishMessage } from '@zonofi/chats-common';
import {
  getFormattedAmount,
  MessagePayload,
  MessageType,
} from '@zonofi/common';
import {
  getUserId,
  getWorkspace,
  getWorkspaceId,
  TrackEventType,
  useAppSelector,
  useLazyGetInvoiceDetailsQuery,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { usePubNub } from 'pubnub-react';
import { useEffect, useMemo, useState } from 'react';
import uuid from 'react-native-uuid';
import { SendInvoice } from '../common/interface';

interface useSendInvoiceDrawerProps {
  invoiceId: string;
  drawerOpen: boolean;
}

export const useSendInvoiceDrawer = ({
  invoiceId,
  drawerOpen,
}: useSendInvoiceDrawerProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceData = useAppSelector(getWorkspace);
  const pubnub = usePubNub();
  const userId = useAppSelector(getUserId);
  const { publishMessage, publishBotMessage } = usePublishMessage();
  const [openDrawer, setOpenDrawer] = useState<boolean>(false);
  const [invoice, setInvoice] = useState<SendInvoice>({
    id: '',
    inviteId: '',
    invoiceAmount: '',
    receivedAmount: '',
    balanceAmount: '',
    invoiceRaisedBy: '',
    lrNumber: '',
    docNumber: '',
    dueDate: '',
    docs: '',
    invoiceDate: '',
    invoiceStatus: '',
    customerName: '',
    raisedBy: '',
  });
  const [getPaymentInvoiceByIdReq, getPaymentInvoiceByIdRes] =
    useLazyGetInvoiceDetailsQuery();
  const [trackEventAPI] = useTrackEventMutation();

  const messageData = useMemo(() => {
    const { id, docNumber, dueDate, invoiceAmount, docs, invoiceDate } =
      invoice;

    return {
      id,
      docNumber,
      dueDate,
      invoiceAmount,
      docs,
      invoiceDate,
    };
  }, [invoice]);

  const onPublishMessage = async (
    type: MessageType,
    data: any,
    text?: string,
    isBot?: boolean,
    onSuccess?: () => void
  ) => {
    console.log('atleast i am here', type, data, text, isBot, onSuccess);

    try {
      const messageId = uuid.v4() as string;

      const message = {
        cId: invoice.inviteId,
        sId: userId,
        type,
        _id: messageId,
        cAt: moment().valueOf(),
        user: {},
        _v: 2,
        data,
        text,
        source: '',
      };
      if (!isBot)
        await publishMessage(invoice.inviteId, message).then(() => {
          //@ts-ignore
          const trackEventType = TrackEventType.SEND_INVOICES;
          if (trackEventType) {
            trackEventAPI({ eventType: trackEventType });
          }
          // if (timetoken)
          //   pubnub.addMessageAction({
          //     channel: channelId,
          //     messageTimetoken: timetoken,
          //     action: { type: type, value: messageId },
          //   });
        });
      else {
        const trackEventType = TrackEventType.SEND_INVOICES;
        if (trackEventType) {
          trackEventAPI({ eventType: TrackEventType.SEND_INVOICES });
        }
        await publishBotMessage(workspaceId, data, onSuccess);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const sendInvoiceClick = () => {
    onPublishMessage(MessageType.INVOICE_LIST, messageData);
  };

  useEffect(() => {
    if (!drawerOpen) {
      setInvoice({
        id: '',
        inviteId: '',
        invoiceAmount: '',
        receivedAmount: '',
        balanceAmount: '',
        invoiceRaisedBy: '',
        lrNumber: '',
        docNumber: '',
        dueDate: '',
        docs: '',
        invoiceDate: '',
        invoiceStatus: '',
        customerName: '',
        raisedBy: '',
      });
    }
  }, [drawerOpen]);

  useEffect(() => {
    getPaymentInvoiceByIdReq({
      workspaceId: workspaceId,
      inviteId: invoiceId,
    });
  }, [invoiceId]);

  useEffect(() => {
    if (getPaymentInvoiceByIdRes?.isSuccess) {
      const data = getPaymentInvoiceByIdRes?.data;
      setOpenDrawer(true);
      const invoice = {
        id: data?.id,
        inviteId: data?.inviteId,
        invoiceAmount: getFormattedAmount(data?.invoiceAmount),
        receivedAmount: '',
        balanceAmount: getFormattedAmount(data?.outStandingAmount),
        invoiceRaisedBy: '',
        lrNumber: data?.LRNumber,
        docNumber: data?.docNumber || '',
        dueDate: data?.dueDate || '',
        docs: data?.docs || '',
        invoiceDate: data?.invoiceDate || '',
        invoiceStatus: data?.invoiceStatus || '',
        customerName: data?.customerName || '',
        raisedBy: workspaceData?.businessDetails?.legalName || '',
      };
      setInvoice(invoice);
    }
  }, [getPaymentInvoiceByIdRes]);
  return {
    openDrawer,
    invoice,
    sendInvoiceClick,
  };
};
