import {
  DateRangeFilter,
  FilterModal,
  NetworkStatus,
  onSearchCancel,
  OrderListScreenContent,
  OrderSearchResult,
  SearchByCriteria,
  updateSearchParameter,
  useCustomDateRange,
  useOrderSearch,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../layout';
import {
  useAppSelector,
  getExtraDetails,
  getShowSearchWindow,
  dispatch,
  updateShowSearchWindow,
  getSearchParameter,
  FilterRoute,
  DateRangeState,
} from '@zonofi/zono-money-store';
import { useMemo, useState } from 'react';

export const CustomerProfileOrderScreen: React.FC = () => {
  const customerDetails = useAppSelector(getExtraDetails);
  const showSearchWindow = useAppSelector(getShowSearchWindow);
  const searchParameter = useAppSelector(getSearchParameter);

  const { searchResult, isSearchListApiLoading } = useOrderSearch();
  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [filterPage, setFilterPage] = useState<string>();
  const [showFilter, setShowFilter] = useState<boolean>(false);

  const searchProps = useMemo(() => {
    return {
      enabled: showSearch,
      onSearchAction: () => {
        setShowSearch(false);
      },
      showWindow: showSearchWindow,
      setShowWindow: (val) => {
        dispatch(updateShowSearchWindow(val));
      },
      customElement: (
        <SearchByCriteria
          onUpdateSearchParameter={updateSearchParameter}
          onRemoveSearchKey={() => {
            onSearchCancel();
          }}
          onSearchCancel={() => {
            onSearchCancel();
            setShowSearch(false);
          }}
          color="#000000"
        />
      ),
      results: searchResult &&
        searchResult.length > 0 &&
        searchParameter?.parameterId !== 'searchKeyword' && (
          <OrderSearchResult
            searchResults={searchResult}
            searchParameter={searchParameter}
            onUpdateSearchParameter={updateSearchParameter}
            setShowSearchWindow={(val) => {
              dispatch(updateShowSearchWindow(val));
            }}
            isLoading={isSearchListApiLoading}
          />
        ),
    };
  }, [
    showSearch,
    showSearchWindow,
    searchResult,
    searchParameter,
    isSearchListApiLoading,
  ]);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Orders',
        subtitle: customerDetails?.customerName ?? '',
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
      <OrderListScreenContent
        searchResult={searchResult}
        setShowSearch={setShowSearch}
        searchConfig={searchProps}
        setShowFilter={setShowFilter}
      />
      <FilterModal
        route={FilterRoute.Order}
        onClose={() => setShowFilter(false)}
        open={showFilter}
        filterPage={filterPage}
      />
    </ScreenWrapper>
  );
};
