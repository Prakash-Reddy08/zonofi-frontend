import React from 'react';
import { SearchView } from '../common';
import {
  RecentSearchTypes,
  Scheme,
  getSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SchemesInfoCard } from '../quick-links-stack';
import { ZONOAPPROUTES } from '../constants';
import { useGetSchemesList } from '../hooks';

interface SchemesScreenSearchViewProps {
  navigation: any;
  closeSearch: () => void;
  isShowInitialData?: boolean;
}
export const SchemesScreenSearchView: React.FC<
  SchemesScreenSearchViewProps
> = ({ navigation, closeSearch, isShowInitialData = false }) => {
  const searchKey = useAppSelector(getSearchKey);
  const { schemesList, isLoading, handleEndReached, totalSchemes } =
    useGetSchemesList({
      searchKey,
    });

  return (
    <SearchView<Scheme>
      isLoading={isLoading}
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
      isShowInitialData={isShowInitialData}
    />
  );
};
