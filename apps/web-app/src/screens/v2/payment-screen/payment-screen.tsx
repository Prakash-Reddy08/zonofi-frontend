import React from 'react';
import './payment-screen.scss';
import { usePaymentScreen } from './hooks/use-payment-screen';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import {
  CategoryButton,
  FallBackScreen,
  PaymentHeader,
  PaymentList,
} from '@zonofi/zono-money-whatsapp-stack';
import { PaymentStatusChips } from '../payment-status-chips/payment-status-chips';

export const PaymentScreen: React.FC = () => {
  const {
    showSearch,
    setShowSearch,
    searchKey,
    setSearchKey,
    filters,
    selectedFilters,
    paymentList,
    isEmpty,
    error,
    isLoading,
    lastItemRef,
    onScroll,
    isPageLoading,
    statusChips,
    appliedStatusFilter,
  } = usePaymentScreen();

  return (
    <div className="payment-screen">
      <div className="payment-screen-header-category-container">
        <PaymentHeader
          showSearch={showSearch}
          setShowSearch={setShowSearch}
          searchKey={searchKey}
          setSearchKey={setSearchKey}
          showCategory={true}
        />
        {filters &&
          searchKey?.length <= 0 &&
          filters?.map((i, id) => {
            return (
              <CategoryButton
                key={id}
                item={filters}
                className={`category-button ${
                  selectedFilters?.some((c) => c?.id === i?.id)
                    ? 'selected'
                    : ''
                }`}
                onClick={(val) => {}}
                buttonName={i?.name || ''}
              />
            );
          })}
      </div>
      {error?.show && (
        <div className="payment-screen-error-section font-primary">
          <h2 className=" font-primary">{error?.code}</h2>
          <span className="font-primary-semibold">{error?.message}</span>
        </div>
      )}
      <PaymentStatusChips
        selectedStatus={appliedStatusFilter}
        statusChips={statusChips}
      />
      {isLoading ? (
        <div className="payment-screen-loading">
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
      ) : paymentList?.length > 0 ? (
        <>
          <div className="payment-list" onTouchMove={onScroll}>
            <PaymentList paymentList={paymentList} />
            <div
              ref={lastItemRef}
              className="lastItemRef"
              style={{ backgroundColor: 'transparent' }}
            />
          </div>
          {isPageLoading && (
            <div className="payment-screen-list-loading font-primary">
              <LoadingSpinner size={'small'} />
            </div>
          )}
        </>
      ) : (
        !error?.show && (
          <div className="payment-screen-loading">
            <LoadingSpinner />
          </div>
        )
      )}
      {/* main section end  */}
    </div>
  );
};
