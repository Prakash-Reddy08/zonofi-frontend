import React, { Ref, useCallback, useEffect, useState } from 'react';
import {
  Invoice,
  MobileSiftScreen,
  RecentSearchTypes,
  dispatch,
  getCurrentChannel,
  getMobileAppliedFilterByScreen,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateAllSelectedItem,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import { SearchView } from '../../common';
import { InvoiceInfoCard } from './invoice-info-card';
import { DEFAULT_DATE_RANGE_MAP, ZONOAPPROUTES } from '../../constants';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';

interface InvoiceSearchViewProps {
  screen?: string;
  searchRef?: Ref<BottomSheetModal>;
}

export const InvoiceSearchView: React.FC<InvoiceSearchViewProps> = ({
  screen = '',
  searchRef,
}) => {
  const [fetchInvoice, fetchInvoiceResponse] = useLazyGetInvoiceListQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);
  const workspaceId = useAppSelector(getWorkspaceId);
  const channel = useAppSelector(getCurrentChannel);

  const [invoiceList, setInvoiceList] = useState<Invoice[]>([]);
  const navigation = useNavigation();

  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.INVOICES)
  );
  const dateRange = React.useMemo(
    () =>
      appliedFilters?.dateRange ||
      DEFAULT_DATE_RANGE_MAP[MobileSiftScreen.INVOICES],
    [appliedFilters?.dateRange]
  );

  React.useEffect(() => {
    if (searchKey && searchKey?.length > 2) {
      fetchInvoice({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        searchKey: searchKey,
        pageNo: 1,
        pageSize: 20,
        sortBy: screen === 'thread' ? 'dueDate' : 'createdDate',
        sortDirection: screen === 'thread' ? 'ASC' : 'DESC',
        ...(screen === 'thread'
          ? { inviteId: channel?.customerId }
          : {
              endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
              startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
            }),
      });
    }
  }, [
    screen,
    dateRange,
    searchKey,
    selectedPrincipal?.principalWorkspaceId,
    workspaceId,
  ]);

  useEffect(() => {
    if (fetchInvoiceResponse.isSuccess && fetchInvoiceResponse.data) {
      setInvoiceList(fetchInvoiceResponse.data.invoices);
    }
  }, [fetchInvoiceResponse]);

  const onInfoCardPress = (item: Invoice) => {
    //@ts-ignore
    searchRef.current?.close();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.INVOICE_DETAILS_SCREEN,
      params: {
        id: item?.id,
      },
    });
  };

  const renderInvoiceInfoCard = useCallback(
    (item: Invoice, index: number) => (
      <InvoiceInfoCard
        key={`${item?.id}-${index}`}
        item={item}
        screen={screen}
        onPaymentInvoicePress={
          screen === 'payment'
            ? (item: Invoice) => dispatch(updateAllSelectedItem(item))
            : () => {}
        }
        onInfoCardPress={
          screen === 'payment' ? () => {} : () => onInfoCardPress(item)
        }
      />
    ),
    [screen]
  );

  return (
    <SearchView<Invoice>
      recentSearchType={RecentSearchTypes.Invoice}
      searchedResponseItems={invoiceList ?? []}
      isLoading={
        fetchInvoiceResponse?.isLoading || fetchInvoiceResponse.isFetching
      }
      recordsFound={fetchInvoiceResponse?.data?.invoices?.length}
      searchListElement={renderInvoiceInfoCard}
    />
  );
};
