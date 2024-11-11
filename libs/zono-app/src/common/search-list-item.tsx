import React from 'react';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';
import { dispatch, updateSearchKey } from '@zonofi/seller-rtk-store';
import { Text } from './text';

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
    return ({ item }) => searchListElement(item);
  }
  // Render recent searches
  return ({ item }) => (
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
          globalStyles.ttHovesMedium16,
          globalStyles.mL8,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );
};

export default SearchListItem;
