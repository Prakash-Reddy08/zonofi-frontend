import { useState, useMemo, useCallback } from 'react';
import {
  DateRangeFilter,
  FilterModal,
  handleSelectAll,
  InvoiceActions,
  InvoiceListScreenContent,
  NetworkStatus,
  SelectAllToggleInHeader,
  useCustomDateRange,
  useCustomNavigate,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import {
  getExtraDetails,
  useAppSelector,
  Invoice,
  dispatch,
  updateSendInvoiceType,
  updateIsSelectedAll,
  clearSelectedItemIds,
  clearSelectedItemsMap,
  getIsSelectedAll,
  FilterRoute,
  DateRangeState,
  getSendInvoiceType,
  removeSearchKey,
} from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../layout';
import { useLocation, useNavigate } from 'react-router-dom';

export const CustomerProfileInvoiceScreen: React.FC = () => {
  const navigate = useNavigate();
  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const customerDetails = useAppSelector(getExtraDetails);
  const isSelectedAll = useAppSelector(getIsSelectedAll);
  const sendInvoicesType = useAppSelector(getSendInvoiceType);

  const [invoiceData, setInvoiceData] = useState<Invoice[]>([] as Invoice[]);
  const [selectInvoice, setSelectInvoice] = useState<boolean>(false);
  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [filterPage, setFilterPage] = useState<string>();
  const [showFilter, setShowFilter] = useState<boolean>(false);

  const onInvoicePress = useCallback(() => {
    setSelectInvoice(true);
    dispatch(updateSendInvoiceType('sendInvoices'));
  }, []);

  const onPaymentRequest = useCallback(() => {
    setSelectInvoice(true);
    dispatch(updateSendInvoiceType('paymentRequest'));
  }, []);

  const searchProps = useMemo(
    () => ({
      enabled: showSearch,
      onSearchAction: () => setShowSearch(false),
    }),
    [showSearch]
  );

  const handleToggleSelectAll = useCallback(() => {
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
  }, [isSelectedAll, invoiceData]);

  const { onBack } = useCustomNavigate();

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Invoices',
        subtitle: customerDetails?.customerName ?? '',
        leftIcon: {
          onPress: () => {
            setShowSearch(false);
            dispatch(clearSelectedItemsMap());
            dispatch(clearSelectedItemIds());
            dispatch(updateSendInvoiceType(''));
            dispatch(updateIsSelectedAll(false));
            dispatch(removeSearchKey());
            onBack();
          },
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
          {
            icon: (
              <InvoiceActions
                onInvoicePress={onInvoicePress}
                onPaymentRequest={onPaymentRequest}
              />
            ),
          },
        ],
      }}
      selectCheckbox={
        sendInvoicesType?.length !== 0 && (
          <SelectAllToggleInHeader
            handleToggleSelectAll={handleToggleSelectAll}
          />
        )
      }
      disableScroll
    >
      <InvoiceListScreenContent
        setInvoiceData={setInvoiceData}
        selectInvoice={selectInvoice}
        setSelectInvoice={setSelectInvoice}
        setShowSearch={setShowSearch}
        searchConfig={searchProps}
        setShowFilter={setShowFilter}
      />
      <FilterModal
        route={FilterRoute.Invoice}
        onClose={() => setShowFilter(false)}
        open={showFilter}
        filterPage={filterPage}
      />
    </ScreenWrapper>
  );
};
