import React from 'react';
import {
  DateRangeState,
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
  FilterModal,
  DateRangeFilter,
  InvoiceActions,
  NetworkStatus,
  PaymentActions,
} from '@zonofi/seller-hub';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';
import { useDaybookScreen } from './use-daybook-screen';
import { useLocation } from 'react-router-dom';

export const DaybookScreen: React.FC = () => {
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
    renderTabContent,
    renderTabs,
    setShowFilter,
    setSelectInvoice,
    appliedDateRange,
    applyNewDateRange,
    filterProps,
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
            path === FIELD_OPS_ROUTES.PAYMENT && {
              icon: <PaymentActions onSendPayment={() => {}} />,
            },
          ],
        }}
        screenProps={{
          tabs: renderTabs(),
          disableScroll: true,
        }}
        filterProps={{
          ...filterProps,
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
