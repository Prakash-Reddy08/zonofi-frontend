import React, { Ref, useCallback, useEffect, useState } from 'react';
import {
  Invoice,
  RecentSearchTypes,
  dispatch,
  getAllSelectedItems,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateAllSelectedItem,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import { SearchView } from '../common';
import { DateRange } from '../types';
import { InvoiceInfoCard } from './invoice-info-card';
import { ZONOAPPROUTES } from '../constants';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';

interface InvoiceSearchViewProps {
  dateRange?: DateRange;
  screen?: string;
  requiredThirdSection?: React.ReactNode;
  searchRef?: Ref<BottomSheetModal>;
}

export const InvoiceSearchView: React.FC<InvoiceSearchViewProps> = ({
  dateRange,
  screen = '',
  requiredThirdSection,
  searchRef,
}) => {
  const [fetchInvoice, fetchInvoiceResponse] = useLazyGetInvoiceListQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [invoiceList, setInvoiceList] = useState<Invoice[]>([]);
  const allSelectedItems = useAppSelector(getAllSelectedItems);
  const navigation = useNavigation();
  React.useEffect(() => {
    if (searchKey?.length > 2) {
      fetchInvoice({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        searchKey: searchKey,
      });
    }
  }, [dateRange, searchKey]);

  useEffect(() => {
    if (fetchInvoiceResponse.isSuccess && fetchInvoiceResponse.data) {
      if (screen === 'payment') {
        const newInvoices = fetchInvoiceResponse.data.invoices.map(
          (invoice) => ({
            ...invoice,
            isSelected: allSelectedItems.some(
              (existingItem) => existingItem.id === invoice.id
            ),
          })
        );
        setInvoiceList(newInvoices);
      } else {
        setInvoiceList(fetchInvoiceResponse.data.invoices);
      }
    }
  }, [fetchInvoiceResponse, allSelectedItems, dateRange]);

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
    (item: Invoice) => (
      <InvoiceInfoCard
        key={item.id}
        item={item}
        screen={screen}
        onPaymentInvoicePress={
          screen === 'payment'
            ? (item: Invoice) => dispatch(updateAllSelectedItem(item))
            : undefined
        }
        requiredThirdSection={requiredThirdSection}
        onInfoCardPress={
          screen === 'payment' ? undefined : () => onInfoCardPress(item)
        }
      />
    ),
    [screen, requiredThirdSection]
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
