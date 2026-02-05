import React, { useContext, useRef, useState } from 'react';
import {
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  ViewStyle,
  StyleProp,
  Animated,
  TextInput,
  TextStyle,
} from 'react-native';
import Popup from 'reactjs-popup';
import { StyleSheet } from 'react-native';
import { ThemeContext } from '../contexts/ThemeContext';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { textInputValidate, hash, titleTruncate } from '@zonofi/common';

interface dropdownOption {
  value: any;
  label: string;
}

interface selectDropDownProps {
  value?: string;
  data: dropdownOption[];
  title: string;
  showDropdown: { open: boolean; id: string };
  setShowDropdown: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      id: string;
    }>
  >;
  selectedValue?: string;
  changeSelected?: (value: string) => void;
  onOpen?: () => void;
  multiOption?: boolean;
  changeSelectedOptions?: (value: { value: any; label: string }[]) => void;
  containerStyles?: StyleProp<ViewStyle>;
  dropDownContainerStyles?: StyleProp<ViewStyle>;
  disabled?: boolean;
  optionList?: { value: any; label: string }[];
  labelStyles?: StyleProp<TextStyle>;
  textStyles?: StyleProp<TextStyle>;
  multiSelect?: boolean;
  isSearchDropdown?: boolean;
  searchText?: (text: string) => void;
  iconStyles?: StyleProp<ViewStyle>;
  isEditTM?: boolean | string;
  multiSelectStyle?: StyleProp<ViewStyle>;
  customDropDown?: true;
  customDropDownComponent?: JSX.Element;
}

const styles = StyleSheet.create({
  container: {
    minHeight: 50,
    maxHeight: 50,
    width: '100%',
  },
  dropDownContainer: {
    // borderColor: '#34353e',
    borderWidth: 1,
    height: '50rem',
    borderRadius: '6rem',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderStyle: 'solid',
    paddingTop: '20rem',
    maxHeight: 50,
    position: 'relative',
    zIndex: 420000,
  },
  iconStyle: {
    color: '#9295a5',
    alignItems: 'center',
    marginRight: '10rem',
    marginTop: -20,
  },
  dropDownTextInputStyle: {
    position: 'absolute',
    fontFamily: 'Avenir-Medium',
    left: 3,
    fontSize: `12rem`,
    marginLeft: '11rem',
    marginTop: -53,
    paddingHorizontal: 3,
  },
  dropDown: {
    borderWidth: 1,
    maxHeight: 200,
    borderRadius: '6rem',
    paddingTop: '4rem',
    elevation: 3, // Android elevation
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    width: '100%',
    marginTop: -6,
  },
  dropDownListStyle: {
    paddingHorizontal: '15rem',
    paddingVertical: '4rem',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  textStyle: {
    fontSize: `14rem`,
  },
  selectedStyle: {
    fontSize: `15rem`,
    fontFamily: 'Avenir-Medium',
    width: '100%',
    paddingLeft: '18rem',
    marginTop: -20,
  },
  extraValue: {
    color: colors.white.color,
    fontSize: 13,
    padding: 3,
    ...fontConfig.default.regular,
  },
  tagContainer: {
    borderWidth: 0.5,
    borderRadius: 3,
    paddingHorizontal: 4,
    paddingVertical: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 2,
    marginVertical: 3,
    alignItems: 'center',
  },
  tagText: {
    fontSize: 12,
    color: colors.white.color,
    lineHeight: 25,
    ...fontConfig.default.regular,
  },
  circle: {
    marginHorizontal: 5,
    height: 14,
    width: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.manatee.color,
  },
});
export const getTagItem = (
  mainText: string,
  truncate: number,
  enableEdit: boolean,
  isEdit?: boolean | string,
  onDelete?: () => void,
  customCloseIcon?: string
) => {
  const backGrounds = colors.tagColors;
  const bgColor = backGrounds[hash(mainText, backGrounds.length)];
  return (
    <View
      style={[
        {
          backgroundColor: bgColor.background,
          borderColor: 'transparent',
        },
        styles['tagContainer'],
        { width: 'max-content', height: 18, zIndex: 9 },
      ]}
    >
      {mainText?.length < 17 ? (
        <Text style={[styles['tagText'], { color: bgColor?.color }]}>
          {titleTruncate(mainText, truncate)}
        </Text>
      ) : (
        <Popup
          trigger={
            <Text style={[styles['tagText'], { color: bgColor?.color }]}>
              {titleTruncate(mainText ?? '-', 17)}
            </Text>
          }
          arrowStyle={{ color: 'transparent' }}
          on={['hover', 'focus']}
        >
          <Text
            style={[
              styles['tagText'],

              {
                color: bgColor?.color,
                padding: 2,
                paddingHorizontal: 3,
                borderRadius: 2,
                backgroundColor: bgColor.background,
                fontFamily: 'Segoe-UI-VF',
              },
            ]}
          >
            {mainText}
          </Text>
        </Popup>
      )}
      {isEdit &&
        (customCloseIcon ? (
          <img
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.();
            }}
            src={customCloseIcon}
            alt=""
            style={{
              marginLeft: '2px',
            }}
          />
        ) : (
          <TouchableOpacity
            style={[styles['circle'], { zIndex: 99997989987 }]}
            onPress={(e) => {
              onDelete && onDelete();
            }}
          >
            <Icon
              type="entypo"
              name="cross"
              size={12}
              color={colors.white.color}
            />
          </TouchableOpacity>
        ))}
    </View>
  );
};
