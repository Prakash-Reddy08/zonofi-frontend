import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { Strings } from '../constants';
import { FlatList } from 'react-native';
import { Divider } from 'react-native-paper';
import {
  RecentSearchTypes,
  dispatch,
  getRecentSearches,
  getSearchKey,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SearchEmptyView } from './search-empty-view';
import SearchListItem from './search-list-item';
import React, { PropsWithChildren } from 'react';
import { FlashList } from '@shopify/flash-list';
import Icon from 'react-native-easy-icon';

interface SearchViewProps<T> {
  recentSearchType: RecentSearchTypes;
  searchedResponseItems: T[];
  searchListElement?: (item: T, index: number) => JSX.Element;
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

  const renderItem = React.useCallback(
    ({ item, index }) => searchListElement(item, index),
    []
  );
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
        {searchedKey === '' ? (
          <FlashList
            data={recentSearches[recentSearchType]}
            estimatedItemSize={60}
            showsVerticalScrollIndicator={false}
            renderItem={({ index, item }) => <RecentSearchItem item={item} />}
          />
        ) : isLoading ? (
          <ActivityIndicator
            color={colors?.lightTheme?.grey75Opacity}
            size={'large'}
            style={{ ...globalStyles?.height32 }}
          />
        ) : (
          <FlashList
            data={searchedResponseItems}
            estimatedItemSize={200}
            showsVerticalScrollIndicator={false}
            renderItem={renderItem}
            ItemSeparatorComponent={() => (
              <Divider style={[globalStyles.divider]} />
            )}
            ListEmptyComponent={<SearchEmptyView />}
          />
        )}
      </View>
    </Animated.View>
  );
};

interface RecentSearchProps {
  item: string;
}

const RecentSearchItem: React.FC<RecentSearchProps> = ({ item }) => {
  return (
    <TouchableOpacity
      onPress={() => {
        dispatch(updateSearchKey(item));
      }}
      style={[globalStyles.flexRowAlCenter, globalStyles.mT16]}
    >
      <Icon
        name="back-in-time"
        type="entypo"
        color={colors['lightTheme'].grey}
        size={16}
      />
      <Text
        style={[
          globalStyles.poppinMedium16,
          globalStyles.mL8,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );
};
