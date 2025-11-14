import React from 'react';
import {
  DateRangeState,
  FilterRoute,
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getSendInvoiceType,
  getWorkspace,
  updateSendInvoiceType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../layout';
import './daybook-screen.scss';
import {
  FIELD_OPS_ROUTES,
  FilterButton,
  FilterModal,
  DateRangeFilter,
  InvoiceActions,
  NetworkStatus,
} from '@zonofi/seller-hub';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';
import { useDaybookScreen } from './use-daybook-screen';
import { useLocation } from 'react-router-dom';

export const DaybookScreen = () => {
  const { pathname: path } = useLocation();

  const workspace = useAppSelector(getWorkspace);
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
    setShowSearch,
    setSelectInvoice,
    appliedDateRange,
    applyNewDateRange,
    searchProps,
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
              icon: <NetworkStatus />,
              allowCustomStyle: true,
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
