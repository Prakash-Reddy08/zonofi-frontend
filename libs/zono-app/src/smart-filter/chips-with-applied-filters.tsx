import React from 'react';
import { ScrollView } from 'react-native';
import { globalStyles } from '../styles';
import { ChipFilter } from './chips-filter-view';
import { AppliedFiltersView } from './applied-filters';
import { MobileSiftScreen } from '@zonofi/seller-rtk-store';
import { FilterSelectionItemOptions } from '../types';

interface ChipWithAppliedFiltersProps {
  screen: MobileSiftScreen;
  openFilters: (filter: FilterSelectionItemOptions) => void;
  filterKey: FilterSelectionItemOptions;
}

export const ChipWithAppliedFilters: React.FC<ChipWithAppliedFiltersProps> = ({
  screen,
  openFilters,
  filterKey,
}) => {
  return (
    <ScrollView
      horizontal
      contentContainerStyle={[globalStyles.flexRowAlFlexStart]}
      showsHorizontalScrollIndicator={false}
    >
      <ChipFilter
        screen={screen}
        filterKey={filterKey}
        containerStyle={[
          { backgroundColor: 'transparent' },
          globalStyles.pH0,
          globalStyles.pV0,
          globalStyles.pT0,
        ]}
        hideUnselectedFilters={true}
        openFilters={openFilters}
      />
      <AppliedFiltersView
        screen={screen}
        openFilters={openFilters}
        hideFilters={[filterKey]}
      />
    </ScrollView>
  );
};
