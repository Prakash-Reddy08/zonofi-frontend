import { MessageType } from '@zonofi/common';
import {
  BotMessage,
  ChannelTypeEnum,
  PaymentNotificationtype,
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
  useGetAccountsMutation,
  BankAccountsEditDetails,
  UpiIdEditingDetails,
  useLazyGetOneAccountQuery,
  useLazyDeleteBankAccountQuery,
  useLazyDeleteUpiIdQuery,
  Invoice,
  getSearchKey,
} from '@zonofi/seller-rtk-store';
import { sum } from 'lodash';

import { SHARED_SVGS, ThemeContext, ToastType, TostMsg } from '@zonofi/shared';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import moment from 'moment';
import _ from 'lodash';

export interface customerDetails {
  customerId?: string;
  customerName?: string;
  pendingAmount?: string;
  invoices: {
    invoiceDate: string;
    amount: number;
    inviteId: string;
    invoiceId: string;
    docNumber: string;
  }[];
}
interface SendPaymentRequestProps {
  fromInvoices_: boolean;
  onPublishMessage: (
    type: MessageType,
    data: any,
    text?: string,
    isBot?: boolean,
    onSuccess?: () => void
  ) => void;
  customerDetails?: customerDetails;
  multiSelection?: boolean;
}

interface SendPaymentRequestMessage extends BotMessage {
  sendPaymentRequest: any;
  fileUrl: string;
}

const BankAccountsEditDetailsInitialState = {
  accountHolderName: '',
  accountNumber: '',
  ifscCode: '',
  bankName: '',
  cfa: 'ALL',
  notificationType: null,
};

const UpiIdsEditDetailsInitialState = {
  upiId: '',
  phoneNumber: '',
  upiHolderName: '',
};

