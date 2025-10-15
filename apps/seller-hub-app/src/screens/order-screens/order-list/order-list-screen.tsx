import React, { useMemo } from 'react';
import './order-list-screen.scss';
import {
  View,
  Text,
  OrderCard,
  SpinnerLoader,
  getTextFromRange,
  EmptyStateView,
  useOrderList,
  ChipFilters,
  SearchByCriteria,
  useUrlDateRange,
  FilterModal,
  DateRangeFilter,
  searchCriterias,
  OrderSearchResult,
  ListSkeleton,
  FilterButton,
  useCustomDateRange,
  getSearchResultString,
  EndListView,
} from '@zonofi/seller-hub';
import { isEmpty } from 'lodash';
import {
  DateRangeState,
  FilterRoute,
  OrderDataResponse,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';

export const OrderListScreen: React.FC = () => {
  const {
    ordersData,
    lastItemRef,
    lastPath,
    onOrderItemPress,
    titleMap,
    emptyStateMap,
    statusFilters,
    updateStatusFilter,
    onScroll,
    onSearchCancel,
    selectedCriteria,
    setSelectedCriteria,
    updateSearchParameter,
    searchResult,
    searchParameter,
    showSearchWindow,
    setShowSearchWindow,
    searchFilterKey,
    setSearchFilterKey,
    showFilter,
    setShowFilter,
    showSearch,
    setShowSearch,
    isSearchListApiLoading,
    isLoading,
    filterPage,
    setFilterPage,
    isEndOfList,
  } = useOrderList();

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const dataToRender =
    searchParameter?.parameterId === 'searchKeyword' &&
    searchResult &&
    searchResult?.length > 0
      ? searchResult
      : ordersData;

  const chips = useMemo(
    () => [
      {
        items: [
          { id: '', value: getTextFromRange(appliedDateRange), selected: true },
        ],
        onItemPress: () => {},
      },
      {
        items: statusFilters,
        onItemPress: ({ id }: { id: string }) => updateStatusFilter(id),
      },
    ],
    [appliedDateRange, statusFilters]
  );

  console.log('searchParameter : ', searchParameter);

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
            setShowWindow: setShowSearchWindow,
            customElement: (
              <SearchByCriteria
                criterias={searchCriterias}
                onSelectCriteria={setSelectedCriteria}
                selectedCriteria={selectedCriteria}
                onUpdateSearchParameter={updateSearchParameter}
                searchKey={searchFilterKey}
                setSearchKey={setSearchFilterKey}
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
                  setShowSearchWindow={setShowSearchWindow}
                  isLoading={isSearchListApiLoading}
                />
              ),
          },
        }}
        filterProps={{ chipFilters: <ChipFilters sections={chips} /> }}
        screenProps={{ onScroll }}
      >
        {isLoading ? (
          <ListSkeleton />
        ) : (
          <>
            {/* <ChipFilters sections={chips} /> */}
            {isEmpty(dataToRender) ? (
              <EmptyStateView
                imageSrc={emptyStateMap[lastPath as string]?.image}
                message={emptyStateMap[lastPath as string]?.message}
              />
            ) : (
              <View className="order-list-content">
                {searchParameter?.value.length > 0 && searchResult && (
                  <Text className="order-list-content-search-result font-regular">
                    {getSearchResultString(searchParameter, searchResult)}
                  </Text>
                )}

                {searchParameter?.parameterId?.length >= 0 ||
                (searchParameter?.parameterId === 'searchKeyword' &&
                  searchParameter?.value?.length === 0) ? (
                  <>
                    {(dataToRender as OrderDataResponse[])?.map(
                      (orderItem: OrderDataResponse) => (
                        <OrderCard
                          key={orderItem.id}
                          orderItem={orderItem}
                          onOrderItemPress={onOrderItemPress}
                        />
                      )
                    )}
                    <div ref={lastItemRef} />
                    {!isEndOfList && <SpinnerLoader />}
                    {isEndOfList && <EndListView />}
                  </>
                ) : (
                  <EmptyStateView
                    imageSrc={emptyStateMap[lastPath as string]?.image}
                    message={emptyStateMap[lastPath as string]?.message}
                  />
                )}
              </View>
            )}
          </>
        )}
      </BaseLayout>
      <FilterModal
        route={FilterRoute.Order}
        onClose={() => setShowFilter(false)}
        open={showFilter}
        filterPage={filterPage}
      />
    </>
  );
};
