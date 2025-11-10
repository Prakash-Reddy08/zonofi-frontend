import React from 'react';
import {
  DateRangeState,
  FilterRoute,
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getSearchParameter,
  getSendInvoiceType,
  getShowSearchWindow,
  getWorkspace,
  updateSendInvoiceType,
  updateShowSearchWindow,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../layout';
import './daybook-screen.scss';
import {
  FIELD_OPS_ROUTES,
  SearchByCriteria,
  updateSearchParameter,
  onSearchCancel,
  OrderSearchResult,
  FilterButton,
  FilterModal,
  DateRangeFilter,
  InvoiceActions,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';
import { useDaybookScreen } from './use-daybook-screen';
import { useLocation } from 'react-router-dom';

export const DaybookScreen = () => {
  const { pathname: path } = useLocation();

  const workspace = useAppSelector(getWorkspace);
  const searchParameter = useAppSelector(getSearchParameter);
  const showSearchWindow = useAppSelector(getShowSearchWindow);
  const sendInvoicesType = useAppSelector(getSendInvoiceType);

  const {
    filterPage,
    setFilterPage,
    filterRoute,
    showFilter,
    onInvoicePress,
    onPaymentRequest,
    renderSelectAllInvoicesCheckboxInHeader,
    renderTabContent,
    renderTabs,
    setShowFilter,
    showSearch,
    setShowSearch,
    setSelectInvoice,
    appliedDateRange,
    applyNewDateRange,
    searchResult,
    isSearchListApiLoading,
  } = useDaybookScreen();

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
            [FIELD_OPS_ROUTES.ORDERS_LIST, FIELD_OPS_ROUTES.PAYMENT].includes(
              path
            ) && {
              icon: <FilterButton route={FilterRoute.Payment} />,
              onPress: () => setShowFilter(true),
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
            path === FIELD_OPS_ROUTES.INVOICES_LIST && {
              icon: (
                <InvoiceActions
                  onInvoicePress={onInvoicePress}
                  onPaymentRequest={onPaymentRequest}
                />
              ),
            },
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
        route={filterRoute}
        onClose={() => setShowFilter(false)}
        open={showFilter}
        filterPage={filterPage}
      />
    </>
  );
};
