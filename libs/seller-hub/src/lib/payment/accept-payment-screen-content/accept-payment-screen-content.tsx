import { isEmpty } from 'lodash';
import React from 'react';
import {
  ChipFilters,
  EmptyStateView,
  EndListView,
  ListSkeleton,
  SpinnerLoader,
} from '../../components';
import { useScroll } from '../../hooks';
import { usePaymentList } from '../hooks';
import { SVGS } from '../../assets';
import { PaymentCard } from '../payment-card';
import './accept-payment-screen-content.scss';
import { SearchConfig } from '../../constants';

interface AccpetPaymentScreenProps {
  searchConfig?: SearchConfig;
  setShowSearch?: (val: boolean) => void;
}

export const AcceptPaymentScreenContent: React.FC<AccpetPaymentScreenProps> = ({
  searchConfig = {} as SearchConfig,
  setShowSearch = () => {},
}) => {
  const {
    chips,
    paymentsData,
    onScroll,
    lastItemRef,
    isLoading,
    onPaymentCardPress,
    isEndOfList,
  } = usePaymentList();

  console.log('Accept payment screen contentcalled');

  const { scrollRef, handleTouchStart, handleTouchMove, handleTouchEnd } =
    useScroll();

  return (
    <div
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
          ...(searchConfig?.enabled && { padding: 0 }),
        }}
        search={searchConfig}
        setShowSearch={setShowSearch}
      />
      {isLoading ? (
        <ListSkeleton className="payment-list-screen-skeleton" />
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
    </div>
  );
};
