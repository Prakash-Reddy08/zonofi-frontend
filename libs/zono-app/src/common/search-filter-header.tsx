import { ScrollView, View } from 'react-native';
import { globalStyles } from '../styles';
import { SVGS } from '../assets';
import { AppliedFiltersView } from '../smart-filter';
import { MobileSiftScreen, TrackEventType } from '@zonofi/seller-rtk-store';
import { FilterSelectionItemOptions } from '../types';
import { TouchableEvent } from './touchable-event';
import { ChipFilter } from './chips-filter-view';

interface SearchFilterHeaderProps {
  onSearchPress: (() => void) | false;
  onFilterPress: (() => void) | false;
  screen: MobileSiftScreen;
  openFilters: (filter: FilterSelectionItemOptions) => void;
  chipfilterKey: FilterSelectionItemOptions;
}

export const SearchFilterHeader: React.FC<SearchFilterHeaderProps> = ({
  onSearchPress,
  onFilterPress,
  screen,
  openFilters,
  chipfilterKey,
}) => {
  return (
    <View
      style={[
        globalStyles.pH16,
        globalStyles.pV12,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.gap9,
      ]}
    >
      {onSearchPress && (
        <TouchableEvent
          onPress={onSearchPress}
          eventType={TrackEventType.SEARCH}
        >
          <SVGS.SearchCircle />
        </TouchableEvent>
      )}

      <ScrollView
        horizontal
        contentContainerStyle={[globalStyles.flexRowAlFlexStart]}
      >
        <ChipFilter
          screen={screen}
          filterKey={chipfilterKey}
          containerStyle={[
            { backgroundColor: 'transparent' },
            globalStyles.pH0,
            globalStyles.pV0,
            globalStyles.pT0,
          ]}
        />

        <AppliedFiltersView
          screen={screen}
          openFilters={openFilters}
          hideFilters={[chipfilterKey]}
        />
      </ScrollView>

      {onFilterPress && (
        <TouchableEvent onPress={onFilterPress}>
          <SVGS.FilterCircle />
        </TouchableEvent>
      )}
    </View>
  );
};
