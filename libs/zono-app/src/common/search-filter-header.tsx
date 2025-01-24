import { ScrollView, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { AppliedFiltersView, hasAppliedFilters } from '../smart-filter';
import {
  dispatch,
  getMobileAppliedFilterByScreen,
  getMobileSearchByScreen,
  MobileSiftScreen,
  TrackEventType,
  updateMobileSearchByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { FilterSelectionItemOptions } from '../types';
import { TouchableEvent } from './touchable-event';
import { ChipFilter } from './chips-filter-view';
import Icon from 'react-native-easy-icon';
import SearchComponent from './search/search-component';
import { useCallback } from 'react';

interface SearchFilterHeaderProps {
  isShowSearch?: boolean;
  onFilterPress?: (() => void) | false;
  screen: MobileSiftScreen;
  openFilters: (filter: FilterSelectionItemOptions) => void;
  chipfilterKey: FilterSelectionItemOptions;
}

export const SearchFilterHeader: React.FC<SearchFilterHeaderProps> = ({
  onFilterPress,
  screen,
  openFilters,
  chipfilterKey,
  isShowSearch = true,
}) => {
  const appliedFilters = useAppSelector(getMobileAppliedFilterByScreen(screen));
  const mobileSearch = useAppSelector(getMobileSearchByScreen(screen));
  const isSearchActive = mobileSearch?.active;
  const hasAppliedFilter = hasAppliedFilters(screen, appliedFilters, [
    chipfilterKey,
  ]);

  const onSearchClick = useCallback(() => {
    dispatch(
      updateMobileSearchByScreen({
        screen,
        active: true,
      })
    );
  }, [screen]);

  return isSearchActive ? (
    <SearchComponent screen={screen} />
  ) : (
    <View
      style={[
        globalStyles.pH16,
        globalStyles.pV12,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.gap9,
      ]}
    >
      {isShowSearch && (
        <TouchableEvent
          onPress={onSearchClick}
          eventType={TrackEventType.SEARCH}
        >
          <SVGS.SearchCircle />
        </TouchableEvent>
      )}

      <ScrollView
        horizontal
        contentContainerStyle={[globalStyles.flexRowAlFlexStart]}
        showsHorizontalScrollIndicator={false}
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
