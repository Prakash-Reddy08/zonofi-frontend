import React, { useCallback, useState } from 'react';
import './invoice-list-screen.scss';
import {
  useUrlDateRange,
  DateRangeFilter,
  useCustomDateRange,
  FilterModal,
  TouchableOpacity,
  InvoiceActions,
  InvoiceListScreenContent,
  handleSelectAll,
  getInvoiceTitle,
  handleShare,
} from '@zonofi/seller-hub';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  DateRangeState,
  dispatch,
  FilterRoute,
  getIsSelectedAll,
  getSelectedItemIds,
  getSendInvoiceType,
  Invoice,
  updateIsSelectedAll,
  updateSendInvoiceType,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as Checkbox } from '@zonofi/svg-icons/checkbox.svg';
import { ReactComponent as Checked } from '@zonofi/svg-icons/checked.svg';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';

export const InvoiceListScreen: React.FC = () => {
  const sendInvoicesType = useAppSelector(getSendInvoiceType);
  const selectedInvoiceIds = useAppSelector(getSelectedItemIds);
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
    dispatch(updateSendInvoiceType('sendInvoices'));
    updateRange(appliedDateRange);
  }, []);

  const onPaymentRequest = useCallback(() => {
    setSelectInvoice(true);
    dispatch(updateSendInvoiceType('paymentRequest'));
    updateRange(appliedDateRange);
  }, []);

  const onShareInvoice = useCallback(() => {
    setSelectInvoice(true);
    dispatch(updateSendInvoiceType('shareInvoice'));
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
          title: getInvoiceTitle(sendInvoicesType),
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
            {
              icon: (
                <InvoiceActions
                  onInvoicePress={onInvoicePress}
                  onPaymentRequest={onPaymentRequest}
                  onShareInvoice={onShareInvoice}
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
            selectCheckbox: renderSelectAllInvoicesCheckboxInHeader(),
          }),
        }}
      >
        <InvoiceListScreenContent
          setInvoiceData={setInvoiceData}
          selectInvoice={selectInvoice}
          setSelectInvoice={setSelectInvoice}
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
