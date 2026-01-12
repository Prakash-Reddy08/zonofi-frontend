import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  DateRangeState,
  dispatch,
  FilterRoute,
  getExtraDetails,
  removeSearchKey,
  updateIsSelectedAll,
  updateSendInvoiceType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../layout';
import {
  AcceptPaymentScreenContent,
  DateRangeFilter,
  FilterModal,
  NetworkStatus,
  useCustomDateRange,
  useCustomNavigate,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import { useMemo, useState } from 'react';

export const CustomerProfilePaymentScreen: React.FC = () => {
  const customerDetails = useAppSelector(getExtraDetails);

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const [showSearch, setShowSearch] = useState(false);
  const [filterPage, setFilterPage] = useState<string>();
  const [showFilter, setShowFilter] = useState<boolean>(false);

  const searchProps = useMemo(
    () => ({
      enabled: showSearch,
      onSearchAction: () => setShowSearch(false),
    }),
    [showSearch]
  );

  const { onBack } = useCustomNavigate();

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Payments',
        subtitle:
          customerDetails?.customerName ?? customerDetails?.companyName ?? '',
        leftIcon: {
          onPress: () => {
            setShowSearch(false);
            dispatch(clearSelectedItemsMap());
            dispatch(clearSelectedItemIds());
            dispatch(updateIsSelectedAll(false));
            dispatch(removeSearchKey());
            onBack();
          },
        },
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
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
        ],
      }}
      disableScroll
    >
      <AcceptPaymentScreenContent
        setShowSearch={setShowSearch}
        searchConfig={searchProps}
        setShowFilter={setShowFilter}
      />
      <FilterModal
        route={FilterRoute.Payment}
        onClose={() => setShowFilter(false)}
        open={showFilter}
        filterPage={filterPage}
      />
    </ScreenWrapper>
  );
};
