import { isEmpty } from 'lodash';
import React from 'react';
import {
  ChipFilters,
  EmptyStateView,
  EndListView,
  ListSkeleton,
  SpinnerLoader,
  WrapperdFilterButton,
  searchComponents,
} from '../../components';
import { useScroll } from '../../hooks';
import { usePaymentList } from '../hooks';
import { SVGS } from '../../assets';
import { PaymentCard } from '../payment-card';
import './accept-payment-screen-content.scss';
import { SearchConfig } from '../../constants';
import {
  APP_TYPE,
  FilterRoute,
  getAppState,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useLocation } from 'react-router-dom';

interface AccpetPaymentScreenProps {
  searchConfig?: SearchConfig;
  setShowSearch?: (val: boolean) => void;
  setShowFilter?: (val: boolean) => void;
}

export const AcceptPaymentScreenContent: React.FC<AccpetPaymentScreenProps> = ({
  searchConfig = {} as SearchConfig,
  setShowSearch = () => {},
  setShowFilter = () => {},
}) => {
  const path = useLocation().pathname;
  const {
    chips,
    paymentsData,
    onScroll,
    lastItemRef,
    isLoading,
    onPaymentCardPress,
    isEndOfList,
  } = usePaymentList();

  const appState = useAppSelector(getAppState);
  const { scrollRef, handleTouchStart, handleTouchMove, handleTouchEnd } =
    useScroll();

  const searchProp =
    appState === APP_TYPE.FIELDS_OPS
      ? { search: searchComponents({ searchConfig, setShowSearch }) }
      : undefined;

  const filter =
    appState === APP_TYPE.FIELDS_OPS
      ? {
          icon: (
            <div className="filter">
              <WrapperdFilterButton
                key={path}
                route={FilterRoute.Payment}
                color="#000000"
                onClick={() => setShowFilter(true)}
              />
            </div>
          ),
        }
      : undefined;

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
          ...(appState === APP_TYPE.FIELDS_OPS &&
            searchConfig?.enabled && { padding: 0 }),
        }}
        filter={filter}
        {...(searchProp && searchProp)}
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
