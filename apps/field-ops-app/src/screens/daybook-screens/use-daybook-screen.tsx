import { useCallback, useMemo, useState } from 'react';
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
  SelectAllToggleInHeader,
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
  Payment,
  DispatchList,
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getIsSelectedAll,
  getSearchParameter,
  getSelectedItemIds,
  getSendType,
  getShowSearchWindow,
  removeSearchKey,
  updateIsSelectedAll,
  updateSendType,
  updateShowSearchWindow,
  useAppSelector,
  OrderDataResponse,
} from '@zonofi/zono-money-store';

export const useDaybookScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  const { searchResult, isSearchListApiLoading } = useOrderSearch();

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const selectedIds = useAppSelector(getSelectedItemIds);
  const isSelectedAll = useAppSelector(getIsSelectedAll);
  const searchParameter = useAppSelector(getSearchParameter);
  const showSearchWindow = useAppSelector(getShowSearchWindow);
  const sendType = useAppSelector(getSendType);

  const [showSearch, setShowSearch] = useState(false);
  const [filterPage, setFilterPage] = useState<string>();
  const [showFilter, setShowFilter] = useState<boolean>(false);

  const [invoiceData, setInvoiceData] = useState<Invoice[]>([] as Invoice[]);
  const [selectInvoice, setSelectInvoice] = useState<boolean>(false);
  const [paymentData, setPaymentData] = useState<Payment[]>([] as Payment[]);
  const [dispatchNoteData, setDispatchNoteData] = useState<DispatchList[]>([]);
  const [orderData, setOrderData] = useState<OrderDataResponse[]>([]);

  const clearAll = () => {
    dispatch(updateSendType(''));
    dispatch(updateIsSelectedAll(false));
    dispatch(clearSelectedItemIds());
    dispatch(clearSelectedItemsMap());
  };

  const onInvoicePress = useCallback(() => {
    setSelectInvoice(true);
    dispatch(updateSendType('sendInvoices'));
  }, []);

  const onPaymentRequest = useCallback(() => {
    setSelectInvoice(true);
    dispatch(updateSendType('paymentRequest'));
  }, []);

  const onSendPayment = useCallback(() => {
    dispatch(updateSendType('sendPayment'));
  }, []);

  const onSendDispatchNote = useCallback(() => {
    dispatch(updateSendType('sendDispatchNote'));
  }, []);

  const onSendOrderReceipt = useCallback(() => {
    dispatch(updateSendType('sendOrderReceipt'));
  }, []);

  const getSelectAllData = () => {
    switch (path) {
      case FIELD_OPS_ROUTES.ORDERS_LIST:
        return orderData;
      case FIELD_OPS_ROUTES.INVOICES_LIST:
        return invoiceData;
      case FIELD_OPS_ROUTES.PAYMENT:
        return paymentData;
      case FIELD_OPS_ROUTES.DISPATCH_NOTES:
        return dispatchNoteData;
      default:
        return [];
    }
  };

  const handleToggleSelectAll = () => {
    const nextValue = !isSelectedAll;
    dispatch(updateIsSelectedAll(nextValue));

    if (nextValue) {
      // Selecting all
      handleSelectAll(getSelectAllData());
    } else {
      // Unselecting all
      dispatch(clearSelectedItemIds());
      dispatch(clearSelectedItemsMap());
    }
  };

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

  const selectedTab = tabs.findIndex((t) =>
    location.pathname.includes(t.route)
  );

  const filterProps: FilterProps = useMemo(
    () => ({
      ...(sendType?.length !== 0 && {
        selectCheckbox: (
          <SelectAllToggleInHeader
            handleToggleSelectAll={handleToggleSelectAll}
            handleClearSelection={() => {
              dispatch(clearSelectedItemIds());
              dispatch(clearSelectedItemsMap());
            }}
          />
        ),
      }),
    }),
    [sendType, selectedIds, isSelectedAll]
  );

  const renderTabs = () => (
    <div className="daybook-navigation-tabs font-regular">
      {tabs.map((tab, idx) => (
        <div
          key={tab.route}
          className={`daybook-navigation-tab ${
            selectedTab === idx ? 'active' : ''
          }`}
          onClick={() => {
            dispatch(removeSearchKey());
            setShowSearch(false);
            setShowFilter(false);
            navigate(tab.route);
            clearAll();
          }}
        >
          {tab.title}
        </div>
      ))}
    </div>
  );

  const renderTabContent = () => {
    switch (path) {
      case FIELD_OPS_ROUTES.ORDERS_LIST:
        return (
          <OrderListScreenContent
            setOrderData={setOrderData}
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
            setShowSearch={setShowSearch}
            searchConfig={searchProps}
            setShowFilter={setShowFilter}
          />
        );
      case FIELD_OPS_ROUTES.PAYMENT:
        return (
          <AcceptPaymentScreenContent
            setPaymentData={setPaymentData}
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
            setDispatchNoteData={setDispatchNoteData}
          />
        );
      default:
        return (
          <OrderListScreenContent
            setOrderData={setOrderData}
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
      case FIELD_OPS_ROUTES.DISPATCH_NOTES:
        return FilterRoute.Dispatch;
    }
  }, [path]);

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
    onSendPayment,
    onSendDispatchNote,
    onSendOrderReceipt,
  };
};
