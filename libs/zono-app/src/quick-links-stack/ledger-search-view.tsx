import React from 'react';
import { LedgerInfoCard } from './ledger-info-card';
import {
  PartyAccountBook,
  RecentSearchTypes,
  getSearchKey,
  getSelectedPrincipalAccount,
  store,
  useAppSelector,
  useGetCustomerLedgerMutation,
  useLazyGetIndividualPaymentsQuery,
} from '@zonofi/seller-rtk-store';
import {
  BottomSheetModalWrapper,
  LedgerPaymentDetails,
  SearchView,
} from '../common';
import moment from 'moment';
import { DateRangeInString } from '../types';

interface LedgerSearchViewProps {
  dateRange: DateRangeInString;
}

export const LedgerSearchView: React.FC<LedgerSearchViewProps> = ({
  dateRange,
}) => {
  const [fetch, response] = useGetCustomerLedgerMutation();
  const [fetchPaymentDetails, paymentDetailsResponse] =
    useLazyGetIndividualPaymentsQuery();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const searchKey = useAppSelector(getSearchKey);
  const snapPoints = React.useMemo(() => ['50%', '90%'], []);

  const modalRef = React.useRef(null);

  const getPaymentDetails = (id) => {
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
    if (searchKey?.length > 2) {
      fetch({
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
        inviteId: selectedPrincipal?.inviteId,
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
        searchedResponseItems={response?.data?.partyAccountBook}
        isLoading={response?.isLoading}
        recordsFound={response?.data?.partyAccountBook?.length}
        searchListElement={(item: PartyAccountBook) => (
          <LedgerInfoCard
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
          paymentDetailsResponse={paymentDetailsResponse}
        />
      </BottomSheetModalWrapper>
    </>
  );
};
