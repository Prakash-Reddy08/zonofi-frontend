import React, { useEffect } from 'react';
import {
  getSelectedItemIds,
  getSendInvoiceType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useInvoiceList } from '../hooks';
import './invoice-list-screen-content.scss';
import {
  ChipFilters,
  EmptyStateView,
  EndListView,
  ListSkeleton,
  SpinnerLoader,
} from '../../components';
import { useScroll } from '../../hooks';
import { SVGS } from '../../assets';
import { InvoiceCard } from '../invoice-card';
import { isEmpty } from 'lodash';

export const InvoiceListScreenContent: React.FC = () => {
  const {
    isLoading,
    invoiceData,
    onInvoiceItemPress,
    lastItemRef,
    setSelectInvoice,
    searchKey,
    showSearch,
    onSearchCancel,
    isEndOfList,
    onScroll,
    chips,
  } = useInvoiceList();

  const sendInvoicesType = useAppSelector(getSendInvoiceType);
  const selectedInvoiceIds = useAppSelector(getSelectedItemIds);

  const { scrollRef, handleTouchStart, handleTouchMove, handleTouchEnd } =
    useScroll();

  useEffect(() => {
    console.log('isLoading : ', isLoading);
  }, [isLoading]);

  return (
    <>
      {!showSearch && searchKey.length > 0 && (
        <div className="invoice-search-info font-regular">
          <div>
            RESULTS FOR{' '}
            <span className="font-semibold">{`"${searchKey}"`}</span>
          </div>
          <div className="clear-btn font-semibold" onClick={onSearchCancel}>
            CLEAR
          </div>
        </div>
      )}

      <div
        className={`invoice-list-content ${
          selectedInvoiceIds?.length > 0 ? 'invoice-list-content-selected' : ''
        }`}
        onScroll={onScroll}
        ref={scrollRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {chips && (
          <ChipFilters
            sections={chips}
            chipFilterStyles={{
              marginTop: '-12px',
              marginLeft: '-16px',
              alignSelf: 'flex-start',
              width: 'calc(100% + 32px)',
              position: 'sticky',
              top: '-16px',
              left: '-16px',
            }}
          />
        )}
        {isLoading ? (
          <ListSkeleton className="invoice-list-screen-skeleton" />
        ) : isEmpty(invoiceData) ? (
          <EmptyStateView
            imageSrc={SVGS.NoInvoicesFound}
            message={'No Invoices Found'}
          />
        ) : (
          invoiceData?.map((invoiceItem) => (
            <InvoiceCard
              key={invoiceItem.id}
              invoiceItem={invoiceItem}
              onInvoiceItemPress={onInvoiceItemPress}
              showSelection={sendInvoicesType?.length !== 0}
              setSelectInvoice={setSelectInvoice}
              selectionModeEnabled={sendInvoicesType?.length !== 0}
            />
          ))
        )}
        <div ref={lastItemRef} className="invoice-last-item" />
        {!isEndOfList && <SpinnerLoader />}
        {isEndOfList && <EndListView />}
      </div>
    </>
  );
};
