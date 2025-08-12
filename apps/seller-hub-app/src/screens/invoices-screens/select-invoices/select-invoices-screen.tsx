import { useMemo } from 'react';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getIsSelectedAll,
  getSelectedItemIds,
  getSendInvoiceType,
  Invoice,
  updateIsSelectedAll,
  useAppSelector,
} from '@zonofi/zono-money-store';
import './select-invoices-screen.scss';
import { ScreenWrapper } from '../../../layout';
import { useNavigate } from 'react-router-dom';
import {
  CommonButton,
  getTextFromRange,
  InvoiceList,
  InvoiceStatusEnum,
  SELLER_WEBAPP_ROUTES,
  Text,
  TouchableOpacity,
  useInvoiceList,
  useUrlDateRange,
  View,
} from '@zonofi/seller-hub';
import { ReactComponent as Checkbox } from '@zonofi/svg-icons/checkbox.svg';
import { ReactComponent as Checked } from '@zonofi/svg-icons/checked.svg';

export const SelectInvoicesScreen: React.FC = () => {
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
    statusFilters,
    onInvoiceItemPress,
    onScroll,
    searchResult,
    searchParameter,
    isLoading,
    handleSendBulkInvoice,
    setAppliedStatus,
    handleSelectAll,
  } = useInvoiceList();

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();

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
    [appliedDateRange, statusFilters],
  );

  const getTitle = () => {
    if (sendInvoicesType === 'paymentRequest') return 'Send Payment Request';
    else if (sendInvoicesType === 'sendInvoices') return 'Send Invoices';
    else return 'Send Invoices';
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

  return (
    <ScreenWrapper
      headerProps={{
        title: getTitle(),
        onLeftPress: () => {
          dispatch(updateIsSelectedAll(false));
          dispatch(clearSelectedItemIds());
          dispatch(clearSelectedItemsMap());
          navigate(SELLER_WEBAPP_ROUTES.INVOICES_LIST);
        },
      }}
    >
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

      <div className="scrollable-content" onScroll={onScroll}>
        <InvoiceList
          isLoading={isLoading}
          invoiceData={invoiceData}
          chips={chips}
          lastPath={lastPath}
          searchParameter={searchParameter}
          searchResult={searchResult}
          dataToRender={invoiceData}
          onInvoiceItemPress={onInvoiceItemPress}
          lastItemRef={lastItemRef}
          pageNo={pageNo}
          isPageLoading={isPageLoading}
          handleSendBulkInvoice={handleSendBulkInvoice}
          showSelection={true}
          selectionModeEnabled={true}
        />
      </div>

      {selectedInvoiceIds?.length > 0 && (
        <View className="continue-bottom-button">
          <CommonButton text="Continue" onPress={onContinuePress} />
        </View>
      )}
    </ScreenWrapper>
  );
};
