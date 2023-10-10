import { useFocusEffect } from '@react-navigation/native';
import {
  ListInputItemOptions,
  PoFile,
  RecentSearchTypes,
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  useAppSelector,
  useListPoOrdersMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React, { useCallback } from 'react';
import { getSelectedFilterIds } from '../helpers';
import { ActivityIndicator, FlatList } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortField, ZONOAPPROUTES } from '../constants';
import _ from 'lodash';
import { TrackPOCard } from './track-po-card';
import { SearchView } from '../common';

interface TrackPOViewProps {
  sortField: SortField;
  searchView?: boolean;
}

export const TrackPOView: React.FC<TrackPOViewProps> = ({
  sortField,
  searchView,
}) => {
  const [fetchPo, poResponse] = useListPoOrdersMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [pageNo, setPageNo] = React.useState(1);
  const searchTerm = useAppSelector(getSearchKey);
  const pageSize = 20;
  const dateSelectionRange = {
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };

  const handleEndReached = () => {
    if (
      !_.isEmpty(poResponse?.data) &&
      searchTerm === '' &&
      Object.keys(appliedFilters)?.length === 0
    ) {
      setPageNo(pageNo + 1);
    }
  };
  useFocusEffect(
    useCallback(() => {
      fetchPo({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          pageNo: pageNo,
          pageSize: pageSize,
          sortDirection: sortField.direction,
          sortBy: sortField.field,
          includeSummary: true,
          searchKey: searchTerm,
          startDate: moment(dateSelectionRange?.startDate?.toString()).format(
            'YYYY-MM-DD'
          ),
          endDate: moment(dateSelectionRange?.endDate?.toString()).format(
            'YYYY-MM-DD'
          ),
          orderStates: getSelectedFilterIds(
            appliedFilters,
            ListInputItemOptions.orderStatus
          ),
          filterParams: [
            ...getSelectedFilterIds(appliedFilters, ListInputItemOptions.cfa),
            ...getSelectedFilterIds(
              appliedFilters,
              ListInputItemOptions.divisions
            ),
          ],
        },
        dispatchFilters:
          Object.keys(appliedFilters)?.length === 0 ? true : false,
      });
    }, [appliedFilters, selectedPrincipal, pageNo, searchTerm, sortField])
  );

  if (searchView) {
    return (
      <SearchView<PoFile>
        recentSearchType={RecentSearchTypes.ORDERS}
        searchedResponseItems={poResponse?.data?.files}
        isLoading={poResponse?.isLoading}
        searchListElement={(item: PoFile) => (
          <TrackPOCard
            onPress={(id) => {
              //@ts-ignore
              navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
                screen: ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN,
                params: { id: id },
              });
            }}
            item={item}
          />
        )}
      />
    );
  }

  return pageNo === 1 && poResponse?.isLoading ? (
    <ActivityIndicator
      color={colors['lightTheme'].grey75Opacity}
      size={'large'}
      style={[globalStyles.height100]}
    />
  ) : (
    <FlatList
      data={poResponse?.data?.files}
      style={[globalStyles.mH12]}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <TrackPOCard
          onPress={(id) => {
            //@ts-ignore
            navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
              screen: ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN,
              params: { id: id },
            });
          }}
          item={item}
        />
      )}
      onEndReached={() => handleEndReached()}
      onEndReachedThreshold={0.0001}
    />
  );
};
