import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { EmptyStateView, SearchView } from '../common';
import { SchemesInfoCard } from '../quick-links-stack';
import { globalStyles } from '../styles';
import { ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';
import {
  RecentSearchTypes,
  Scheme,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  getSortField,
  getTabsCurrentIndex,
  store,
  useAppSelector,
  useGetAllSchemesMutation,
  useGetSchemesList,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePagination } from '../helpers';
import { useFocusEffect } from '@react-navigation/native';

interface SchemesViewProps {
  navigation: any;
  searchView?: boolean;
}

export const SchemesView: React.FC<SchemesViewProps> = ({
  navigation,
  searchView,
}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    getCartList();
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchSchemes, fetchSchemesResponse] = useGetAllSchemesMutation();
  const [fetchCart] = useLazyListCartQuery();
  const [schemesList, setSchemesList] = useState<Scheme[]>([]);

  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const sortField = useAppSelector(getSortField);
  const currentIndex = useAppSelector(getTabsCurrentIndex);
  const selectedPrincipalAccount = getSelectedPrincipalAccount(
    store.getState()
  );

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const { schemesData } = useGetSchemesList({
    fetchSchemes,
    fetchSchemesResponse,
    pageNo: pageNo,
    sortBy: sortField.field,
    sortDirection: sortField.direction,
    resetPageNo: resetPageNo,
    isFetch: currentIndex === 1,
  });

  const getCartList = () => {
    if (
      !_.isNull(selectedPrincipalAccount?.inviteId) &&
      !_.isEmpty(selectedPrincipalAccount?.inviteId)
    ) {
      fetchCart({
        workspaceId: selectedPrincipalAccount?.principalWorkspaceId,
        body: {
          customerId: selectedPrincipalAccount?.inviteId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  };

  useEffect(() => {
    if (refreshing) {
      resetPageNo();
    }
  }, [refreshing]);

  const handleEndReached = () => {
    if (
      !_.isEmpty(fetchSchemesResponse?.data?.promotions) &&
      searchKey === ''
    ) {
      nextPage();
    }
  };

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      fetchSchemesResponse?.data
    ) {
      if (
        searchKey !== '' ||
        pageNo === 1 ||
        Object.keys(appliedFilters)?.length !== 0
      ) {
        setSchemesList(schemesData);
      } else {
        setSchemesList((prevData) => [...prevData, ...schemesData]);
      }
    }
  }, [schemesData]);

  useEffect(() => {
    paginate(
      fetchSchemesResponse,
      fetchSchemesResponse?.data?.promotions,
      () => {}
    );
  }, [fetchSchemesResponse]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
      };
    }, [])
  );

  if (searchView) {
    return (
      <SearchView<Scheme>
        isLoading={config.loading}
        searchedResponseItems={fetchSchemesResponse?.data?.promotions || []}
        recentSearchType={RecentSearchTypes.SCHEMES}
        searchListElement={(item) => (
          <SchemesInfoCard
            onPress={(id) => {
              navigation.navigate(ZONOAPPROUTES.SCHEME_DETAILS_SCREEN);
            }}
            schemeItem={item}
          />
        )}
      />
    );
  }

  return config.loading ? (
    <ActivityIndicator size={'large'} style={{ flex: 1 }} />
  ) : (
    <FlatList
      data={schemesList}
      style={[globalStyles.mH12]}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <SchemesInfoCard
          onPress={(id) => {
            navigation.navigate(ZONOAPPROUTES.SCHEME_DETAILS_SCREEN, {
              id: id,
            });
          }}
          schemeItem={item}
        />
      )}
      keyExtractor={(item, index) => index.toString()}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.001}
      ListFooterComponent={
        config.paginatedLoading && <ActivityIndicator size={'large'} />
      }
      ListEmptyComponent={() => (
        <EmptyStateView
          icon={<SVGS.NoProduct />}
          headerText={"Sorry! We coundn't find any schemes"}
        />
      )}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};
