import React, { useCallback, useMemo } from 'react';
import './invoice-list-screen.scss';
import {
  getTextFromRange,
  useInvoiceList,
  useUrlDateRange,
  DateRangeFilter,
  useCustomDateRange,
  InvoiceList,
  FilterModal,
  InvoiceStatusEnum,
  View,
  TouchableOpacity,
  Text,
  SELLER_WEBAPP_ROUTES,
  CommonButton,
  InvoiceActions,
  ChipFilters,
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
import { BaseLayout } from '../../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { useNavigate } from 'react-router-dom';
import { ReactComponent as Checkbox } from '@zonofi/svg-icons/checkbox.svg';
import { ReactComponent as Checked } from '@zonofi/svg-icons/checked.svg';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';

export const InvoiceListScreen: React.FC = () => {
  const navigate = useNavigate();

  const sendInvoicesType = useAppSelector(getSendInvoiceType);
  const selectedInvoiceIds = useAppSelector(getSelectedItemIds);
  const isSelectedAll = useAppSelector(getIsSelectedAll);

  console.log({ sendInvoicesType });

  const {
    invoiceData,
    pageNo,
    lastItemRef,
    isPageLoading,
    lastPath,
    onInvoiceItemPress,
    onScroll,
    statusFilters,
    showFilter,
    setShowFilter,
    showSearch,
    setShowSearch,
    isLoading,
    filterPage,
    setFilterPage,
    setSelectInvoice,
    handleSendBulkInvoice,
    setAppliedStatus,
    handleSelectAll,
    searchKey,
    onSearchCancel,
  } = useInvoiceList();

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const chips = useMemo(
    () => [
      {
        items: [
          { id: '', value: getTextFromRange(appliedDateRange), selected: true },
        ],
        onItemPress: () => {},
      },
      {
        items: statusFilters,
        onItemPress: ({ id }: { id: string }) =>
          setAppliedStatus(id ? [id as InvoiceStatusEnum] : []),
      },
    ],
    [appliedDateRange, statusFilters]
  );

  const onInvoicePress = useCallback(() => {
    setSelectInvoice(true);
    dispatch(updateSendInvoiceType('sendInvoices'));
    // updateRange(appliedDateRange);
  }, []);

  const onPaymentRequest = useCallback(() => {
    setSelectInvoice(true);
    dispatch(updateSendInvoiceType('paymentRequest'));
    // updateRange(appliedDateRange);
  }, []);

  const getTitle = () => {
    if (sendInvoicesType === 'paymentRequest') return 'Send Payment Request';
    else if (sendInvoicesType === 'sendInvoices') return 'Send Invoices';
    else return 'Invoices';
  };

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

  const onContinuePress = () => {
    navigate(SELLER_WEBAPP_ROUTES.VIEW_SELECTED_INVOICES);
  };

  const renderSelectAllInvoicesCheckboxInHeader = () => {
    return (
      <View className="select-option-container">
        <TouchableOpacity
          className="select-option-container--left"
          onPress={handleToggleSelectAll}
        >
          {isSelectedAll ? (
            <Checked color="#0067FF" width={20} height={20} />
          ) : (
            <Checkbox color="#8C8C8C" width={20} height={20} />
          )}
          <Text className="select-option-container--left-text font-semibold">
            {isSelectedAll ? 'Unselect All' : 'Select All'}
          </Text>
        </TouchableOpacity>

        {selectedInvoiceIds?.length > 0 && (
          <Text className="select-option-container--right-text font-semibold">
            {`${selectedInvoiceIds.length} Selected`}
          </Text>
        )}
      </View>
    );
  };

  return (
    <>
      <BaseLayout
        headerProps={{
          title: getTitle(),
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
                />
              ),
            },
          ],
          search: {
            enabled: showSearch,
            onSearchAction: () => setShowSearch(false),
          },
        }}
        screenProps={{ onScroll }}
        filterProps={{
          chipFilters: <ChipFilters sections={chips} />,
          ...(sendInvoicesType?.length !== 0 && {
            selectCheckbox: renderSelectAllInvoicesCheckboxInHeader(),
          }),
        }}
      >
        <InvoiceList
          isLoading={isLoading}
          invoiceData={invoiceData}
          lastPath={lastPath}
          onInvoiceItemPress={onInvoiceItemPress}
          lastItemRef={lastItemRef}
          pageNo={pageNo}
          isPageLoading={isPageLoading}
          setSelectInvoice={setSelectInvoice}
          handleSendBulkInvoice={handleSendBulkInvoice}
          showSelection={sendInvoicesType?.length !== 0}
          selectionModeEnabled={sendInvoicesType?.length !== 0}
          searchKey={searchKey}
          showSearch={showSearch}
          onSearchCancel={onSearchCancel}
        />
        {selectedInvoiceIds?.length > 0 && (
          <View className="continue-bottom-button">
            <CommonButton
              text="View Selected Invoices"
              onPress={onContinuePress}
            />
          </View>
        )}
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
