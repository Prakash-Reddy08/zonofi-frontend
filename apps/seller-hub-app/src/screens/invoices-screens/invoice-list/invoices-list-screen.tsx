import React, { useCallback, useState } from 'react';
import './invoice-list-screen.scss';
import {
  useUrlDateRange,
  DateRangeFilter,
  useCustomDateRange,
  FilterModal,
  SendActionTooltip,
  InvoiceListScreenContent,
  handleSelectAll,
  getInvoiceTitle,
  SelectAllCheckboxInHeader,
} from '@zonofi/seller-hub';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  DateRangeState,
  dispatch,
  FilterRoute,
  getIsSelectedAll,
  getSendType,
  Invoice,
  updateIsSelectedAll,
  updateSendType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';

export const InvoiceListScreen: React.FC = () => {
  const sendInvoicesType = useAppSelector(getSendType);
  const isSelectedAll = useAppSelector(getIsSelectedAll);

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [filterPage, setFilterPage] = useState<string>();
  const [showFilter, setShowFilter] = useState<boolean>(false);
  const [selectInvoice, setSelectInvoice] = useState<boolean>(false);
  const [invoiceData, setInvoiceData] = useState<Invoice[]>([] as Invoice[]);

  const onInvoicePress = useCallback(() => {
    setSelectInvoice(true);
    dispatch(updateSendType('sendInvoices'));
    updateRange(appliedDateRange);
  }, []);

  const onPaymentRequest = useCallback(() => {
    setSelectInvoice(true);
    dispatch(updateSendType('paymentRequest'));
    updateRange(appliedDateRange);
  }, []);

  const onShareInvoice = useCallback(() => {
    setSelectInvoice(true);
    dispatch(updateSendType('shareInvoice'));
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

  return (
    <>
      <BaseLayout
        headerProps={{
          title: getInvoiceTitle(sendInvoicesType),
          leftIcon: {
            icon: <ArrowLeft color="#ffffff" />,
            onPress:
              sendInvoicesType?.length !== 0
                ? () => {
                    setSelectInvoice(false);
                    dispatch(updateSendType(''));
                    dispatch(clearSelectedItemIds());
                    dispatch(clearSelectedItemsMap());
                    dispatch(updateIsSelectedAll(false));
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
            {
              icon: (
                <SendActionTooltip
                  type="INVOICE"
                  onInvoicePress={onInvoicePress}
                  onPaymentRequest={onPaymentRequest}
                />
              ),
            },
          ],
          search: {
            enabled: showSearch,
            onSearchAction: () => setShowSearch(false),
          },
        }}
        screenProps={{ disableScroll: true }}
        filterProps={{
          ...(sendInvoicesType?.length !== 0 && {
            selectCheckbox: (
              <SelectAllCheckboxInHeader
                handleToggleSelectAll={handleToggleSelectAll}
              />
            ),
          }),
        }}
      >
        <InvoiceListScreenContent
          setInvoiceData={setInvoiceData}
          selectInvoice={selectInvoice}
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
