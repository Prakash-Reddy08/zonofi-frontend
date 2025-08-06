import React, { useMemo } from 'react';
import './invoice-list-screen.scss';
import {
  getTextFromRange,
  useInvoiceList,
  SearchByCriteria,
  useUrlDateRange,
  DateRangeFilter,
  useCustomDateRange,
  getSearchCriterias,
  InvoiceList,
  FilterModal,
  InvoiceStatusEnum,
} from '@zonofi/seller-hub';
import { DateRangeState, FilterRoute } from '@zonofi/zono-money-store';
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
    onScroll,
    onSearchCancel,
    selectedCriteria,
    setSelectedCriteria,
    updateSearchParameter,
    fetchSearchListApi,
    searchResult,
    searchParameter,
    searchFilterKey,
    setSearchFilterKey,
    statusFilters,
    showFilter,
    setShowFilter,
    showSearch,
    setShowSearch,
    isLoading,
    filterPage,
    setFilterPage,
    selectInvoice,
    setSelectInvoice,
    handleSendBulkInvoice,
    setAppliedStatus,
    handleSelectAll,
  } = useInvoiceList();

  const location = useLocation();

  const path = location.pathname.split('/').pop();

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const dataToRender =
    ['invoiceId', 'customerId'].includes(searchParameter?.parameterId) &&
    searchResult &&
    searchResult?.length > 0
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
      {
        items: statusFilters,
        onItemPress: ({ id }: { id: string }) =>
          setAppliedStatus(id ? [id as InvoiceStatusEnum] : []),
      },
    ],
    [appliedDateRange, statusFilters]
  );

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Send Invoices',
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
                    setFilterPage('DateRange');
                    setShowFilter(true);
                  }}
                />
              ),
              allowCustomStyle: true,
            },
          ],
          showSearch,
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
        <InvoiceList
          isLoading={isLoading}
          invoiceData={invoiceData}
          chips={chips}
          lastPath={lastPath}
          searchParameter={searchParameter}
          searchResult={searchResult}
          dataToRender={dataToRender}
          onSelectAllPress={handleSelectAll}
          onInvoiceItemPress={onInvoiceItemPress}
          lastItemRef={lastItemRef}
          pageNo={pageNo}
          isPageLoading={isPageLoading}
          selectInvoice={selectInvoice}
          setSelectInvoice={setSelectInvoice}
          handleSendBulkInvoice={handleSendBulkInvoice}
        />
      </BaseLayout>
      <FilterModal
        route={FilterRoute.Invoice}
        onClose={() => setShowFilter(false)}
        open={showFilter}
        filterPage={filterPage}
      />
    </>
  );
};
