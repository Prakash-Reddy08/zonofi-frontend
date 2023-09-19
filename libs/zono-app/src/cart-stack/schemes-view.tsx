import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList } from 'react-native';
import { EmptyStateView, SearchView } from '../common';
import { SchemesInfoCard } from '../quick-links-stack';
import { globalStyles } from '../styles';
import { ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';
import {
  RecentSearchTypes,
  Scheme,
  getAppliedFilters,
  getSearchKey,
  useAppSelector,
  useGetAllSchemesMutation,
  useGetSchemesList,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePagination } from '../helpers';

interface SchemesViewProps {
  navigation: any;
  sortField: any;
  searchView?: boolean;
}

export const SchemesView: React.FC<SchemesViewProps> = ({
  navigation,
  sortField,
  searchView,
}) => {
  const [fetchSchemes, fetchSchemesResponse] = useGetAllSchemesMutation();

  const [schemesList, setSchemesList] = useState<Scheme[]>([]);

  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const { config, paginate, pageNo, nextPage, stopPagination } =
    usePagination();

  const { schemesData } = useGetSchemesList({
    fetchSchemes,
    fetchSchemesResponse,
    pageNo: pageNo,
    sortBy: sortField.field,
    sortDirection: sortField.direction,
  });

  const handleEndReached = () => {
    if (
      !_.isEmpty(fetchSchemesResponse?.data) &&
      searchKey === '' &&
      Object.keys(appliedFilters)?.length === 0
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

  if (searchView) {
    return (
      <SearchView<Scheme>
        isLoading={config.loading}
        searchedResponseItems={schemesList}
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

  return schemesList?.length === 0 && !config.loading ? (
    <EmptyStateView
      icon={<SVGS.NoProduct />}
      headerText={"Sorry! We coundn't find any schemes"}
    />
  ) : config.loading ? (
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
    />
  );
};
