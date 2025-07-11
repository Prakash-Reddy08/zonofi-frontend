import React, { useContext } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { textInputValidate } from '@zonofi/common';
import { ThemeContext } from '../contexts/ThemeContext';
import { colors } from '../colors/colors';

interface SearchBarProps {
  placeholder: string;
  setSearchTerm: (term: string) => void;
  defaultValue?: string;
  containerStyles?: StyleProp<ViewStyle>;
}

export const SmartFilterSearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  setSearchTerm,
  defaultValue,
  containerStyles,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.filter.input,
          borderColor: theme.enableEdit ? '#3e414a' : '#cdd7fa',
        },
        containerStyles,
      ]}
    >
      <TextInput
        defaultValue={defaultValue}
        placeholder={placeholder}
        placeholderTextColor={colors.manatee.color}
        autoFocus
        returnKeyType="search"
        style={[
          styles.regularText,
          {
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
          },
        ]}
        onChangeText={(text) => {
          if (textInputValidate(text).success) {
            setSearchTerm(text);
          }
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
    justifyContent: 'space-between',
    // backgroundColor: '#373941',
    borderRadius: 4,
    padding: 10,
    borderWidth: 1,
    borderStyle: 'solid',
    marginBottom: 10,
  },
  regularText: {
    fontSize: 12,
    width: '100%',
  },
});
