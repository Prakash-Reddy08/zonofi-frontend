import React, { useCallback, useMemo, useState } from 'react';
import { ReactComponent as Checkbox } from '@zonofi/svg-icons/checkbox.svg';
import { ReactComponent as Checked } from '@zonofi/svg-icons/checked.svg';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  AcceptPaymentScreenContent,
  DispatchNoteListContent,
  FIELD_OPS_ROUTES,
  InvoiceListScreenContent,
  OrderListScreenContent,
  TouchableOpacity,
  handleSelectAll,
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
  getSelectedItemIds,
  updateIsSelectedAll,
  updateSendInvoiceType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { DaybookScreenDispatchNoteDetails } from './daybook-screen-dispatch-note-details';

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

  const [showSearch, setShowSearch] = useState(false);
  const [filterPage, setFilterPage] = useState<string>();
  const [showFilter, setShowFilter] = useState<boolean>(false);

  const [invoiceData, setInvoiceData] = useState<Invoice[]>([] as Invoice[]);
  const [selectInvoice, setSelectInvoice] = useState<boolean>(false);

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
        return <OrderListScreenContent searchResult={searchResult} />;
      case FIELD_OPS_ROUTES.INVOICES_LIST:
        return (
          <InvoiceListScreenContent
            showSearch={showSearch}
            setInvoiceData={setInvoiceData}
            selectInvoice={selectInvoice}
            setSelectInvoice={setSelectInvoice}
          />
        );
      case FIELD_OPS_ROUTES.PAYMENT:
        return <AcceptPaymentScreenContent />;
      case FIELD_OPS_ROUTES.DISPATCH_NOTES:
        return <DispatchNoteListContent showSearch={showSearch} />;
      default:
        return <OrderListScreenContent />;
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
  };
};
