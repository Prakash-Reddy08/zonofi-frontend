import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import { ActivityIndicator, Text, View } from 'react-native';
import { Strings } from '../constants';
import { FlatList } from 'react-native';
import { Divider } from 'react-native-paper';
import {
  RecentSearchTypes,
  getRecentSearches,
  getSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SearchEmptyView } from './search-empty-view';
import SearchListItem from './search-list-item';
import React, { PropsWithChildren } from 'react';

interface SearchViewProps<T> {
  recentSearchType: RecentSearchTypes;
  searchedResponseItems: T[];
  searchListElement?: (item: T) => JSX.Element;
  isLoading?: boolean;
}
export const SearchView = <T,>({
  recentSearchType,
  searchedResponseItems,
  searchListElement,
  isLoading,
}: PropsWithChildren<SearchViewProps<T>>): JSX.Element => {
  const searchedKey = useAppSelector(getSearchKey);
  const recentSearches = useAppSelector(getRecentSearches);
  const flatListData = React.useMemo(() => {
    return searchedKey !== '' &&
      searchedResponseItems &&
      searchedResponseItems?.length !== 0
      ? searchedResponseItems
      : recentSearches[recentSearchType];
  }, [searchedKey, recentSearches, searchedResponseItems]);
  return (
    <Animated.View
      entering={SlideInDown.duration(300)}
      exiting={SlideOutDown.duration(300)}
      style={[globalStyles.flex1]}
    >
      <View
        style={[
          globalStyles.flex1,
          globalStyles.mT8,
          globalStyles.borderRd8,
          globalStyles.pH12,
        ]}
      >
        {searchedKey === '' && (
          <Text
            style={[
              globalStyles.poppinMedium10,
              { color: colors['lightTheme'].grey },
            ]}
          >
            {Strings.RECENT_SEARCH}
          </Text>
        )}
        {isLoading ? (
          <ActivityIndicator
            color={colors?.lightTheme?.grey75Opacity}
            size={'large'}
            style={{ ...globalStyles?.height32 }}
          />
        ) : searchedKey !== '' && searchedResponseItems?.length === 0 ? (
          <SearchEmptyView />
        ) : (
          <FlatList
            data={flatListData}
            showsVerticalScrollIndicator={false}
            renderItem={SearchListItem({
              searchedKey,
              searchListElement,
              searchedResponseItems,
            })}
            ItemSeparatorComponent={() =>
              searchedKey !== '' && <Divider style={[globalStyles.divider]} />
            }
          />
        )}
      </View>
    </Animated.View>
  );
};
