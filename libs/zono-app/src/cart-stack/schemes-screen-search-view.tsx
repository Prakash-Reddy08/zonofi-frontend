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
}
export const SchemesScreenSearchView: React.FC<
  SchemesScreenSearchViewProps
> = ({ navigation }) => {
  const [fetchSchemes, fetchSchemesResponse] = useGetAllSchemesMutation();

  const searchKey = useAppSelector(getSearchKey);

  const { schemesData } = useGetSchemesList({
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
};
