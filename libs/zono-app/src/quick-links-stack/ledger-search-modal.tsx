import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef, useEffect } from 'react';
import { AnimatedSearchBar, BlurBackground, SearchView } from '../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import {
  PartyAccountBook,
  RecentSearchTypes,
  dispatch,
  getSearchKey,
  getSelectedPrincipalAccount,
  store,
  updateSearchKey,
  useAppSelector,
  useGetCustomerLedgerMutation,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../constants';
import { LedgerInfoCard } from './ledger-info-card';
import moment from 'moment';

interface LedgerSearchModalProps {
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

export const LedgerSearchModal = forwardRef(
  (props: LedgerSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const snapPoints = React.useMemo(() => ['97%'], []);
    const activeOffsetY = [-250, 250];

    const { dateRange } = props;

    const [fetch, response] = useGetCustomerLedgerMutation();
    const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
    const searchKey = useAppSelector(getSearchKey);

    useEffect(() => {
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
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        backdropComponent={() => <BlurBackground />}
        handleComponent={null}
        activeOffsetY={activeOffsetY}
      >
        <View
          style={[
            { backgroundColor: colors['lightTheme'].midnightBlue },
            globalStyles.bottomBorderR12,
            globalStyles.pT10,
          ]}
        >
          <AnimatedSearchBar
            onPress={() => {
              dispatch(updateSearchKey(''));
              ref?.current?.close();
            }}
            recentSearchType={RecentSearchTypes.LEDGER}
            placeholder={Strings.SEARCH_BY_DOC_NUMBER}
          />
        </View>
        <SearchView<PartyAccountBook>
          recentSearchType={RecentSearchTypes.LEDGER}
          searchedResponseItems={response?.data?.partyAccountBook}
          isLoading={response?.isLoading}
          searchListElement={(item: PartyAccountBook) => (
            <LedgerInfoCard item={item} />
          )}
        />
      </BottomSheetModal>
    );
  }
);
