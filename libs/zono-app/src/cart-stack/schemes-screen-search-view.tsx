import React, { useEffect, useState } from 'react';
import { SearchView } from '../common';
import {
  RecentSearchTypes,
  Scheme,
  getSearchKey,
  useAppSelector,
  useGetAllSchemesMutation,
  useGetSchemesList,
} from '@zonofi/seller-rtk-store';
import { SchemesInfoCard } from '../quick-links-stack';
import { ZONOAPPROUTES } from '../constants';
import { usePagination } from '../helpers';
import { isEmpty } from 'lodash';

interface SchemesScreenSearchViewProps {
  navigation: any;
  closeSearch: () => void;
}
export const SchemesScreenSearchView: React.FC<
  SchemesScreenSearchViewProps
> = ({ navigation, closeSearch }) => {
  const [fetchSchemes, fetchSchemesResponse] = useGetAllSchemesMutation();

  const searchKey = useAppSelector(getSearchKey);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const [schemesList, setSchemesList] = useState<Scheme[]>([]);
  const { schemesData, totalSchemes } = useGetSchemesList({
    fetchSchemes,
    fetchSchemesResponse,
    pageNo: 1,
    resetPageNo: resetPageNo,
    searchKey: searchKey,
  });

  const handleEndReached = () => {
    if (isEmpty(fetchSchemesResponse?.data?.promotions)) {
      nextPage();
    }
  };

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      fetchSchemesResponse?.data
    ) {
      if (pageNo === 1) {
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

  return (
    <SearchView<Scheme>
      isLoading={config.loading}
      searchedResponseItems={schemesList}
      recentSearchType={RecentSearchTypes.SCHEMES}
      recordsFound={totalSchemes}
      searchListElement={(item) => (
        <SchemesInfoCard
          onPress={(id) => {
            closeSearch();
            navigation.navigate(ZONOAPPROUTES.SCHEME_DETAILS_SCREEN, {
              id: id,
            });
          }}
          schemeItem={item}
        />
      )}
      onEndReached={handleEndReached}
    />
  );
};
