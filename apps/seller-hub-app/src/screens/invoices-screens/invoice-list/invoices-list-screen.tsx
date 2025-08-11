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
  SVGS,
  View,
  TouchableOpacity,
  Text,
} from '@zonofi/seller-hub';
import { DateRangeState, FilterRoute } from '@zonofi/zono-money-store';
import { BaseLayout } from '../../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot.svg';
import { useLocation } from 'react-router-dom';
import Popup from 'reactjs-popup';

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

  const onInvoicePress = () => {
    // navigate(SELLER_WEBAPP_ROUTES.SEND_INVOICES);
  };

  const onPaymentRequest = () => {
    // navigate(SELLER_WEBAPP_ROUTES.SEND_PAYMENT_REQUEST);
  };

  const toolTipAction = useMemo(
    () => [
      {
        key: 'paymentRequest',
        icon: SVGS.SendPayment,
        text: 'Send Payment Request',
        onPress: onPaymentRequest,
      },
      {
        key: 'sendInvoices',
        icon: SVGS.SendInvoice,
        text: 'Send Invoices',
        onPress: onInvoicePress,
      },
    ],
    [onPaymentRequest, onInvoicePress]
  );

  return (
    <>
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
                    setFilterPage('DateRange');
                    setShowFilter(true);
                  }}
                />
              ),
              allowCustomStyle: true,
            },
            {
              icon: (
                <Popup
                  trigger={
                    <div className="tool-tip-trigger">
                      <ThreeDot color="#ffffff" />
                    </div>
                  }
                  position="bottom right"
                  closeOnDocumentClick
                  nested
                  arrow={false}
                >
                  <View className="tool-tip-container">
                    {toolTipAction.map((item, index) => (
                      <TouchableOpacity
                        key={index}
                        className="tool-tip-container--content"
                        onPress={item.onPress}
                      >
                        <img src={item.icon} />
                        <Text className="tool-tip-container--text font-regular">
                          {item.text}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </Popup>
              ),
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
