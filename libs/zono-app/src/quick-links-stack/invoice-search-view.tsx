import React, { Ref, useCallback, useEffect, useState } from 'react';
import {
  Invoice,
  RecentSearchTypes,
  dispatch,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateAllSelectedItem,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import { SearchView } from '../common';
import { DateRangeInString } from '../types';
import { InvoiceInfoCard } from './invoice-info-card';
import { ZONOAPPROUTES } from '../constants';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';

interface InvoiceSearchViewProps {
  dateRange?: DateRangeInString;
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
  const navigation = useNavigation();

  React.useEffect(() => {
    if (searchKey && searchKey?.length > 2) {
      fetchInvoice({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        searchKey: searchKey,
      });
    }
  }, [dateRange, searchKey]);

  useEffect(() => {
    if (fetchInvoiceResponse.isSuccess && fetchInvoiceResponse.data) {
      setInvoiceList(fetchInvoiceResponse.data.invoices);
    }
  }, [fetchInvoiceResponse, dateRange]);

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
            : () => {}
        }
        requiredThirdSection={requiredThirdSection}
        onInfoCardPress={
          screen === 'payment' ? () => {} : () => onInfoCardPress(item)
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
