import React, { useEffect, useMemo } from 'react';
import './order-list-screen.scss';
import {
  CommonModal,
  DateRangeSelector,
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
  SearchWithFilter,
} from '@zonofi/seller-hub';
import { isEmpty } from 'lodash';
import { FilterRoute, OrderDataResponse } from '@zonofi/zono-money-store';
import { BaseLayout } from '../../../layout';
import moment from 'moment';
import { ReactComponent as FilterIcon } from '@zonofi/svg-icons/filter-icon.svg';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';

export const OrderListScreen: React.FC = () => {
  const {
    showCalender,
    setShowCalender,
    dateRangeSelection,
    setDateRangeSelection,
    handleSelect,
    applyNewDateRange,
    ordersData,
    pageNo,
    lastItemRef,
    isPageLoading,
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
    fetchSearchListApi,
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
  } = useOrderList();

  const { dateRangeSelection: appliedDateRange, resetRange } =
    useUrlDateRange();

  const dataToRender =
    searchParameter?.parameterId === 'searchKeyword' && searchResult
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

  useEffect(() => {
    console.log('showCalender : ', showSearch);
  }, [showCalender]);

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
              icon: <FilterIcon color="#ffffff" />,
              onPress: () => setShowFilter(true),
            },
            {
              icon: (
                <DateRangeFilter
                  dateRange={appliedDateRange}
                  setDateRange={(datesRange) => {
                    setDateRangeSelection(datesRange);
                    applyNewDateRange(datesRange);
                  }}
                  handleCustomRange={() => {
                    console.log('handleCustomRange');
                    setShowCalender(true);
                  }}
                />
              ),
              allowCustomStyle: true,
            },
          ],
          showSearch,
          showSearchWindow,
          setShowSearchWindow,
          searchElement: (
            <SearchByCriteria
              criterias={searchCriterias}
              onSelectCriteria={setSelectedCriteria}
              selectedCriteria={selectedCriteria}
              onUpdateSearchParameter={updateSearchParameter}
              fetchSearchListApi={fetchSearchListApi}
              searchKey={searchFilterKey}
              setSearchKey={setSearchFilterKey}
              onSearchCancel={() => {
                setShowSearch(false);
                onSearchCancel();
              }}
            />
          ),
          searchResults: searchResult &&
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
        }}
        screenProps={{ onScroll }}
      >
        {isLoading ? (
          <ListSkeleton />
        ) : (
          <>
            <ChipFilters sections={chips} />
            <View className="order-list-content">
              {isEmpty(ordersData) && (
                <EmptyStateView
                  imageSrc={emptyStateMap[lastPath as string]?.image}
                  message={emptyStateMap[lastPath as string]?.message}
                />
              )}
              {searchParameter?.parameterId === 'searchKeyword' &&
                searchParameter?.value.length > 0 &&
                searchResult && (
                  <Text className="order-list-content-search-result font-regular">
                    {searchResult?.length} result
                    {searchResult?.length > 1 ? 's' : ''} found for "
                    <Text className="font-semibold">
                      {searchParameter?.value}
                    </Text>
                    "
                  </Text>
                )}

              {(dataToRender as OrderDataResponse[])?.map(
                (orderItem: OrderDataResponse) => (
                  <OrderCard
                    key={orderItem.id}
                    orderItem={orderItem}
                    onOrderItemPress={onOrderItemPress}
                  />
                )
              )}

              <View ref={lastItemRef} />
              {pageNo > 1 && isPageLoading && <SpinnerLoader />}
            </View>
          </>
        )}
      </BaseLayout>

      {showCalender && (
        <CommonModal
          title={'Date Selection'}
          leftText={'Close'}
          onLeftAction={() => setShowCalender(false)}
          rightText={'Reset'}
          isVisible={showCalender}
          onRightAction={() => {
            resetRange();
            setDateRangeSelection(null);
            setShowCalender(false);
          }}
          children={
            <DateRangeSelector
              dateState={[
                {
                  key: 'selection',
                  startDate: moment(dateRangeSelection.startDate).toDate(),
                  endDate: moment(dateRangeSelection.endDate).toDate(),
                },
              ]}
              onDateChange={handleSelect}
            />
          }
          showDivider
          bottomButton={'Apply'}
          onBottomAction={applyNewDateRange}
        />
      )}

      {/* <FilterModal
        route={FilterRoute.Order}
        onClose={() => setShowFilter(false)}
        open={showFilter}
      /> */}
    </>
  );
};
