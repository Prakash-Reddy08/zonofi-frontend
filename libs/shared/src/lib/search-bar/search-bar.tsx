import { Strings } from '@zonofi/shared';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { FloatingLabelInput } from '../floating-label-input/floating-label-input';
import { fontConfig } from '../fonts/fonts';

interface SearchBarProps {
  placeholder: string;
  setSearchTerm: (term: string) => void;
  defaultValue?: string;
  width?: number;
  searchText?: () => void;
  collapsable?: boolean;
  onCancel?: () => void;
  cancelVisible?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  setSearchTerm,
  defaultValue,
  width,
  searchText,
  onCancel,
  collapsable = true,
  cancelVisible,
}) => {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <View style={{ width: width }}>
        <FloatingLabelInput
          initialValue=""
          validationRules={[]}
          label={placeholder}
          prefixIcon="magnify"
          prefixIconColor={colors.white.color}
          onChangeText={(text) => {
            setSearchTerm(text);
          }}
          prefixIconStyle={{ marginTop: 10 }}
        />
      </View>
      {cancelVisible && (
        <>
          {collapsable && (
            <TouchableOpacity onPress={onCancel}>
              <Text style={styles.cancelText}>
                {Strings.CANCEL.toLocaleUpperCase()}
              </Text>
            </TouchableOpacity>
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  regularText: {
    fontSize: 12,
    color: colors.white.color,
    ...fontConfig.default.regular,
  },
  cancelText: {
    color: colors.white.color,
    fontSize: 12,
    letterSpacing: 1,
    ...fontConfig.default.regular,
  },
});
