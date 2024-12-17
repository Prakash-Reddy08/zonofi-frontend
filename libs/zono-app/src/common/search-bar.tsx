import {
  ColorValue,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { dispatch, updateSearchKey } from '@zonofi/seller-rtk-store';
import _, { debounce } from 'lodash';
import React, { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Strings } from '../constants';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import { Tag } from './tag';
import { Text } from './text';

interface SearchBarProps {
  placeholder: string;
  placeHolderStyle?: Object[];
  containerStyle?: Object[];
  searchParentViewStyle?: ViewStyle;
  crossIcon?: boolean;
  onCrossIconPress?: () => void;
  onChangeText?: (text: string) => void;
  value?: string;
  onCancel?: () => void;
  hideCancel?: boolean;
  showSearchIcon?: boolean;
  showTag?: boolean;
  tagText?: string;
  placeholderTextColor?: string;
  iconColor?: ColorValue;
  ICON_SIZE?: number;
  autoFocus?: boolean;
  addHorizontalPadding?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  placeHolderStyle = [globalStyles.ttHovesMedium14],
  containerStyle = [],
  searchParentViewStyle,
  crossIcon = false,
  onCrossIconPress,
  onChangeText,
  value,
  onCancel,
  hideCancel = false,
  showSearchIcon = false,
  showTag = false,
  tagText = '',
  placeholderTextColor,
  iconColor,
  ICON_SIZE = 18,
  autoFocus = true,
  addHorizontalPadding = true,
}) => {
  const textInputRef = React.useRef<TextInput>(null);
  React.useEffect(() => {
    if (autoFocus) {
      textInputRef?.current?.focus();
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        textInputRef?.current?.clear();
        dispatch(updateSearchKey(''));
      };
    }, [])
  );

  const onChangeTextHandler = debounce((text) => {
    dispatch(updateSearchKey(text));
    if (!_.isUndefined(onChangeText)) {
      onChangeText(text);
    }
  }, 500);

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        addHorizontalPadding && globalStyles.pH12,
        globalStyles.gap16,
        searchParentViewStyle,
      ]}
    >
      <View
        style={[
          globalStyles.flex1,
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.borderRd8,
          {
            backgroundColor: colors['lightTheme'].secondary,
            maxWidth: hideCancel ? SCREEN_WIDTH : SCREEN_WIDTH * 0.75,
          },
          ...containerStyle,
        ]}
      >
        <View style={[globalStyles.flexRowAlCenter, globalStyles.pH10]}>
          {showTag && (
            <Tag
              text={tagText}
              textColor={colors['lightTheme'].white}
              backgroundColor={colors['lightTheme'].black}
              variant="small"
              containerStyle={[globalStyles.pV8]}
            />
          )}
          {showSearchIcon && (
            <Icon
              type="octicon"
              name="search"
              color={
                placeholderTextColor || colors['lightTheme'].textSecondaryGRey
              }
              size={ICON_SIZE}
              style={[
                globalStyles.mL2,
                globalStyles.mR4,
                { color: iconColor || colors['lightTheme'].textSecondaryGRey },
              ]}
            />
          )}
          <TextInput
            numberOfLines={1}
            ref={textInputRef}
            defaultValue={value}
            placeholder={placeholder}
            placeholderTextColor={
              placeholderTextColor || colors['lightTheme'].textSecondaryGRey
            }
            style={[
              placeHolderStyle,
              globalStyles.flex1,
              { color: colors['lightTheme'].black },
            ]}
            onChangeText={onChangeTextHandler}
          />
          {crossIcon && value && (
            <TouchableOpacity
              onPress={() => {
                onCrossIconPress?.();
                textInputRef?.current?.clear();
              }}
              style={[globalStyles.p6]}
            >
              <Icon
                type="antdesign"
                name="closecircle"
                color={colors['lightTheme'].black}
                size={ICON_SIZE}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
      {!hideCancel && (
        <View>
          <TouchableOpacity onPress={onCancel} style={[globalStyles.p6]}>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                {
                  color: colors['lightTheme'].black,
                },
              ]}
            >
              {Strings.CANCEL}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};
