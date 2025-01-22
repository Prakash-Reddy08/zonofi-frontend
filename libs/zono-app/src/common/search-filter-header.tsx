import { ScrollView, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { AppliedFiltersView, hasAppliedFilters } from '../smart-filter';
import {
  getMobileAppliedFilterByScreen,
  MobileSiftScreen,
  TrackEventType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { FilterSelectionItemOptions } from '../types';
import { TouchableEvent } from './touchable-event';
import { ChipFilter } from './chips-filter-view';
import Icon from 'react-native-easy-icon';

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
  const appliedFilters = useAppSelector(getMobileAppliedFilterByScreen(screen));
  const hasAppliedFilter = hasAppliedFilters(screen, appliedFilters, [
    chipfilterKey,
  ]);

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
          {hasAppliedFilter && (
            <Icon
              name="dot-single"
              type="entypo"
              color={colors['lightTheme'].red70Opacity}
              size={40}
              style={[
                globalStyles.posAbsolute,
                { bottom: 12, right: -8, zIndex: 999 },
              ]}
            />
          )}
          <SVGS.FilterCircle />
        </TouchableEvent>
      )}
    </View>
  );
};
