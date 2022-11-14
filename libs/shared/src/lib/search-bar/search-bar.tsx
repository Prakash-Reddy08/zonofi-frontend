import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { fontConfig } from '../fonts/fonts';
import { colors } from '../colors/colors';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

interface SearchBarProps {
  placeholder: string;
  setSearchTerm: (term: string) => void;
  defaultValue?: string;
  width?: number;
  searchText?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  setSearchTerm,
  defaultValue,
  width,
  searchText,
}) => {
  return (
    <View style={[styles.container, { width: width }]}>
      <TextInput
        defaultValue={defaultValue}
        placeholder={placeholder}
        placeholderTextColor={colors.manatee.color}
        autoFocus
        returnKeyType="search"
        style={styles.regularText}
        onChangeText={(text) => {
          setSearchTerm(text);
        }}
      />
      <TouchableOpacity onPress={searchText}>
        <Icon
          type="material"
          name="search"
          color={colors.manatee.color}
          size={20}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderColor: '#373941',
    borderWidth: 1,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: wp(3),
    paddingHorizontal: wp(3),
  },
  regularText: {
    fontSize: 12,
    color: colors.white.color,
    ...fontConfig.default.regular,
  },
});
