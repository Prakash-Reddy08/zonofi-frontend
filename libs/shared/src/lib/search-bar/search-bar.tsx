import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { fontConfig } from '../fonts/fonts';
import { colors } from '../colors/colors';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Strings } from '../helpers';
interface SearchBarProps {
  placeholder: string;
  setSearchTerm: (term: string) => void;
  defaultValue?: string;
  width?: number;
  searchText?: () => void;
  collapsable?: boolean;
  onCancel?: () => void;
}
export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  setSearchTerm,
  defaultValue,
  width,
  searchText,
  onCancel,
  collapsable = true,
}) => {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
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
      {collapsable && (
        <TouchableOpacity onPress={onCancel}>
          <Text style={styles.cancelText}>
            {Strings.CANCEL.toLocaleUpperCase()}
          </Text>
        </TouchableOpacity>
      )}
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
    marginVertical: hp(1),
  },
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
