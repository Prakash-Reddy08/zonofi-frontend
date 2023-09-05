import React from 'react';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Text, View } from 'react-native';

interface SearchListItemProps {
  searchedKey: string;
  searchListElement: (item: any) => JSX.Element;
  searchedResponseItems: any[];
}

const SearchListItem = ({
  searchedKey,
  searchListElement,
  searchedResponseItems,
}: SearchListItemProps) => {
  if (
    searchedKey !== '' &&
    searchListElement &&
    searchedResponseItems &&
    searchedResponseItems?.length !== 0
  ) {
    // Render the search item element
    return searchListElement;
  }
  // Render recent searches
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

export default SearchListItem;
