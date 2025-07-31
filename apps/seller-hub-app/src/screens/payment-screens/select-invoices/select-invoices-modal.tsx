import React, { useCallback, useEffect, useMemo, useState } from 'react';
import './select-invoice-modal.scss';
import { Dialog } from '@mui/material';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import {
  CommonButton,
  EmptyStateView,
  InvoiceCard,
  ListSkeleton,
  SortDirection,
  SpinnerLoader,
  SVGS,
  View,
  usePaginatedList,
} from '@zonofi/seller-hub';
import {
  dispatch,
  getPaymentCustomerInfo,
  getSearchKey,
  getSelectedItems,
  getSellerWorkspaceId,
  Invoice,
  updateSelectedItemsMap,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/zono-money-store';
import { debounce, isEmpty } from 'lodash';
import { ScreenWrapper } from '../../../layout';

interface SelectInvoicesModalProps {
  open: boolean;
  onClose: () => void;
}

export const SelectInvoicesModal: React.FC<SelectInvoicesModalProps> = ({
  open,
  onClose,
}) => {
  const navigateBack = onClose;

  const selctedInvoiceItems = useAppSelector(getSelectedItems);
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const searchKey = useAppSelector(getSearchKey);
  const paymentCustomerInfo = useAppSelector(getPaymentCustomerInfo);

  const [fetchInvoicesApi, invoicesApiResponse] = useLazyGetInvoiceListQuery();
  const [showSearch, setShowSearch] = useState(false);
  const [debouncedSearchValue, setDebouncedSearchValue] = useState<string>();
  const [isSearching, setIsSearching] = useState(false);

  const debouncedFunction = useMemo(
    () =>
      debounce((value: string) => {
        setDebouncedSearchValue(value);
      }, 500),
    []
  );

  useEffect(() => {
    if (searchKey) {
      setIsSearching(true);
    }
    debouncedFunction(searchKey);
  }, [searchKey, debouncedFunction]);

  useEffect(() => {
    if (invoicesApiResponse.isSuccess && isSearching) {
      setIsSearching(false);
    }
  }, [invoicesApiResponse]);

  const fetchInvoices = useCallback(
    (params: { pageNo: number; pageSize: number }) => {
      fetchInvoicesApi({
        workspaceId: sellerWorkspaceId,
        sortBy: 'invoiceDate',
        sortDirection: SortDirection.DESCENDING,
        dispatchFilter: false,
        inviteId: paymentCustomerInfo?.inviteId,
        ...params,
        ...(debouncedSearchValue ? { searchKey: debouncedSearchValue } : {}),
      });
    },
    [debouncedSearchValue]
  );

  const memoizedInvoiceData = useMemo(() => {
    return (
      invoicesApiResponse?.data?.invoices?.filter(
        (invoice) =>
          invoice.invoiceStatus === 'PP' || invoice.invoiceStatus === 'P'
      ) ?? []
    );
  }, [invoicesApiResponse?.data?.invoices]);

  // const memoizedInvoiceData = useMemo(() => {
  //   return invoicesApiResponse?.data?.invoices ?? [];
  // }, [invoicesApiResponse?.data?.invoices]);

  const {
    data: invoiceData,
    pageNo,
    lastItemRef,
    isPageLoading,
    onScroll,
    resetAll,
  } = usePaginatedList<Invoice>({
    fetchDataApiCall: fetchInvoices,
    apiResponseData: memoizedInvoiceData,
    isLoading: invoicesApiResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [debouncedSearchValue],
    isError: invoicesApiResponse.isError,
  });

  const onInvoiceItemPress = (item: Invoice) => {
    dispatch(updateSelectedItemsMap(item));
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen
      scroll="paper"
      className="invoice-modal-main"
    >
      <ScreenWrapper
        key={open ? 'open' : 'closed'}
        headerProps={{
          title: 'Select Invoices',
          onLeftPress: () => {
            resetAll();
            onClose();
          },
          rightIcons: [
            {
              icon: <SearchIcon color="#ffffff" />,
              onPress: () => setShowSearch(true),
            },
          ],
          showSearch,
          placeholderText: 'Search for Invoices',
          onSearchLeft: () => setShowSearch(false),
        }}
        onScroll={onScroll}
      >
        {pageNo === 1 &&
        (invoicesApiResponse.isUninitialized ||
          invoicesApiResponse.isFetching ||
          invoicesApiResponse.isLoading ||
          isSearching) ? (
          <ListSkeleton />
        ) : (
          <View className="invoice-list-container">
            {isEmpty(invoiceData) && (
              <EmptyStateView
                imageSrc={SVGS.NoInvoicesFound}
                message={'No Invoice Found'}
              />
            )}
            {invoiceData?.map((invoiceItem: Invoice) => (
              <InvoiceCard
                key={invoiceItem.id}
                invoiceItem={invoiceItem}
                onInvoiceItemPress={(item) => onInvoiceItemPress(item)}
                showSelection
              />
            ))}
            <View ref={lastItemRef} />
            {pageNo > 1 && isPageLoading && <SpinnerLoader />}
          </View>
        )}

        {selctedInvoiceItems.length > 0 && (
          <View className="invoice-list-button-view">
            <CommonButton
              text="Continue"
              onPress={navigateBack}
              spinnerStyle="invoice-list-button-view-spinner"
              loading={false}
              spinnerColor={'white'}
            />
          </View>
        )}
      </ScreenWrapper>
    </Dialog>
  );
};
