import React, { useCallback, useMemo, useState } from 'react';
import { ReactComponent as Checkbox } from '@zonofi/svg-icons/checkbox.svg';
import { ReactComponent as Checked } from '@zonofi/svg-icons/checked.svg';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  AcceptPaymentScreenContent,
  DispatchNoteListContent,
  FIELD_OPS_ROUTES,
  FilterProps,
  InvoiceListScreenContent,
  OrderListScreenContent,
  OrderSearchResult,
  SearchByCriteria,
  TouchableOpacity,
  handleSelectAll,
  onSearchCancel,
  updateSearchParameter,
  useCustomDateRange,
  useOrderSearch,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import {
  FilterRoute,
  Invoice,
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getIsSelectedAll,
  getSearchParameter,
  getSelectedItemIds,
  getSendInvoiceType,
  getShowSearchWindow,
  updateIsSelectedAll,
  updateSendInvoiceType,
  updateShowSearchWindow,
  useAppSelector,
} from '@zonofi/zono-money-store';

export const useDaybookScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;
  console.log('path : ', path);

  const { searchResult, isSearchListApiLoading } = useOrderSearch();

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const selectedInvoiceIds = useAppSelector(getSelectedItemIds);
  const isSelectedAll = useAppSelector(getIsSelectedAll);
  const searchParameter = useAppSelector(getSearchParameter);
  const showSearchWindow = useAppSelector(getShowSearchWindow);
  const sendInvoicesType = useAppSelector(getSendInvoiceType);

  const [showSearch, setShowSearch] = useState(false);
  const [filterPage, setFilterPage] = useState<string>();
  const [showFilter, setShowFilter] = useState<boolean>(false);

  const [invoiceData, setInvoiceData] = useState<Invoice[]>([] as Invoice[]);
  const [selectInvoice, setSelectInvoice] = useState<boolean>(false);

  const searchProps = useMemo(
    () => ({
      enabled: showSearch,
      onSearchAction: () => setShowSearch(false),
      ...(path === FIELD_OPS_ROUTES.ORDERS_LIST && {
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
      }),
    }),
    [
      showSearch,
      showSearchWindow,
      searchResult,
      searchParameter,
      path,
      isSearchListApiLoading,
    ]
  );

  const filterProps: FilterProps = useMemo(
    () => ({
      ...(path === FIELD_OPS_ROUTES.INVOICES_LIST &&
        sendInvoicesType?.length !== 0 && {
          selectCheckbox: renderSelectAllInvoicesCheckboxInHeader(),
        }),
    }),
    [sendInvoicesType]
  );

  const routeTabMap = {
    [FIELD_OPS_ROUTES.ORDERS_LIST]: 'Orders',
    [FIELD_OPS_ROUTES.INVOICES_LIST]: 'Invoices',
    [FIELD_OPS_ROUTES.PAYMENT]: 'Payments',
    [FIELD_OPS_ROUTES.DISPATCH_NOTES]: 'Dispatch Notes',
  } as const;

  const tabs = Object.entries(routeTabMap).map(([key, val]) => ({
    title: val,
    route: key,
  }));

  const selectedTab = tabs.findIndex((t) => t.route === location.pathname);

  const renderTabs = () => (
    <div className="daybook-navigation-tabs font-regular">
      {tabs.map((tab, idx) => (
        <div
          key={tab.route}
          className={`daybook-navigation-tab ${
            selectedTab === idx ? 'active' : ''
          }`}
          onClick={() => navigate(tab.route)}
        >
          {tab.title}
        </div>
      ))}
    </div>
  );

  const renderTabContent = () => {
    console.log('path : ', path);
    switch (path) {
      case FIELD_OPS_ROUTES.ORDERS_LIST:
        return (
          <OrderListScreenContent
            searchResult={searchResult}
            setShowSearch={setShowSearch}
            searchConfig={searchProps}
            setShowFilter={setShowFilter}
          />
        );
      case FIELD_OPS_ROUTES.INVOICES_LIST:
        return (
          <InvoiceListScreenContent
            setInvoiceData={setInvoiceData}
            selectInvoice={selectInvoice}
            setSelectInvoice={setSelectInvoice}
            setShowSearch={setShowSearch}
            searchConfig={searchProps}
            setShowFilter={setShowFilter}
          />
        );
      case FIELD_OPS_ROUTES.PAYMENT:
        return (
          <AcceptPaymentScreenContent
            setShowSearch={setShowSearch}
            searchConfig={searchProps}
            setShowFilter={setShowFilter}
          />
        );
      case FIELD_OPS_ROUTES.DISPATCH_NOTES:
        return (
          <DispatchNoteListContent
            searchConfig={searchProps}
            setShowSearch={setShowSearch}
            setShowFilter={setShowFilter}
          />
        );
      default:
        return (
          <OrderListScreenContent
            searchResult={searchResult}
            setShowSearch={setShowSearch}
            searchConfig={searchProps}
            setShowFilter={setShowFilter}
          />
        );
    }
  };

  const filterRoute = useMemo(() => {
    switch (path) {
      case FIELD_OPS_ROUTES.ORDERS_LIST:
        return FilterRoute.Order;
      case FIELD_OPS_ROUTES.INVOICES_LIST:
        return FilterRoute.Invoice;
      case FIELD_OPS_ROUTES.PAYMENT:
        return FilterRoute.Payment;
    }
  }, [path]);

  const onInvoicePress = useCallback(() => {
    setSelectInvoice(true);
    dispatch(updateSendInvoiceType('sendInvoices'));
    updateRange(appliedDateRange);
  }, []);

  const onPaymentRequest = useCallback(() => {
    setSelectInvoice(true);
    dispatch(updateSendInvoiceType('paymentRequest'));
    updateRange(appliedDateRange);
  }, []);

  const handleToggleSelectAll = () => {
    const nextValue = !isSelectedAll;
    dispatch(updateIsSelectedAll(nextValue));

    if (nextValue) {
      // Selecting all
      handleSelectAll(invoiceData as Invoice[]);
    } else {
      // Unselecting all
      dispatch(clearSelectedItemIds());
      dispatch(clearSelectedItemsMap());
    }
  };

  const renderSelectAllInvoicesCheckboxInHeader = () => {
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

        {selectedInvoiceIds?.length > 0 && (
          <span className="select-option-container--right-text font-semibold">
            {`${selectedInvoiceIds.length} Selected`}
          </span>
        )}
      </div>
    );
  };

  return {
    selectedTab,
    renderTabs,
    invoiceData,
    setInvoiceData,
    selectInvoice,
    setSelectInvoice,
    renderTabContent,
    filterRoute,
    onInvoicePress,
    onPaymentRequest,
    handleToggleSelectAll,
    renderSelectAllInvoicesCheckboxInHeader,
    showSearch,
    setShowSearch,
    showFilter,
    setShowFilter,
    filterPage,
    setFilterPage,
    appliedDateRange,
    applyNewDateRange,
    searchResult,
    isSearchListApiLoading,
    searchProps,
    filterProps,
  };
};
