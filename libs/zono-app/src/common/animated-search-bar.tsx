import React from 'react';
import { ColorValue, ViewStyle } from 'react-native';
import Animated, { SlideInRight, SlideOutLeft } from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import { SearchBar } from './search-bar';
import _ from 'lodash';
import {
  RecentSearchTypes,
  dispatch,
  getImageSearchKey,
  getSearchKey,
  updateRecentSearches,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useSearchDebounce } from '../helpers';

interface AnimatedSearchBarProps {
  onPress?: () => void;
  placeholder: string;
  onChangeText?: (text: string) => void;
  recentSearchType?: RecentSearchTypes;
  shadow?: boolean;
  hideCancel?: boolean;
  showSearchIcon?: boolean;
  searchBarBackGroundColor?: string;
  showTag?: boolean;
  tagText?: string;
  onCrossIconPress?: () => void;
  placeholderTextColor?: string;
  placeHolderStyle?: Object[];
  iconColor?: ColorValue;
  ICON_SIZE?: number;
  autoFocus?: boolean;
  addHorizontalPadding?: boolean;
  searchParentViewStyle?: ViewStyle;
  hideVerticalSpace?: boolean;
  showImageSearch?: boolean;
  showBackIcon?: boolean;
  maxWidth?: number;
  needBottomSpace?: boolean;
  showFilter?: boolean;
  onShowFilterPress?: () => void;
  searchBarHeight?: number;
  searchContainerStyle?: ViewStyle;
}

export const AnimatedSearchBar: React.FC<AnimatedSearchBarProps> = ({
  onPress,
  placeholder,
  onChangeText,
  recentSearchType,
  shadow = true,
  hideCancel = false,
  showSearchIcon = false,
  searchBarBackGroundColor,
  showTag = false,
  tagText,
  onCrossIconPress,
  placeholderTextColor,
  placeHolderStyle,
  iconColor,
  ICON_SIZE,
  autoFocus = false,
  addHorizontalPadding = true,
  searchParentViewStyle,
  hideVerticalSpace = false,
  showImageSearch = false,
  showBackIcon = false,
  maxWidth,
  needBottomSpace = false,
  showFilter = false,
  onShowFilterPress,
  searchBarHeight,
  searchContainerStyle = {},
}) => {
  const { search, updateSearchQuery } = useSearchDebounce(1000);

  React.useEffect(() => {
    if (search) {
      dispatch(
        updateRecentSearches({
          typed: recentSearchType as RecentSearchTypes,
          searchTerm: search,
        }),
      );
    }
  }, [search]);
  const searchedKey = useAppSelector(getSearchKey);
  const imageSearchKey = useAppSelector(getImageSearchKey);

  return (
    <Animated.View
      style={[
        globalStyles.flexRowAlCenter,
        !hideVerticalSpace && globalStyles.mV12,
        needBottomSpace && globalStyles.mB12,
      ]}
      entering={SlideInRight.duration(300)}
      exiting={SlideOutLeft.duration(300)}
    >
      <SearchBar
        hideCancel={hideCancel}
        showFilter={showFilter}
        showSearchIcon={showSearchIcon}
        crossIcon={true}
        onCancel={onPress}
        placeholder={placeholder}
        value={searchedKey ? searchedKey : ''}
        imageSearchValue={imageSearchKey?.path}
        onCrossIconPress={() => {
          dispatch(updateSearchKey(''));
          onCrossIconPress?.();
        }}
        ICON_SIZE={ICON_SIZE}
        iconColor={iconColor}
        showTag={showTag}
        tagText={tagText}
        maxWidth={maxWidth}
        containerStyle={[
          {
            backgroundColor:
              searchBarBackGroundColor || colors['lightTheme'].background,
            height: searchBarHeight || 47,
          },
          searchContainerStyle,
        ]}
        searchParentViewStyle={searchParentViewStyle}
        placeHolderStyle={
          placeHolderStyle || [
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].textSecondaryGRey },
          ]
        }
        onChangeText={(text) => {
          if (!_.isUndefined(onChangeText)) {
            onChangeText(text);
          }

          if (recentSearchType && text.length >= 3) {
            updateSearchQuery(text);
          }
        }}
        placeholderTextColor={placeholderTextColor}
        autoFocus={autoFocus}
        addHorizontalPadding={addHorizontalPadding}
        showImageSearch={showImageSearch}
        showBackIcon={showBackIcon}
        onShowFilterPress={onShowFilterPress}
      />
    </Animated.View>
  );
};
