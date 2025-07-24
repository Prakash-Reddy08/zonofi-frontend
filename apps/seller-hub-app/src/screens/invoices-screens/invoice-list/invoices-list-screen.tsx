import React, { useMemo } from 'react';
import './invoice-list-screen.scss';
import {
  View,
  Text,
  SpinnerLoader,
  getTextFromRange,
  EmptyStateView,
  useInvoiceList,
  ChipFilters,
  SearchByCriteria,
  useUrlDateRange,
  DateRangeFilter,
  ListSkeleton,
  useCustomDateRange,
  getSearchCriterias,
  InvoiceCard,
  InvoiceSearchResult,
} from '@zonofi/seller-hub';
import { isEmpty } from 'lodash';
import { DateRangeState, Invoice } from '@zonofi/zono-money-store';
import { BaseLayout } from '../../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { useLocation } from 'react-router-dom';

export const InvoiceListScreen: React.FC = () => {
  const {
    invoiceData,
    pageNo,
    lastItemRef,
    isPageLoading,
    lastPath,
    onInvoiceItemPress,
    emptyStateMap,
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
    setShowFilter,
    showSearch,
    setShowSearch,
    isCustomerSearchApiLoading,
    isLoading,
    setFilterIndex,
  } = useInvoiceList();

  const location = useLocation();

  const path = location.pathname.split('/').pop();

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const dataToRender =
    ['invoiceId', 'customerId'].includes(searchParameter?.parameterId) &&
    searchResult
      ? searchResult
      : invoiceData;

  const chips = useMemo(
    () => [
      {
        items: [
          { id: '', value: getTextFromRange(appliedDateRange), selected: true },
        ],
        onItemPress: () => {},
      },
    ],
    [appliedDateRange]
  );

  return (
    <BaseLayout
      headerProps={{
        title: 'Invoices',
        rightIcons: [
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
          },
          {
            icon: (
              <DateRangeFilter
                dateRange={appliedDateRange}
                setDateRange={(datesRange) => {
                  applyNewDateRange(datesRange as DateRangeState);
                }}
                handleCustomRange={() => {
                  setFilterIndex(2);
                  setShowFilter(true);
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
            criterias={getSearchCriterias(path || 'invoices')}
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
        // searchResults: searchResult &&
        //   searchResult.length > 0 &&
        //   ['invoiceId', 'customerId'].includes(
        //     searchParameter?.parameterId
        //   ) && (
        //     <InvoiceSearchResult
        //       searchResults={searchResult}
        //       searchParameter={searchParameter}
        //       onUpdateSearchParameter={updateSearchParameter}
        //       setShowSearchWindow={setShowSearchWindow}
        //       isLoading={isCustomerSearchApiLoading}
        //     />
        //   ),
      }}
      screenProps={{ onScroll }}
    >
      {isLoading ? (
        <ListSkeleton />
      ) : (
        <>
          <ChipFilters sections={chips} />
          <View className="invoice-list-content">
            {isEmpty(invoiceData) && (
              <EmptyStateView
                imageSrc={emptyStateMap[lastPath as string]?.image}
                message={emptyStateMap[lastPath as string]?.message}
              />
            )}
            {['invoiceId', 'customerId'].includes(
              searchParameter?.parameterId
            ) &&
              searchParameter?.value.length > 0 &&
              searchResult && (
                <Text className="invoice-list-content-search-result font-regular">
                  {searchResult?.length} result
                  {searchResult?.length > 1 ? 's' : ''} found for "
                  <Text className="font-semibold">
                    {searchParameter?.value}
                  </Text>
                  "
                </Text>
              )}

            {(dataToRender as Invoice[])?.map((invoiceItem: Invoice) => (
              <InvoiceCard
                key={invoiceItem.id}
                invoiceItem={invoiceItem}
                onInvoiceItemPress={onInvoiceItemPress}
              />
            ))}

            <View ref={lastItemRef} />
            {pageNo > 1 && isPageLoading && <SpinnerLoader />}
          </View>
        </>
      )}
    </BaseLayout>
  );
};
