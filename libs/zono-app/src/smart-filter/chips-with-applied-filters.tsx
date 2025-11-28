import React, { useRef } from 'react';
import { ScrollView, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ChipFilter } from './chip-filter';
import { AppliedFilters } from './applied-filters';
import { MobileSiftScreen } from '@zonofi/seller-rtk-store';
import { FilterSelectionItemOptions } from '../types';

interface ChipWithAppliedFiltersProps {
  screen: MobileSiftScreen;
  openFilters: (filter: FilterSelectionItemOptions) => void;
  filterKey: FilterSelectionItemOptions;
  appliedContainerStyle?: ViewStyle;
  chipFilterItemStyle?: ViewStyle;
}

export const ChipWithAppliedFilters: React.FC<ChipWithAppliedFiltersProps> = ({
  screen,
  openFilters,
  filterKey,
  appliedContainerStyle,
  chipFilterItemStyle,
}) => {
  const scrollRef = useRef<ScrollView>(null);

  const resetScroll = () => {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ x: 0, animated: false });
    });
  };

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      contentContainerStyle={[globalStyles.flexRowAlCenter]}
      showsHorizontalScrollIndicator={false}
      onContentSizeChange={resetScroll}
    >
      <ChipFilter
        screen={screen}
        filterKey={filterKey}
        containerStyle={[
          { backgroundColor: colors['lightTheme'].transparent },
          globalStyles.pH0,
          globalStyles.pV0,
          globalStyles.pT0,
        ]}
        hideUnselectedFilters={true}
        openFilters={openFilters}
        chipFilterItemStyle={chipFilterItemStyle}
      />
      <AppliedFilters
        screen={screen}
        openFilters={openFilters}
        hideFilters={[filterKey]}
        containerStyle={appliedContainerStyle}
      />
    </ScrollView>
  );
};
