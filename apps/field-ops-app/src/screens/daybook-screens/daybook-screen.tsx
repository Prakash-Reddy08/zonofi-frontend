import React, { useCallback, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  DateRangeState,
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
  getWorkspace,
  updateIsSelectedAll,
  updateSendInvoiceType,
  updateShowSearchWindow,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../layout';
import './daybook-screen.scss';
import {
  FIELD_OPS_ROUTES,
  OrderListScreenContent,
  InvoiceListScreenContent,
  AcceptPaymentScreenContent,
  SearchByCriteria,
  updateSearchParameter,
  onSearchCancel,
  OrderSearchResult,
  useOrderSearch,
  FilterButton,
  FilterModal,
  DateRangeFilter,
  useUrlDateRange,
  useCustomDateRange,
  handleSelectAll,
  TouchableOpacity,
  InvoiceActions,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as Checkbox } from '@zonofi/svg-icons/checkbox.svg';
import { ReactComponent as Checked } from '@zonofi/svg-icons/checked.svg';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';

export const DaybookScreen = () => {
  const navigate = useNavigate();

  const location = useLocation();
  const path = location.pathname;
  console.log('path : ', path);

  const { searchResult, isSearchListApiLoading } = useOrderSearch();

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const workspace = useAppSelector(getWorkspace);
  const searchParameter = useAppSelector(getSearchParameter);
  const showSearchWindow = useAppSelector(getShowSearchWindow);
  const sendInvoicesType = useAppSelector(getSendInvoiceType);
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
        return <></>;
      default:
        return <OrderListScreenContent />;
    }
  };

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

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Daybook',
          subtitle: workspace?.user?.firstName || '',
          leftIcon: {
            icon: <ArrowLeft color="#ffffff" />,
            onPress:
              sendInvoicesType?.length !== 0
                ? () => {
                    setSelectInvoice(false);
                    dispatch(updateSendInvoiceType(''));
                    dispatch(clearSelectedItemIds());
                    dispatch(clearSelectedItemsMap());
                  }
                : undefined,
          },
          layout: {
            usingBaseLayout: sendInvoicesType?.length === 0,
          },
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
            path === FIELD_OPS_ROUTES.ORDERS_LIST
              ? {
                  icon: <FilterButton route={FilterRoute.Order} />,
                  onPress: () => {
                    setFilterPage('Sort');
                    setShowFilter(true);
                  },
                }
              : path === FIELD_OPS_ROUTES.INVOICES_LIST
              ? {
                  icon: (
                    <InvoiceActions
                      onInvoicePress={onInvoicePress}
                      onPaymentRequest={onPaymentRequest}
                    />
                  ),
                }
              : null,
          ],
          search: {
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
            }),
          },
        }}
        screenProps={{
          tabs: renderTabs(),
          disableScroll: true,
        }}
        filterProps={{
          ...(path === FIELD_OPS_ROUTES.INVOICES_LIST &&
            sendInvoicesType?.length !== 0 && {
              selectCheckbox: renderSelectAllInvoicesCheckboxInHeader(),
            }),
        }}
      >
        {renderTabContent()}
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
