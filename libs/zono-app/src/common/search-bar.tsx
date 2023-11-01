import { TextInput, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { dispatch, updateSearchKey } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import React, { useCallback } from 'react';
import { SVGS } from '../assets';
import { useFocusEffect } from '@react-navigation/native';

interface SearchBarProps {
  placeholder: string;
  placeHolderStyle?: Object[];
  containerStyle?: Object[];
  crossIcon?: boolean;
  onCrossIconPress?: () => void;
  onChangeText?: (text: string) => void;
  value?: string;
}

const ICON_SIZE = 16;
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

  useFocusEffect(
    useCallback(() => {
      return () => {
        textInputRef?.current?.clear();
        dispatch(updateSearchKey(''));
      };
    }, [])
  );

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.borderRd8,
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
          style={[
            placeHolderStyle,
            globalStyles.flex1,
            globalStyles.mT2,
            { color: colors['lightTheme'].textPrimary },
          ]}
          onChangeText={(text) => {
            dispatch(updateSearchKey(text));
            if (!_.isUndefined(onChangeText)) {
              onChangeText(text);
            }
          }}
        />
        {crossIcon && (
          <TouchableOpacity
            onPress={() => {
              onCrossIconPress();
              textInputRef?.current?.clear();
            }}
          >
            <Icon
              type="antdesign"
              name="closecircle"
              color={colors['lightTheme'].grey50Opacity}
              size={ICON_SIZE}
              style={[globalStyles.mL4, globalStyles.mR8]}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
