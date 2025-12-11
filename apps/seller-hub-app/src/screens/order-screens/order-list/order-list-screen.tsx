import React, { useMemo, useState } from 'react';
import './order-list-screen.scss';
import {
  SearchByCriteria,
  useUrlDateRange,
  FilterModal,
  DateRangeFilter,
  OrderSearchResult,
  FilterButton,
  useCustomDateRange,
  updateSearchParameter,
  onSearchCancel,
  useOrderSearch,
  OrderListScreenContent,
  titleMap,
} from '@zonofi/seller-hub';
import {
  DateRangeState,
  FilterRoute,
  dispatch,
  getSearchParameter,
  getShowSearchWindow,
  updateShowSearchWindow,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { useLocation } from 'react-router-dom';

export const OrderListScreen: React.FC = () => {
  const { pathname } = useLocation();

  const searchParameter = useAppSelector(getSearchParameter);
  const showSearchWindow = useAppSelector(getShowSearchWindow);

  const { searchResult, isSearchListApiLoading } = useOrderSearch();

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const lastPath = useMemo(() => pathname.split('/').pop(), [pathname]);

  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [filterPage, setFilterPage] = useState<string>();
  const [showFilter, setShowFilter] = useState<boolean>(false);

  return (
    <>
      <BaseLayout
        headerProps={{
          title: titleMap[lastPath as string],
          rightIcons: [
            {
              icon: <SearchIcon color="#ffffff" />,
              onPress: () => setShowSearch(true),
            },
            {
              icon: <FilterButton route={FilterRoute.Order} />,
              onPress: () => {
                setFilterPage('Sort');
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
          ],
          search: {
            enabled: showSearch,
            showWindow: showSearchWindow,
            setShowWindow: (value: boolean) => {
              dispatch(updateShowSearchWindow(value));
            },
            customElement: (
              <SearchByCriteria
                onUpdateSearchParameter={updateSearchParameter}
                onRemoveSearchKey={() => {
                  onSearchCancel();
                }}
                onSearchCancel={() => {
                  setShowSearch(false);
                  onSearchCancel();
                }}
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
          },
        }}
        screenProps={{ disableScroll: true }}
      >
        <OrderListScreenContent searchResult={searchResult} />
      </BaseLayout>
      <FilterModal
        route={FilterRoute.Order}
        onClose={() => setShowFilter(false)}
        open={showFilter}
        filterPage={filterPage}
        dateSelectionMode="dateRange"
      />
    </>
  );
};
