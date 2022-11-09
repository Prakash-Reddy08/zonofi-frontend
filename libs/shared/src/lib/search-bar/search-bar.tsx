import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import {  fontConfig } from '../fonts/fonts';
import  {colors} from '../colors/colors';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

interface SearchBarProps {
  placeholder: string;
  setSearchTerm: (term: string) => void;
  defaultValue?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  setSearchTerm,
  defaultValue,
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        defaultValue={defaultValue}
        placeholder={placeholder}
        placeholderTextColor={colors.manatee.color}
        autoFocus
        returnKeyType="search"
        style={styles.regularText}
        onChange={(e) => {
          //@ts-ignore
          setSearchTerm(e.target.value);
        }}
      />
      <Icon
        type="material"
        name="search"
        color={colors.manatee.color}
        size={20}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#373941',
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
