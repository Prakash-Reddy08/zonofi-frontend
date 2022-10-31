import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { FloatingLabelInput } from '@zonofi/zono-money-design-system';

interface SearchBarProps {
  placeholder: string;
  getSearchTerm: (term: string) => void;
  defaultValue?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  getSearchTerm,
  defaultValue,
}) => {
  return (
    <View>
      <FloatingLabelInput
        initialValue=""
        validationRules={[]}
        label={placeholder}
        prefixIcon="magnify"
        prefixIconColor={colors.white.color}
        onChangeText={(text) => {
          getSearchTerm(text);
        }}
        prefixIconStyle={{ marginTop: 10 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  regularText: {
    fontSize: 12,
    color: colors.white.color,
    ...fontConfig.default.regular,
  },
});
