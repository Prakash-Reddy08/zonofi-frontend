import React, { useEffect, useMemo, useState } from 'react';
import './invoice-list-screen.scss';
import {
  getTextFromRange,
  useInvoiceList,
  SearchByCriteria,
  useUrlDateRange,
  DateRangeFilter,
  useCustomDateRange,
  getSearchCriterias,
  InvoiceList,
  FilterModal,
  InvoiceStatusEnum,
  SVGS,
  View,
  TouchableOpacity,
  Text,
  SELLER_WEBAPP_ROUTES,
  CommonButton,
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
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot.svg';
import { useLocation, useNavigate } from 'react-router-dom';

import Popup from 'reactjs-popup';

import { ReactComponent as Checkbox } from '@zonofi/svg-icons/checkbox.svg';
import { ReactComponent as Checked } from '@zonofi/svg-icons/checked.svg';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';

export const InvoiceListScreen: React.FC = () => {
  const navigate = useNavigate();

  const sendInvoicesType = useAppSelector(getSendInvoiceType);
  const selectedInvoiceIds = useAppSelector(getSelectedItemIds);
  const isSelectedAll = useAppSelector(getIsSelectedAll);

  const {
    invoiceData,
    pageNo,
    lastItemRef,
    isPageLoading,
    lastPath,
    onInvoiceItemPress,
    onScroll,
    onSearchCancel,
    selectedCriteria,
    setSelectedCriteria,
    updateSearchParameter,
    searchResult,
    searchParameter,
    searchFilterKey,
    setSearchFilterKey,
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
  } = useInvoiceList();

  const location = useLocation();
  const path = location.pathname.split('/').pop();

  const { dateRangeFromUrl: appliedDateRange, updateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const [popupOpen, setPopupOpen] = useState(false);

  const dataToRender =
    ['invoiceId', 'customerId'].includes(searchParameter?.parameterId) &&
    searchResult &&
    searchResult?.length > 0
      ? searchResult
      : invoiceData;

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

  const onInvoicePress = () => {
    dispatch(updateSendInvoiceType('sendInvoices'));
    // updateRange(appliedDateRange);
    setPopupOpen(false);
  };

  const onPaymentRequest = () => {
    dispatch(updateSendInvoiceType('paymentRequest'));
    // updateRange(appliedDateRange);
    setPopupOpen(false);
  };

  const toolTipAction = useMemo(
    () => [
      {
        key: 'paymentRequest',
        icon: SVGS.SendPayment,
        text: 'Send Payment Request',
        onPress: onPaymentRequest,
      },
      {
        key: 'sendInvoices',
        icon: SVGS.SendInvoice,
        text: 'Send Invoices',
        onPress: onInvoicePress,
      },
    ],
    [onPaymentRequest, onInvoicePress]
  );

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

  useEffect(() => {
    console.log('sendInvoicesType : ', sendInvoicesType);
  }, [sendInvoicesType]);

  return (
    <>
      <BaseLayout
        headerProps={{
          title: getTitle(),
          leftIcon: <ArrowLeft color="#ffffff" />,
          ...(sendInvoicesType?.length !== 0 && {
            onLeftPress: () => {
              dispatch(updateSendInvoiceType(''));
              dispatch(clearSelectedItemIds());
              dispatch(clearSelectedItemsMap());
            },
          }),
          usingBaseLayout: sendInvoicesType?.length === 0,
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
                <Popup
                  trigger={
                    <div
                      className="tool-tip-trigger"
                      onClick={() => {
                        setPopupOpen(true);
                      }}
                    >
                      <ThreeDot color="#ffffff" />
                    </div>
                  }
                  position="bottom right"
                  closeOnDocumentClick
                  nested
                  arrow={false}
                  open={popupOpen}
                >
                  <View className="tool-tip-container">
                    {toolTipAction.map((item, index) => (
                      <TouchableOpacity
                        key={index}
                        className="tool-tip-container--content"
                        onPress={item.onPress}
                      >
                        <img src={item.icon} />
                        <Text className="tool-tip-container--text font-regular">
                          {item.text}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </Popup>
              ),
            },
          ],
          showSearch,
          searchElement: (
            <SearchByCriteria
              criterias={getSearchCriterias(path || 'invoices')}
              onSelectCriteria={setSelectedCriteria}
              selectedCriteria={selectedCriteria}
              onUpdateSearchParameter={updateSearchParameter}
              searchKey={searchFilterKey}
              setSearchKey={setSearchFilterKey}
              onSearchCancel={() => {
                setShowSearch(false);
                onSearchCancel();
              }}
            />
          ),
        }}
        screenProps={{ onScroll }}
      >
        {sendInvoicesType?.length !== 0 && (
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
        )}
        <InvoiceList
          isLoading={isLoading}
          invoiceData={invoiceData}
          chips={chips}
          lastPath={lastPath}
          searchParameter={searchParameter}
          searchResult={searchResult}
          dataToRender={dataToRender}
          onInvoiceItemPress={onInvoiceItemPress}
          lastItemRef={lastItemRef}
          pageNo={pageNo}
          isPageLoading={isPageLoading}
          setSelectInvoice={setSelectInvoice}
          handleSendBulkInvoice={handleSendBulkInvoice}
          showSelection={sendInvoicesType.length !== 0}
          selectionModeEnabled={sendInvoicesType.length !== 0}
        />
        {selectedInvoiceIds?.length > 0 && (
          <View className="continue-bottom-button">
            <CommonButton text="Continue" onPress={onContinuePress} />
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
