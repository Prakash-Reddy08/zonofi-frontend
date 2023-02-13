import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { colors } from './colors';
import Icon from 'react-native-easy-icon';
interface SearchBarProps {
  placeholder: string;
  setSearchTerm: (term: string) => void;
  defaultValue?: string;
}

export const SmartFilterSearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  setSearchTerm,
  defaultValue,
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        defaultValue={defaultValue}
        placeholder={placeholder}
        placeholderTextColor={colors.manatee}
        autoFocus
        returnKeyType="search"
        style={styles.regularText}
        onChange={(e) => {
          //@ts-ignore
          setSearchTerm(e.target.value);
        }}
      />
      <Icon type="material" name="search" color={colors.manatee} size={20} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#373941',
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
  },
  regularText: {
    fontSize: 12,
    fontFamily: 'Fira Sans',
    color: colors.white,
  },
});
