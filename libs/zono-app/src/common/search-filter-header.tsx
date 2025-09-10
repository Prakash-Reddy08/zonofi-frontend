import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { ChipWithAppliedFilters, hasAppliedFilters } from '../smart-filter';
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
import Icon from 'react-native-easy-icon';
import SearchComponent from './search/search-component';
import { useCallback } from 'react';

interface SearchFilterHeaderProps {
  isShowSearch?: boolean;
  onFilterPress?: (() => void) | false;
  screen: MobileSiftScreen;
  openFilters: (filter: FilterSelectionItemOptions) => void;
  chipfilterKey: FilterSelectionItemOptions;
  handleSearch?: () => void;
}

export const SearchFilterHeader: React.FC<SearchFilterHeaderProps> = ({
  onFilterPress,
  screen,
  openFilters,
  chipfilterKey,
  isShowSearch = true,
  handleSearch,
}) => {
  const appliedFilters = useAppSelector(getMobileAppliedFilterByScreen(screen));
  const mobileSearch = useAppSelector(getMobileSearchByScreen(screen));
  const isSearchActive = mobileSearch?.active;
  const hasAppliedFilter = hasAppliedFilters(screen, appliedFilters, [
    chipfilterKey,
  ]);

  const onSearchClick = useCallback(() => {
    if (handleSearch) handleSearch();
    else
      dispatch(
        updateMobileSearchByScreen({
          screen,
          active: true,
        }),
      );
  }, [handleSearch, screen]);

  return isSearchActive ? (
    <SearchComponent screen={screen} />
  ) : (
    <>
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
        <ChipWithAppliedFilters
          screen={screen}
          openFilters={openFilters}
          filterKey={chipfilterKey}
        />
        {onFilterPress && (
          <TouchableEvent
            onPress={onFilterPress}
            style={{ position: 'relative' }}
          >
            <SVGS.FilterCircle />
          </TouchableEvent>
        )}
      </View>
      {hasAppliedFilter && onFilterPress && (
        <TouchableEvent
          onPress={() => onFilterPress?.()}
          style={[
            globalStyles.posAbsolute,
            globalStyles.posRight0,
            globalStyles.posTop0,
            { zIndex: 999 },
          ]}
        >
          <Icon
            name="dot-single"
            type="entypo"
            color={colors['lightTheme'].red70Opacity}
            size={43}
          />
        </TouchableEvent>
      )}
    </>
  );
};
