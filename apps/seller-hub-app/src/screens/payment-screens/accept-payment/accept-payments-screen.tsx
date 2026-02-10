import React, { useCallback, useState } from 'react';
import './accept-payment-screen.scss';
import {
  AcceptPaymentScreenContent,
  DateRangeFilter,
  FilterButton,
  FilterModal,
  handleSelectAll,
  SendActionTooltip,
  SelectAllCheckboxInHeader,
  useCustomDateRange,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  DateRangeState,
  dispatch,
  FilterRoute,
  getIsSelectedAll,
  getSendType,
  Payment,
  updateIsSelectedAll,
  updateSendType,
  useAppSelector,
} from '@zonofi/zono-money-store';

export const AcceptPaymentsScreen: React.FC = () => {
  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();
  const sendPaymentType = useAppSelector(getSendType);
  const isSelectedAll = useAppSelector(getIsSelectedAll);

  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [filterPage, setFilterPage] = useState<string>();
  const [showFilter, setShowFilter] = useState<boolean>(false);
  const [paymentData, setPaymentData] = useState<Payment[]>([] as Payment[]);

  const onSendPayment = useCallback(() => {
    dispatch(updateSendType('sendPayment'));
  }, []);

  const handleToggleSelectAll = () => {
    const nextValue = !isSelectedAll;
    dispatch(updateIsSelectedAll(nextValue));

    if (nextValue) {
      // Selecting all
      handleSelectAll(paymentData as Payment[]);
    } else {
      // Unselecting all
      dispatch(clearSelectedItemIds());
      dispatch(clearSelectedItemsMap());
    }
  };

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Accept Payments',
          leftIcon: {
            icon: <ArrowLeft color="#ffffff" />,
            onPress:
              sendPaymentType?.length !== 0
                ? () => {
                    dispatch(updateSendType(''));
                    dispatch(clearSelectedItemIds());
                    dispatch(clearSelectedItemsMap());
                    dispatch(updateIsSelectedAll(false));
                  }
                : undefined,
          },
          layout: {
            usingBaseLayout: sendPaymentType?.length === 0,
          },
          rightIcons: [
            {
              icon: <SearchIcon color="#ffffff" />,
              onPress: () => setShowSearch(true),
            },
            {
              icon: <FilterButton route={FilterRoute.Payment} />,
              onPress: () => {
                setFilterPage('');
                setShowFilter(true);
              },
            },
            {
              icon: (
                <DateRangeFilter
                  dateRange={appliedDateRange}
                  setDateRange={(datesRange) => {
                    applyNewDateRange(datesRange as DateRangeState);
                  }}
                  handleCustomRange={() => {
                    setFilterPage('DateRange');
                    setShowFilter(true);
                  }}
                />
              ),
              allowCustomStyle: true,
            },
            {
              icon: (
                <SendActionTooltip
                  type="PAYMENT"
                  onSendPayment={onSendPayment}
                />
              ),
            },
          ],
          search: {
            enabled: showSearch,
            placeholderText: 'Search for Payments',
            onSearchAction: () => {
              setShowSearch(false);
            },
          },
        }}
        screenProps={{ disableScroll: true }}
        filterProps={{
          ...(sendPaymentType?.length !== 0 && {
            selectCheckbox: (
              <SelectAllCheckboxInHeader
                handleToggleSelectAll={handleToggleSelectAll}
              />
            ),
          }),
        }}
      >
        <AcceptPaymentScreenContent setPaymentData={setPaymentData} />
      </BaseLayout>
      <FilterModal
        route={FilterRoute.Payment}
        open={showFilter}
        onClose={() => setShowFilter(false)}
        filterPage={filterPage}
      />
    </>
  );
};
