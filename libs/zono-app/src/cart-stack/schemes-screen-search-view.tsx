import React from 'react';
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

interface SchemesScreenSearchViewProps {
  navigation: any;
  closeSearch: () => void;
}
export const SchemesScreenSearchView: React.FC<
  SchemesScreenSearchViewProps
> = ({ navigation, closeSearch }) => {
  const [fetchSchemes, fetchSchemesResponse] = useGetAllSchemesMutation();

  const searchKey = useAppSelector(getSearchKey);

  const { schemesData, totalSchemes } = useGetSchemesList({
    fetchSchemes,
    fetchSchemesResponse,
    pageNo: 1,
    resetPageNo: () => {},
    searchKey: searchKey,
  });

  return (
    <SearchView<Scheme>
      isLoading={fetchSchemesResponse.isLoading}
      searchedResponseItems={schemesData}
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
    />
  );
};
