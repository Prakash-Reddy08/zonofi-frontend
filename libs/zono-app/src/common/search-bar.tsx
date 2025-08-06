import {
  ColorValue,
  Image,
  TextInput as RNTextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  updateImageSearchKey,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import _, { debounce } from 'lodash';
import React, { useCallback, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Strings } from '../constants';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import { Tag } from './tag';
import { Text } from './text';
import { SVGS } from '../assets';
import { TextInput } from './text-input';
import { isIos } from '@zonofi/common';

const IMAGE_SIZE = 22;
interface SearchBarProps {
  placeholder: string;
  placeHolderStyle?: Object[];
  containerStyle?: Object[];
  searchParentViewStyle?: ViewStyle;
  crossIcon?: boolean;
  onCrossIconPress?: () => void;
  onChangeText?: (text: string) => void;
  value?: string;
  imageSearchValue?: string;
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
  showBackIcon?: boolean;
  showImageSearch?: boolean;
  maxWidth?: number;
  showFilter?: boolean;
  onShowFilterPress?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  placeHolderStyle = [],
  containerStyle = [],
  searchParentViewStyle,
  crossIcon = false,
  onCrossIconPress,
  onChangeText,
  value,
  imageSearchValue,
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
  showBackIcon = false,
  showImageSearch = false,
  maxWidth,
  showFilter = false,
  onShowFilterPress = () => {},
}) => {
  const textInputRef = React.useRef<RNTextInput>(null);

  // useEffect(() => {
  //   if (autoFocus) {
  //     const timeout = setTimeout(() => {
  //       textInputRef?.current?.focus();
  //     }, 300);

  //     return () => clearTimeout(timeout);
  //   }
  // }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        textInputRef?.current?.clear();
        dispatch(updateSearchKey(''));
        dispatch(updateImageSearchKey({ path: '', type: '' }));
      };
    }, []),
  );

  const onChangeTextHandler = debounce((text) => {
    dispatch(updateSearchKey(text));
    if (!_.isUndefined(onChangeText)) {
      onChangeText(text);
    }
  }, 500);

  const onClearImageSearch = React.useCallback(
    () => dispatch(updateImageSearchKey({ path: '', type: '' })),
    [],
  );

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
      {showBackIcon && (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onCancel}
          hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
        >
          <SVGS.BackIcon />
        </TouchableOpacity>
      )}
      <View
        style={[
          globalStyles.flex1,
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.borderRd8,
          {
            backgroundColor: colors['lightTheme'].secondary,
            maxWidth:
              maxWidth || (hideCancel ? SCREEN_WIDTH : SCREEN_WIDTH * 0.75),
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
              containerStyle={[
                globalStyles.pV8,
                globalStyles.pH6,
                isIos() && globalStyles.mR6,
              ]}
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
          {showImageSearch && !!imageSearchValue && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onClearImageSearch}
              hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
              style={[
                globalStyles.flexRowAlCenter,
                globalStyles.p4,
                globalStyles.borderRd4,
                globalStyles.gap4,
                globalStyles.alignItemsCenter,
                { backgroundColor: colors['lightTheme'].cyanLight },
              ]}
            >
              <Image
                source={{ uri: imageSearchValue }}
                style={{
                  width: IMAGE_SIZE,
                  height: IMAGE_SIZE,
                  borderRadius: 4,
                  resizeMode: 'contain',
                }}
              />
              <SVGS.CrossCircle />
            </TouchableOpacity>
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
              globalStyles.height47,
              globalStyles.pV0,
              globalStyles.ttHovesMedium15,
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

      {showFilter && (
        <View>
          <TouchableOpacity
            activeOpacity={0.7}
            hitSlop={globalStyles.hitSlopStyle}
            onPress={onShowFilterPress}
          >
            <SVGS.FilterIconBold />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};
