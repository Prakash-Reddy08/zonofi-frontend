import {
  ChipFilters,
  EmptyStateView,
  EndListView,
  ListSkeleton,
  PaymentCard,
  SVGS,
  SpinnerLoader,
  View,
  usePaymentList,
  useScroll,
} from '@zonofi/seller-hub';
import { isEmpty } from 'lodash';
import React from 'react';
import './accept-payment-screen.scss';

export const AcceptPaymentScreenContent: React.FC = () => {
  const {
    chips,
    paymentsData,
    onScroll,
    lastItemRef,
    isLoading,
    onPaymentCardPress,
    isEndOfList,
  } = usePaymentList();

  const { scrollRef, handleTouchStart, handleTouchMove, handleTouchEnd } =
    useScroll();

  return (
    <View
      className="payment-list-content"
      ref={scrollRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onScroll={onScroll}
    >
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
      {isLoading ? (
        <ListSkeleton />
      ) : isEmpty(paymentsData) ? (
        <EmptyStateView
          imageSrc={SVGS.NoPaymentIcon}
          message={'No Payments Found'}
        />
      ) : (
        <>
          {paymentsData?.map((payment) => (
            <PaymentCard
              key={payment.id}
              item={payment}
              onCardPress={onPaymentCardPress}
            />
          ))}
          <div ref={lastItemRef} />
          {!isEndOfList && <SpinnerLoader />}
          {isEndOfList && <EndListView />}
        </>
      )}
    </View>
  );
};
