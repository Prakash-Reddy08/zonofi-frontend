import React, { useEffect, useState } from 'react';
import { ChatDrawer } from './chat-drawer';
import { ActionDrawer, ThemeContext } from '@zonofi/shared';
import {
  Invoice,
  getWorkspaceId,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import { ChatActionInvoiceCard } from '../cards/chat-action-invoice-card';

interface ChatActionDrawerProps {
  actionDrawer: ActionDrawer;
  onCloseDrawer: any;
}

export const ChatActionInvoicesDrawer: React.FC<ChatActionDrawerProps> = ({
  actionDrawer,
  onCloseDrawer,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [listOptions, setListOptions] = useState<any[]>([]);
  const [searchKey, setSearchKey] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<Invoice[]>([]);

  const workspaceId = useAppSelector(getWorkspaceId);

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
    onCloseDrawer();
  };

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
      publishMessage={onCloseInvoiceDrawer}
      isLoading={invoiceListAPIResponse?.isLoading}
      emptyStateMessage={'No invoices to list'}
    />
  );
};
