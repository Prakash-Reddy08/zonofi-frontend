import React from 'react';
import { getSendInvoiceType, useAppSelector } from '@zonofi/zono-money-store';
import { InvoiceList } from '../invoice-list/invoice-list';
import { useInvoiceList } from '../hooks';
import './invoice-list-screen-content.scss';

export const InvoiceListScreenContent: React.FC = () => {
  const sendInvoicesType = useAppSelector(getSendInvoiceType);

  const {
    isLoading,
    invoiceData,
    lastPath,
    onInvoiceItemPress,
    lastItemRef,
    setSelectInvoice,
    handleSendBulkInvoice,
    searchKey,
    showSearch,
    onSearchCancel,
    isEndOfList,
    onScroll,
    chips,
  } = useInvoiceList();

  return (
    <InvoiceList
      isLoading={isLoading}
      invoiceData={invoiceData}
      lastPath={lastPath}
      onInvoiceItemPress={onInvoiceItemPress}
      lastItemRef={lastItemRef}
      setSelectInvoice={setSelectInvoice}
      handleSendBulkInvoice={handleSendBulkInvoice}
      showSelection={sendInvoicesType?.length !== 0}
      selectionModeEnabled={sendInvoicesType?.length !== 0}
      searchKey={searchKey}
      showSearch={showSearch}
      onSearchCancel={onSearchCancel}
      isEndOfList={isEndOfList}
      onScroll={onScroll}
      chips={chips}
    />
  );
};
