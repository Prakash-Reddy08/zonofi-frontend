import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import { ActivityIndicator, Text, View } from 'react-native';
import { Strings } from '../constants';
import { FlatList } from 'react-native';
import Icon from 'react-native-easy-icon';
import { getSearchKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { SearchEmptyView } from './search-empty-view';

interface SearchViewProps {
  recentSearches: string[];
  searchedResponseItems: any[];
  searchListElement?: (item: any) => JSX.Element;
  isLoading?: boolean;
}
export const SearchView: React.FC<SearchViewProps> = ({
  recentSearches,
  searchedResponseItems,
  searchListElement,
  isLoading,
}) => {
  const searchedKey = useAppSelector(getSearchKey);

  const getFlatListData = () => {
    return searchedKey !== '' &&
      searchedResponseItems &&
      searchedResponseItems?.length !== 0
      ? searchedResponseItems
      : recentSearches;
  };

  const renderFlatListItem = () => {
    if (
      searchedKey !== '' &&
      searchListElement &&
      searchedResponseItems &&
      searchedResponseItems?.length !== 0
    ) {
      return searchListElement;
    }
    return ({ item }) => (
      <View style={[globalStyles.flexRowAlCenter, globalStyles.mT16]}>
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
      </View>
    );
  };
  return (
    <Animated.View
      entering={SlideInDown.duration(300)}
      exiting={SlideOutDown.duration(300)}
      style={[globalStyles.flex1]}
    >
      <View
        style={[
          globalStyles.flex1,
          globalStyles.m8,
          globalStyles.borderRd8,
          globalStyles.p12,
          { backgroundColor: colors['lightTheme'].secondary },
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
            data={getFlatListData()}
            showsVerticalScrollIndicator={false}
            renderItem={renderFlatListItem()}
          />
        )}
      </View>
    </Animated.View>
  );
};