export const useSendPaymentRequest = (props: SendPaymentRequestProps) => {
  const { onPublishMessage, fromInvoices_, customerDetails, multiSelection } = props;
  const { theme } = React.useContext(ThemeContext); // Keeping it if required elsewhere
  const [getAccountsReq, getAccountsRes] = useGetAccountsMutation();
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [note, setNote] = useState('');
  const [amountValue, setAmountValue] = useState(
    customerDetails?.pendingAmount ?? ''
  );

  const [tab, setTab] = useState(0);
  const [selectedUPI, setSelectedUPI] = useState<string>('');
  const [selectedBank, setSelectedBank] = useState<string>('');
  const [openCard, setOpenCard] = useState(0);
  const [selectedInvoices, setSelectedInvoices] = useState<Invoice[]>([]);
  const [fromInvoices, setFromInvoices] = useState<boolean>(fromInvoices_);
  const searchKey = useAppSelector(getSearchKey);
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
  const [getOneAccountReq, getOneAccountRes] = useLazyGetOneAccountQuery();
  const [deleteBankAccountReq, deleteBankAccountRes] =
    useLazyDeleteBankAccountQuery();
  const [deleteUpiIdReq, deleteUpiIdRes] = useLazyDeleteUpiIdQuery();

  const [bankAccountsEditDetails, setBankAccountEditDetails] =
    useState<BankAccountsEditDetails>(BankAccountsEditDetailsInitialState);
  const [upiIdEditingDetails, setUpiIdEditingDetails] =
    useState<UpiIdEditingDetails>(UpiIdsEditDetailsInitialState);

  const { type } = currentChannelRes || {};
  const isIssue = type === ChannelTypeEnum.ISSUETHREAD;

  const [editDetails, setEditDetails] = useState<{
    id: string;
    editType: 'bankAccount' | 'upiId';
  }>({
    id: '',
    editType: 'bankAccount',
  });

  // Function to fetch account details
  const getAccountsDetails = () => {
    if (workspaceId) {
      getAccountsReq({
        params: { sellerWorkspaceId: workspaceId, workspaceId },
      });
    }
  };

  useEffect(() => {
    getAccountsDetails();
  }, [workspaceId, customerDetails]);

  useEffect(() => {
    customerDetails?.pendingAmount &&
      setAmountValue(customerDetails?.pendingAmount?.toString());
  }, [customerDetails]);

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

  const onEditClick = (id: string, editType: 'bankAccount' | 'upiId') => {
    setEditDetails({
      id: id,
      editType: editType,
    });
    setIsDrawerOpen(true);
  };

  const publishMessage = (amount: number, note?: string) => {
    const sentPaymentRequestPayload = !_.isUndefined(customerDetails?.invoices)
      ? customerDetails?.invoices
      : selectedInvoices?.map((item) => ({
          amount: item.invoiceAmount,
          inviteId: item.inviteId,
          invoiceId: item.id,
          docNumber: item.docNumber,
          invoiceDate: item.invoiceDate,
        })) ?? [];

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

    const getUpiDetails = (id: string) => {
      const item = getAccountsRes?.data?.upiAccounts?.find((x) => x?.id === id);
      const data = {
        upiId: item?.upiId,
        upiName: item?.upiAccountHolderName,
        qrCodeUrl: item?.qrCodeUrl ?? '',
      };
      return data;
    };

    const getBankDetails = (id: string) => {
      const item = getAccountsRes?.data?.bankAccounts?.find(
        (x) => x?.id === id
      );
      const data = {
        accountNumber: item?.accountNumber,
        accountHolderName: item?.accountHolderName,
        ifscCode: item?.ifscCode,
        bankName: item?.bankName,
      };

      return data;
    };
    const data: SendPaymentRequestMessage = {
      type: 'PaymentRequest',
      intent: 'PaymentRequest',
      conversation: { id: currentChannel?.customerId || '' },
      ...(currentChannel?.id ? { channelId: currentChannel?.id } : {}),
      ...(currentChannel?.customerId || customerDetails?.customerId
        ? {
            inviteId: customerDetails?.customerId || currentChannel?.customerId,
          }
        : {}),
      workspaceId: workspaceId,
      text: 'Payment Request',
      sendPaymentRequest: {
        invoiceList: sortedPaymentRequestPayload,
        ...(!_.isEmpty(selectedUPI)
          ? { upiAccount: getUpiDetails(selectedUPI) }
          : {}),
        ...(!_.isEmpty(selectedBank)
          ? { bankAccount: getBankDetails(selectedBank) }
          : {}),
      },
      //@ts-ignore
      amount,
      note,
    };
    onPublishMessage(MessageType.PAYMENT, data, '', true, onCloseActionDrawer);
  };

  const tabs = [
    { tabName: 'Request', tabIcon: '' },
    { tabName: 'Invoices', tabIcon: '' },
  ];

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setBankAccountEditDetails(BankAccountsEditDetailsInitialState);
    setUpiIdEditingDetails(UpiIdsEditDetailsInitialState);
  };

  const onOpenDrawer = () => {
    setIsDrawerOpen(true);
  };

  const onDeleteBankAccountClick = (id: string) => {
    deleteBankAccountReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      id: id,
    });
  };

  const onDeleteUpiIdClick = (id: string) => {
    deleteUpiIdReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      id: id,
    });
  };

  useEffect(() => {
    if (deleteBankAccountRes?.isSuccess) {
      getAccountsDetails();
    }
  }, [deleteBankAccountRes]);

  useEffect(() => {
    if (deleteUpiIdRes?.isSuccess) {
      getAccountsDetails();
    }
  }, [deleteUpiIdRes]);

  useEffect(() => {
    if (getOneAccountRes?.isSuccess) {
      setBankAccountEditDetails({
        accountHolderName: getOneAccountRes?.data?.accountHolderName || '',
        accountNumber: getOneAccountRes?.data?.accountNumber || '',
        ifscCode: getOneAccountRes?.data?.IFSCCode || '',
        bankName: getOneAccountRes?.data?.bankName || '',
        cfa: getOneAccountRes?.data?.cfa,
        notificationType: getOneAccountRes?.data?.notificationType,
      });

      setUpiIdEditingDetails({
        upiId: getOneAccountRes?.data?.upiId || '',
        phoneNumber: getOneAccountRes?.data?.mobileNo || '',
        upiHolderName: getOneAccountRes?.data?.upiAccountHolderName || '',
      });

      setIsDrawerOpen(true);
    }
  }, [getOneAccountRes]);

  const upiActions = [
    {
      text: 'View',
      icon: SHARED_SVGS.EyeSvg,
      onClick: (id) => {},
    },
    {
      text: 'Edit',
      icon: SHARED_SVGS.EditPencilIcon,
      onClick: (id) => {
        onEditClick(id, 'upiId');
        onDeleteUpiIdClick(id);
      },
    },
    {
      text: 'Delete',
      icon: SHARED_SVGS.DeleteIcon,
      onClick: (id) => {
        onDeleteUpiIdClick(id);
      },
    },
  ];
  const bankActions = [
    {
      text: 'Edit',
      icon: SHARED_SVGS.EditPencilIcon,
      onClick: (id) => {
        onEditClick(id, 'bankAccount');
      },
    },
    {
      text: 'Delete',
      icon: SHARED_SVGS.DeleteIcon,
      onClick: (id) => {
        onDeleteBankAccountClick(id);
      },
    },
  ];

  const onSendPaymentRequest = () => {
    if (!currentChannel?.isLockedCustomer) {
      publishMessage(Number(amountValue), note);
    } else {
      setToastMsg &&
        setToastMsg({
          toast: true,
          toastType: ToastType.ERROR,
          msg: `${currentChannel?.channelName ?? 'customer'} is Locked`,
          title: `Error`,
        });
    }
  };

  const buttonDisabled = useMemo(
    () =>
     (multiSelection ? false : _.isEmpty(amountValue)) ||
      (_.isEmpty(selectedUPI) && _.isEmpty(selectedBank)),
    [amountValue, selectedBank, selectedUPI]
  );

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
    onContinue,
    onCloseActionDrawer,
    actionDrawer,
    selectedBank,
    setSelectedBank,
    selectedUPI,
    setSelectedUPI,
    isDrawerOpen,
    closeDrawer,
    getAccountsDetails,
    getAccountsLoading: getAccountsRes?.isLoading,
    upiActions,
    bankActions,
    onOpenDrawer,
    onSendPaymentRequest,
    buttonDisabled,
    selectedInvoices,
    setSelectedInvoices,
    fromInvoices,
    setFromInvoices,
    setEditDetails,
    editDetails,
  };
};
