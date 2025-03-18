import { MessageType } from '@zonofi/common';
import {
  BotMessage,
  ChannelTypeEnum,
  closeChatActionDrawer,
  dispatch,
  getAllChannelsAndThreads,
  getChatActionDrawer,
  getCurrentChannel,
  getCurrentChannelId,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  useLazyGetAccountsQuery,
} from '@zonofi/seller-rtk-store';
import { sum } from 'lodash';

import { ThemeContext, ToastType, TostMsg } from '@zonofi/shared';
import React, { useCallback, useEffect, useState } from 'react';
import moment from 'moment';

interface SendPaymentRequestProps {
  onPublishMessage: (
    type: MessageType,
    data: any,
    text?: string,
    isBot?: boolean,
    onSuccess?: () => void
  ) => void;
}

interface SendPaymentRequestMessage extends BotMessage {
  sendPaymentRequest: any;
  fileUrl: string;
}

export const useSendPaymentRequest = (props: SendPaymentRequestProps) => {

  const { onPublishMessage } = props
  const { theme } = React.useContext(ThemeContext); // Keeping it if required elsewhere
  const [getAccountsReq, getAccountsRes] = useLazyGetAccountsQuery();

  const [note, setNote] = useState('');
  const [amountValue, setAmountValue] = useState('');
  const [searchKey, setSearchKey] = useState<string>('');
  const [tab, setTab] = useState(0);
  const [selectedUPI, setSelectedUPI] = useState<string>('');
  const [selectedBank, setSelectedBank] = useState<string>('');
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

  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { open } = actionDrawer;

  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });
  const channelId = useAppSelector(getCurrentChannelId);
  const currentChannelRes = getAllChannelsAndThreads(store.getState())[
    channelId
  ];

  const { type } = currentChannelRes || {};
  const isIssue = type === ChannelTypeEnum.ISSUETHREAD;

  useEffect(() => {
    setAmountValue(mode?.amount ? mode?.amount.toString() : '')
  },[mode])


  // Function to fetch account details
  const getAccountsDetails = useCallback(() => {
    if (workspaceId) {
      getAccountsReq({ params: { sellerWorkspaceId: workspaceId } });
    }
  }, [workspaceId, getAccountsReq]);

  useEffect(() => {
    getAccountsDetails();
  }, [getAccountsDetails]);

  // Extracting UPI Accounts
  const upiAccounts =
    getAccountsRes?.data?.upiAccounts?.map((x) => ({
      id: x?.id,
      name: x?.upiAccountHolderName,
      upiId: x?.upiId,
    })) || [];

  // Extracting Bank Accounts
  const bankAccounts =
    getAccountsRes?.data?.bankAccounts?.map((x) => ({
      id: x?.id,
      bankName: x?.bankName,
      accountName: x?.accountHolderName,
      accountNumber: x?.accountNumber,
      branchCode: x?.ifscCode,
    })) || [];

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
          return dateB.diff(dateA);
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
        ...(isIssue && { channelType: 'issue' }),
        conversation: { id: currentChannel?.customerId || '' },
        channelId: currentChannel?.id,
        inviteId: currentChannel?.customerId || '',
        workspaceId: workspaceId,
        text: 'Payment Request',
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
    
  const tabs = [
    { tabName: 'Request', tabIcon: '' },
    { tabName: 'Invoices', tabIcon: '' },
  ];  

  return {
    upiAccounts,
    bankAccounts,
    amountValue, 
    setAmountValue,
    note, 
    setNote,
    toastMsg, 
    setToastMsg,
    open,
    tab,
    setTab,
    tabs,
    openCard, 
    setOpenCard,
    currentChannel,
    isIssue,
    theme,
    searchKey,
    setSearchKey,
    onContinue,
    publishMessage,
    onCloseActionDrawer,
    actionDrawer,
    mode,
    onBack,
    selectedBank, 
    setSelectedBank,
    selectedUPI, 
    setSelectedUPI,
  };
};
