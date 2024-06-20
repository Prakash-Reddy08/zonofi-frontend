import Animated, {
  SlideInLeft,
  SlideInRight,
  SlideOutLeft,
  SlideOutRight,
} from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import { Platform } from 'react-native';
import { SearchBar } from './search-bar';
import _ from 'lodash';
import {
  RecentSearchTypes,
  dispatch,
  getSearchKey,
  updateRecentSearches,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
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
}
const ICON_SIZE = 25;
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
}) => {
  const { search, updateSearchQuery } = useSearchDebounce(1000);

  React.useEffect(() => {
    if (search) {
      dispatch(
        updateRecentSearches({
          typed: recentSearchType,
          searchTerm: search,
        })
      );
    }
  }, [search]);
  const searchedKey = useAppSelector(getSearchKey);

  return (
    <Animated.View
      style={[
        globalStyles.flexRowAlCenter,
        !hideCancel && globalStyles.mR12,
        globalStyles.mV12,
      ]}
      entering={SlideInRight.duration(300)}
      exiting={SlideOutLeft.duration(300)}
    >
      <SearchBar
        hideCancel={hideCancel}
        showSearchIcon={showSearchIcon}
        crossIcon={true}
        onCancel={onPress}
        placeholder={placeholder}
        value={searchedKey ? searchedKey : ''}
        onCrossIconPress={() => {
          dispatch(updateSearchKey(''));
          onCrossIconPress?.();
        }}
        showTag={showTag}
        tagText={tagText}
        containerStyle={
          Platform.OS === 'ios'
            ? [globalStyles.p12]
            : [
                {
                  backgroundColor:
                    searchBarBackGroundColor || colors['lightTheme'].background,
                },
              ]
        }
        placeHolderStyle={[
          globalStyles.ttHovesMedium14,
          { color: colors['lightTheme'].textSecondaryGRey },
        ]}
        onChangeText={(text) => {
          if (!_.isUndefined(onChangeText)) {
            onChangeText(text);
          }

          if (recentSearchType && text.length >= 3) {
            updateSearchQuery(text);
          }
        }}
      />
    </Animated.View>
  );
};
