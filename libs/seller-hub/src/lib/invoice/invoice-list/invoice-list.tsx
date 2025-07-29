import React, { useEffect } from 'react';
import { Text, View } from '../../common';
import {
  ChipFilters,
  CommonButton,
  EmptyStateView,
  ListSkeleton,
  SpinnerLoader,
} from '../../components';
import { isEmpty } from 'lodash';
import { InvoiceCard } from '../invoice-card';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getSelectedItemIds,
  Invoice,
  OrderSearchParameter,
  updateSelectedItemsMap,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { SELLER_WEBAPP_ROUTES } from '../../constants';
import { useNavigate } from 'react-router-dom';
import { PNGS } from '../../assets';

interface InvoiceScreenProps {
  isLoading: boolean;
  invoiceData: Invoice[];
  chips: {
    items: {
      id: string;
      value: string;
      selected: boolean;
    }[];
    onItemPress: ({ id }: { id: string }) => void;
  }[];
  emptyStateMap?: Record<
    string,
    {
      image: string;
      message: string;
    }
  >;
  lastPath: string | undefined;
  searchParameter: OrderSearchParameter;
  searchResult: Invoice[];
  dataToRender: Invoice[];
  onInvoiceItemPress: (invoice: Invoice) => void;
  lastItemRef: React.MutableRefObject<HTMLDivElement | null>;
  pageNo: number;
  isPageLoading: boolean;
  selectInvoice?: boolean;
  setSelectInvoice?: React.Dispatch<React.SetStateAction<boolean>>;
  handleSendBulkInvoice: () => void;
  onSelectAllPress: (invoiceData: Invoice[]) => void;
}

export const InvoiceList: React.FC<InvoiceScreenProps> = ({
  isLoading,
  invoiceData,
  chips,
  searchParameter,
  searchResult,
  dataToRender,
  onInvoiceItemPress,
  onSelectAllPress,
  lastItemRef,
  pageNo,
  isPageLoading,
  selectInvoice,
  setSelectInvoice,
}) => {
  const navigate = useNavigate();
  const selectedInvoiceIds = useAppSelector(getSelectedItemIds);

  useEffect(() => {
    console.log('invoiceData : ', invoiceData);
  }, [invoiceData]);

  return isLoading ? (
    <ListSkeleton />
  ) : (
    <>
      <ChipFilters sections={chips} />
      <View
        className={`invoice-list-content ${
          selectInvoice && selectedInvoiceIds?.length
            ? 'invoice-list-content-selected'
            : ''
        }`}
      >
        {isEmpty(invoiceData) ? (
          <EmptyStateView
            imageSrc={PNGS.EmptyStateView}
            message={'No Invoices Found'}
          />
        ) : (
          <>
            <Text
              className="invoice-list-content-select-invoice font-semibold"
              onPress={() => {
                !selectInvoice
                  ? setSelectInvoice?.((prev) => !prev)
                  : selectedInvoiceIds?.length > 0
                  ? (() => {
                      dispatch(clearSelectedItemIds());
                      dispatch(clearSelectedItemsMap());
                    })()
                  : onSelectAllPress(dataToRender as Invoice[]);
              }}
            >
              {!selectInvoice
                ? 'Select'
                : selectedInvoiceIds?.length > 0
                ? 'Unselect All'
                : 'Select All'}
            </Text>
            {['invoiceId', 'customerId'].includes(
              searchParameter?.parameterId
            ) &&
              searchParameter?.value.length > 0 &&
              searchResult && (
                <Text className="invoice-list-content-search-result font-regular">
                  {searchResult?.length} result
                  {searchResult?.length > 1 ? 's' : ''} found for "
                  <Text className="font-semibold">
                    {searchParameter?.value}
                  </Text>
                  "
                </Text>
              )}

            {(dataToRender as Invoice[])?.map((invoiceItem: Invoice) => (
              <InvoiceCard
                key={invoiceItem.id}
                invoiceItem={invoiceItem}
                onInvoiceItemPress={onInvoiceItemPress}
                showSelection={selectInvoice}
                setSelectInvoice={setSelectInvoice}
              />
            ))}

            {selectInvoice && (
              <View className="invoice-list-content-footer">
                <CommonButton
                  text="Cancel"
                  buttonStyle="invoice-list-content-footer-cancel-btn"
                  textStyle="invoice-list-content-footer-cancel-btn-text font-semibold"
                  onPress={() => {
                    setSelectInvoice?.(false);
                    dispatch(clearSelectedItemIds());
                    dispatch(clearSelectedItemsMap());
                  }}
                />
                <CommonButton
                  text="Continue"
                  disabled={selectedInvoiceIds?.length < 1}
                  buttonStyle="invoice-list-content-footer-send-btn"
                  textStyle="invoice-list-content-footer-send-btn-text font-semibold"
                  onPress={() =>
                    navigate(SELLER_WEBAPP_ROUTES.VIEW_SELECTED_INVOICES)
                  }
                />
              </View>
            )}
          </>
        )}

        <View ref={lastItemRef} />
        {pageNo > 1 && isPageLoading && <SpinnerLoader />}
      </View>
    </>
  );
};
