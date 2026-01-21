import React, { useCallback, useState } from 'react';
import './accept-payment-screen.scss';
import {
  AcceptPaymentScreenContent,
  DateRangeFilter,
  FilterButton,
  FilterModal,
  handleSelectAll,
  PaymentActions,
  TouchableOpacity,
  useCustomDateRange,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as Checkbox } from '@zonofi/svg-icons/checkbox.svg';
import { ReactComponent as Checked } from '@zonofi/svg-icons/checked.svg';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  DateRangeState,
  dispatch,
  FilterRoute,
  getIsSelectedAll,
  getSelectedItemIds,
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
  const selectedPaymentIds = useAppSelector(getSelectedItemIds);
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

  const renderSelectAllCheckboxInHeader = () => {
    return (
      <div className="select-option-container">
        <TouchableOpacity
          className="select-option-container--left"
          onPress={handleToggleSelectAll}
        >
          {isSelectedAll ? (
            <Checked color="#0067FF" width={20} height={20} />
          ) : (
            <Checkbox color="#8C8C8C" width={20} height={20} />
          )}
          <span className="select-option-container--left-text font-semibold">
            {isSelectedAll ? 'Unselect All' : 'Select All'}
          </span>
        </TouchableOpacity>

        {selectedPaymentIds?.length > 0 && (
          <span className="select-option-container--right-text font-semibold">
            {`${selectedPaymentIds.length} Selected`}
          </span>
        )}
      </div>
    );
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
            // {
            //   icon: <PaymentActions onSendPayment={onSendPayment} />,
            // },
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
            selectCheckbox: renderSelectAllCheckboxInHeader(),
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
