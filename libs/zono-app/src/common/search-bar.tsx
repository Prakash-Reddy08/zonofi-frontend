import { TextInput, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { dispatch, updateSearchKey } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import React from 'react';
import { SVGS } from '../assets';

interface SearchBarProps {
  placeholder: string;
  placeHolderStyle?: Object[];
  containerStyle?: Object[];
  crossIcon?: boolean;
  onCrossIconPress?: () => void;
  onChangeText?: (text: string) => void;
  value?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  placeHolderStyle = [globalStyles.poppinMedium14],
  containerStyle = [],
  crossIcon = false,
  onCrossIconPress,
  onChangeText,
  value,
}) => {
  const textInputRef = React.useRef<TextInput>(null);
  React.useEffect(() => {
    textInputRef?.current?.focus();
  }, []);

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.borderRd8,
        globalStyles.mL12,
        { backgroundColor: colors['lightTheme'].secondary },
        ...containerStyle,
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        <View style={[globalStyles.mL12, globalStyles.mR8]}>
          <SVGS.SearchIcon />
        </View>
        <TextInput
          numberOfLines={1}
          ref={textInputRef}
          defaultValue={value}
          placeholder={placeholder}
          style={[placeHolderStyle, globalStyles.flex1, globalStyles.mT2]}
          onChangeText={(text) => {
            dispatch(updateSearchKey(text));
            if (!_.isUndefined(onChangeText)) {
              onChangeText(text);
            }
          }}
        />
      </View>
      {crossIcon && (
        <TouchableOpacity onPress={onCrossIconPress}>
          <Icon
            type="antdesign"
            name="closecircle"
            size={18}
            style={[globalStyles.mH4]}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};
