import React from 'react';
import { LedgerInfoCard } from './ledger-info-card';
import {
  MobileSiftScreen,
  PartyAccountBook,
  RecentSearchTypes,
  getMobileAppliedFilterByScreen,
  getSearchKey,
  getSelectedPrincipalAccount,
  store,
  useAppSelector,
  useGetCustomerLedgerMutation,
  useLazyGetIndividualPaymentsQuery,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModalWrapper, SearchView } from '../../common';
import moment from 'moment';
import { DEFAULT_DATE_RANGE_MAP } from '../../constants';
import { LedgerPaymentDetails } from './../ledger-payment-details';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

interface LedgerSearchViewProps {}

export const LedgerSearchView: React.FC<LedgerSearchViewProps> = () => {
  const [fetch, response] = useGetCustomerLedgerMutation();
  const [fetchPaymentDetails, paymentDetailsResponse] =
    useLazyGetIndividualPaymentsQuery();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const searchKey = useAppSelector(getSearchKey);
  const snapPoints = React.useMemo(() => ['50%', '90%'], []);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.LEDGER)
  );
  const dateRange = React.useMemo(
    () =>
      appliedFilters?.dateRange ||
      DEFAULT_DATE_RANGE_MAP[MobileSiftScreen.LEDGER],
    [appliedFilters?.dateRange]
  );
  const modalRef = React.useRef<BottomSheetModal>();

  const getPaymentDetails = (id: string | undefined) => {
    if (id) {
      fetchPaymentDetails({
        paymentId: String(id),
        includeSettlement: true,
        workspaceId: selectedPrincipal?.workspaceId ?? '',
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId ?? '',
      });
    }
  };

  React.useEffect(() => {
    if (searchKey && searchKey?.length > 2) {
      fetch({
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || '',
        inviteId: selectedPrincipal?.inviteId || '',
        startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
        endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
        pageNo: 1,
        pageSize: 20,
        searchKey: searchKey,
      });
    }
  }, [dateRange, searchKey]);

  return (
    <>
      <SearchView<PartyAccountBook>
        recentSearchType={RecentSearchTypes.LEDGER}
        searchedResponseItems={
          response?.data?.partyAccountBook as PartyAccountBook[]
        }
        isLoading={response?.isLoading}
        recordsFound={response?.data?.partyAccountBook?.length}
        searchListElement={(item: PartyAccountBook, index: number) => (
          <LedgerInfoCard
            index={index}
            item={item}
            onPress={() => {
              modalRef?.current?.present();
              getPaymentDetails(item?.paymentId);
            }}
          />
        )}
      />
      <BottomSheetModalWrapper
        ref={modalRef}
        index={1}
        snapPoints={snapPoints}
        activeOffsetY={[-250, 250]}
      >
        <LedgerPaymentDetails
          modalRef={modalRef}
          isLoading={paymentDetailsResponse?.isLoading}
          paymentDetailsResponse={paymentDetailsResponse?.data}
        />
      </BottomSheetModalWrapper>
    </>
  );
};
