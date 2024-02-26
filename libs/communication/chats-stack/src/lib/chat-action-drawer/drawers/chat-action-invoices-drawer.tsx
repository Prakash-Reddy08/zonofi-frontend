import React, { useEffect, useMemo, useState } from 'react';
import { ChatDrawer } from './chat-drawer';
import { ChatActionType, MessageType, ThemeContext } from '@zonofi/shared';
import {
  Invoice,
  dispatch,
  getChatActionDrawer,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import { ChatActionInvoiceCard } from '../cards/chat-action-invoice-card';

interface ChatActionDrawerProps {
  publishMessage: (type: MessageType, data: any, text?: string) => void;
}

export const ChatActionInvoicesDrawer: React.FC<ChatActionDrawerProps> = ({
  publishMessage,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [listOptions, setListOptions] = useState<any[]>([]);
  const [searchKey, setSearchKey] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<Invoice[]>([]);

  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const [invoiceListAPI, invoiceListAPIResponse] = useLazyGetInvoiceListQuery();

  const onCheckUnCheck = (item: Invoice) => {
    console.log(item);
    if (selectedOptions?.find((i) => i?.id === item?.id)) {
      setSelectedOptions((prevState) => {
        return [...(prevState?.filter((i) => i?.id !== item?.id) || [])];
      });
    } else {
      setSelectedOptions((prevState) => {
        return [...prevState, item];
      });
    }
  };

  const onCloseInvoiceDrawer = () => {
    setSelectedOptions([]);
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_PRICES,
        suggestions: [],
        orderId: null,
        customerId: '',
        timetoken: '',
      })
    );
  };

  const messageData = useMemo(() => {
    return selectedOptions.map((invoice) => {
      const {
        id,
        docNumber,
        invoiceDate,
        invoiceStatus,
        erpOrderNmber,
        paidAmount,
        dueDate,
        payments,
      } = invoice;

      return {
        id,
        docNumber,
        invoiceDate,
        invoiceStatus,
        erpOrderNmber,
        paidAmount,
        dueDate,
        payments,
      };
    });
  }, [selectedOptions]);

  useEffect(() => {
    if (actionDrawer?.open) {
      if (searchKey?.length) {
        invoiceListAPI({
          workspaceId: workspaceId,
          searchKey: searchKey,
        });
      } else {
        invoiceListAPI({
          workspaceId: workspaceId,
        });
      }
    }
  }, [actionDrawer?.open, searchKey]);

  useEffect(() => {
    if (invoiceListAPIResponse?.isSuccess && invoiceListAPIResponse?.data) {
      setListOptions(invoiceListAPIResponse?.data?.invoices);
    }
  }, [invoiceListAPIResponse]);

  return (
    <ChatDrawer
      isOpen={actionDrawer?.open}
      onCloseDrawer={onCloseInvoiceDrawer}
      search={{
        searchKey,
        onSearch: (text) => setSearchKey(text),
        placeholder: 'Search by invoice number',
        suggestions: [],
      }}
      headingText={actionDrawer?.type}
      list={listOptions}
      selectedOptions={selectedOptions}
      renderItem={(item, isSelected, isReview) => (
        <ChatActionInvoiceCard
          invoice={item}
          isSelected={isSelected}
          onCheckUnCheck={onCheckUnCheck}
          isReview={isReview}
        />
      )}
      publishMessage={() => {
        publishMessage(MessageType.INVOICE_LIST, messageData);
        onCloseInvoiceDrawer();
      }}
      isLoading={invoiceListAPIResponse?.isLoading}
      emptyStateMessage={'No invoices to list'}
    />
  );
};
