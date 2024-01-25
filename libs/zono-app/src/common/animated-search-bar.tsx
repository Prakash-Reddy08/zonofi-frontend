import Animated, { SlideInLeft, SlideOutRight } from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import { Platform, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SearchBar } from './search-bar';
import _ from 'lodash';
import {
  RecentSearchTypes,
  dispatch,
  getSearchKey,
  updateRecentSearches,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { useSearchDebounce } from '../helpers';

interface AnimatedSearchBarProps {
  onPress: () => void;
  placeholder: string;
  onChangeText?: (text: string) => void;
  recentSearchType?: RecentSearchTypes;
  shadow?: boolean;
}
const ICON_SIZE = 25;
export const AnimatedSearchBar: React.FC<AnimatedSearchBarProps> = ({
  onPress,
  placeholder,
  onChangeText,
  recentSearchType,
  shadow = true,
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
        globalStyles.mR12,
        globalStyles.mV12,
        shadow && globalStyles.shadowGrey90Effect,
      ]}
      entering={SlideInLeft.duration(300)}
      exiting={SlideOutRight.duration(300)}
    >
      <TouchableOpacity onPress={onPress} style={[globalStyles.mH4]}>
        <Icon
          name="left"
          type="antdesign"
          size={ICON_SIZE}
          color={colors['lightTheme'].textFive}
        />
      </TouchableOpacity>
      <SearchBar
        placeholder={placeholder}
        value={searchedKey ? searchedKey : ''}
        containerStyle={Platform.OS === 'ios' ? [globalStyles.p12] : []}
        placeHolderStyle={[globalStyles.poppinMedium10]}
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
