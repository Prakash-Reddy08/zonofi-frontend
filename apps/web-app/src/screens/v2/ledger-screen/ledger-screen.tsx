import React from 'react';
import './ledger-screen.scss';
import {
  FallBackScreen,
  LedgerHeader,
  LedgerList,
} from '@zonofi/zono-money-whatsapp-stack';
import { useLedgerScreen } from './hooks/use-ledger-screen';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';

export const LedgerScreen: React.FC = () => {
  const {
    isPageLoading,
    setIsPageLoading,
    pageNo,
    setPageNo,
    isEmpty,
    setIsEmpty,
    error,
    setError,
    showToastError,
    setShowToastError,
    isLedgerLoading,
    ledgerList,
    onScroll,
    lastItemRef,
    ledgerListAPIResponse,
  } = useLedgerScreen();

  return (
    <div className="ledger-screen">
      <div className="ledger-screen-header-category-container">
        <LedgerHeader />
      </div>
      {error?.show && (
        <div className="ledger-screen-v2-error-section font-primary">
          <h2 className=" font-primary">{error?.code}</h2>
          <span className="font-primary-semibold">{error?.message}</span>
        </div>
      )}
      {isLedgerLoading ? (
        <div className="catalog-screen-v2-loading">
          <LoadingSpinner />
        </div>
      ) : isEmpty ? (
        <FallBackScreen
          image={SVGS.EmptySearch}
          message="Oops! No products found."
          description=""
          contentStyle={{
            justifyContent: 'flex-start',
          }}
        />
      ) : ledgerList?.length > 0 ? (
        <>
          <div className={'catalog-list'} onTouchMove={onScroll}>
            <LedgerList ledger={ledgerList} />
            <div ref={lastItemRef} className="lastItemRef" />
          </div>
          {ledgerListAPIResponse?.isLoading && pageNo !== 1 && (
            <div className="catalog-screen-v2-list-loading font-primary">
              <LoadingSpinner size={'small'} />
            </div>
          )}
        </>
      ) : (
        !error?.show && (
          <div className="catalog-screen-v2-loading">
            <LoadingSpinner />
          </div>
        )
      )}
    </div>
  );
};
