import { InvoiceList, useInvoiceList } from '@zonofi/seller-hub';
import { getSendInvoiceType, useAppSelector } from '@zonofi/zono-money-store';
import React from 'react';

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
