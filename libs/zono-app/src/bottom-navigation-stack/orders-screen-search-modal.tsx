import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  OrderData,
  RecentSearchTypes,
  dispatch,
  getSearchKey,
  getSelectedPrincipalAccount,
  getTabsCurrentIndex,
  store,
  updateSearchKey,
  useAppSelector,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';

import React, { Ref, forwardRef } from 'react';
import { View } from 'react-native';
import { AnimatedSearchBar, BlurBackground, SearchView } from '../common';
import { colors, globalStyles } from '../styles';
import { SortDirection, Strings } from '../constants';
import { OrdersView } from './orders-view';
import { TrackPOView } from './track-po-view';
import { LatestOrderCard } from './latest-order-card';
import moment from 'moment';

interface OrdersScreenSearchModalProps {
  navigateToOrderDetails: (id: number) => void;
  navigateToPoDetails: (id: string) => void;
}

export const OrdersScreenSearchModal = forwardRef(
  (props: OrdersScreenSearchModalProps, ref: Ref<BottomSheetModal>) => {
    const { navigateToOrderDetails, navigateToPoDetails } = props;
    const snapPoints = React.useMemo(() => ['97%'], []);
    const currentIndex = getTabsCurrentIndex(store.getState());
    const searchTerm = useAppSelector(getSearchKey);
    const [fetchOrders, ordersResponse] = useListOrdersMutation();
    const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
    const sortField = {
      field: 'orderDate',
      direction: SortDirection.DESCENDING,
    };
    const dateSelectionRange = {
      startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    };

    React.useEffect(() => {
      if (searchTerm.length > 2) {
        fetchOrders({
          params: {
            customerWorkspaceId: selectedPrincipal.workspaceId,
            workspaceId: selectedPrincipal.principalWorkspaceId,
          },
          body: {
            workspaceId: selectedPrincipal.principalWorkspaceId,
            customerId: selectedPrincipal.inviteId,
            pageNo: 1,
            pageSize: 20,
            skip: 1,
            sortBy: sortField.field,
            sortDirection: sortField.direction,
            includeSummary: true,
            includeInvoice: true,
            includeProductInfo: true,
            includeCFA: true,
            includeDivision: true,
            includeStatus: true,
            startDate: moment(dateSelectionRange?.startDate?.toString()).format(
              'YYYY-MM-DD'
            ),
            endDate: moment(dateSelectionRange?.endDate?.toString()).format(
              'YYYY-MM-DD'
            ),
            searchKeyword: searchTerm,
          },
          dispatchFilters: false,
        });
      }
    }, []);

    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        backdropComponent={() => <BlurBackground />}
        handleComponent={null}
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
            recentSearchType={RecentSearchTypes.ORDERS}
            placeholder={Strings.SEARCH_BY_SKU_OR_PRODUCT}
          />
        </View>

        {currentIndex === 0 ? (
          <SearchView<OrderData>
            recentSearchType={RecentSearchTypes.ORDERS}
            searchedResponseItems={ordersResponse?.data?.order}
            isLoading={ordersResponse?.isLoading}
            searchListElement={(item: OrderData) => (
              <LatestOrderCard
                orderItem={item}
                onPress={(id: number) => {
                  navigateToOrderDetails(id);
                  ref.current.close();
                }}
                isLatest={false}
                showDownloadButton={false}
              />
            )}
          />
        ) : (
          <TrackPOView
            searchView={true}
            navigate={(id: string) => {
              navigateToPoDetails(id);
              ref.current.close();
            }}
          />
        )}
      </BottomSheetModal>
    );
  }
);
