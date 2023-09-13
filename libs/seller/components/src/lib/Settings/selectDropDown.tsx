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
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { CircleIcon, CheckCircleIcon } from '../Icons';
import { isWeb } from '@zonofi/seller-utilities';
import {
  DropDownOptions,
  ThemeContext,
  colors,
  fontConfig,
} from '@zonofi/shared';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { getTag } from '../TeamInvites/TeamInviteList'

const isWebPlatform = isWeb();
const LABEL_FONT_SIZE = isWeb() ? 12 : 16;
const TEXT_FONT_SIZE = 15;

interface selectDropDownProps {
  value?: string;
  data: string[];
  title: string;
  showDropdown: boolean;
  setShowDropdown: (value: boolean) => void;
  selectedValue?: string;
  changeSelected?: (value: string) => void;
  onOpen?: () => void;
  multiOption?: boolean;
  changeSelectedOptions?: (value: string[]) => void;
  containerStyles?: StyleProp<ViewStyle>;
  dropDownContainerStyles?: StyleProp<ViewStyle>;
  disabled?: boolean;
  optionList?: string[];
  labelStyles?: StyleProp<TextStyle>;
  textStyles?: StyleProp<TextStyle>;
  multiSelect?: boolean;
  isSearchDropdown?: boolean;
  searchText?: (text: string) => void;
  iconStyles?: StyleProp<ViewStyle>;
  isEditTM?: boolean | string;
}

const SelectDropDown: React.FC<selectDropDownProps> = ({
  data,
  title,
  showDropdown,
  setShowDropdown,
  selectedValue,
  changeSelected,
  onOpen,
  multiSelect,
  optionList,
  containerStyles,
  dropDownContainerStyles,
  disabled = false,
  labelStyles,
  textStyles,
  isSearchDropdown,
  searchText,
  value,
  changeSelectedOptions,
  iconStyles,
  multiOption,
  isEditTM,
}) => {
  const theme2 = useTheme() as any;
  const { colors, fonts } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const position = useRef(new Animated.Value(0)).current;
  const popupRef = useRef() as any;
  const [isFieldActive, setIsFieldActive] = useState<boolean>(false);

  const [options, setOptions] = useState<string[]>(optionList);

  const handleFocus = () => {
    if (!isFieldActive) {
      setIsFieldActive(true);
      Animated.timing(position, {
        toValue: 1,
        duration: 150,
        useNativeDriver: false,
      }).start();
    }
  };

  React.useEffect(() => {
    setOptions(optionList);
  }, [optionList]);

  const handleBlur = () => {
    if (isFieldActive) {
      setIsFieldActive(false);
      Animated.timing(position, {
        toValue: 0,
        duration: 150,
        useNativeDriver: false,
      }).start();
    }
  };

  const _returnAnimatedTitleStyles = () => {
    selectedValue?.length > 0 && handleFocus();
    if (isWeb()) {
      return {
        top: position.interpolate({
          inputRange: [0, 1],
          outputRange: [34, 10],
        }),
        fontSize: isFieldActive ? 12 : 14,
        color: theme.text.primary,
        backgroundColor: theme.enableEdit ? '#1c1d27' : theme.primary,
      };
    } else {
      return {
        top: position.interpolate({
          inputRange: [0, 1],
          outputRange: [20, 7],
        }),
        fontSize: isFieldActive ? 12 : 14,
        color: theme.text.primary,
      };
    }
  };

  const onDelete = (val: string) => {
    setOptions(options?.filter((x) => x !== val));
    changeSelectedOptions(options?.filter((x) => x !== val));
  };

  return (
    <View style={[styles.container]}>
      <Popup
        trigger={
          <View
            style={[
              styles.dropDownContainer,
              { borderColor: theme.input.border },
              !_.isUndefined(containerStyles) && containerStyles,
            ]}
          >
            <View style={{ width: '94%' }}>
                <Animated.Text
                  style={[
                    _returnAnimatedTitleStyles(),
                    styles.dropDownTextInputStyle,
                    fontConfig.default.segoeRegular,
                    {
                      color: theme.input.placeHolder,
                    },
                    labelStyles,
                  ]}
                >
                  {title}
                </Animated.Text>
              {multiSelect && !_.isEmpty(options) ? (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <ScrollView
                    showsHorizontalScrollIndicator={true}
                    keyboardShouldPersistTaps="always"
                    contentContainerStyle={{
                      height: 28,
                      width: 190,

                      flexDirection: 'row',
                      flexWrap: 'wrap',
                    }}
                    scrollEnabled={true}
                  >
                    {options.map((item) =>
                      getTag(item, 12, theme?.enableEdit, isEditTM, () =>
                        disabled ? () => {} : onDelete(item)
                      )
                    )}
                  </ScrollView>
                  {options?.length > 2 && (
                    <View
                      style={[
                        {
                          borderColor: theme.enableEdit
                            ? colors.manatee.color
                            : 'transparent',
                          borderStyle: 'solid',
                          borderWidth: 1,
                          borderRadius: 4,
                          backgroundColor: theme.enableEdit
                            ? 'rgb(33, 34, 43)'
                            : '#4481B41A',
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.extraValue,
                          {
                            color: theme.enableEdit
                              ? colors.white.color
                              : '#4481B4',
                          },
                        ]}
                      >
                        {`+ ${options.length - 2}`}
                      </Text>
                    </View>
                  )}
                </View>
              ) : (
                <TextInput
                  value={selectedValue}
                  style={[
                    styles.selectedStyle,
                    fontConfig.default.segoeRegular,
                    { color: theme.text.primary },
                    textStyles,
                  ]}
                  onChangeText={(text) => {
                    searchText(text);
                  }}
                  // underlineColorAndroid="transparent"
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  editable={isSearchDropdown ? true : false}
                />
              )}
            </View>
            {!disabled && (
              <Icon
                type="antdesign"
                name={showDropdown && !disabled ? 'caretup' : 'caretdown'}
                size={15}
                color={theme.dropDown.arrow}
                style={[styles.iconStyle, iconStyles]}
              />
            )}
          </View>
        }
        ref={popupRef}
        onOpen={() => {
          !disabled && setShowDropdown(true);
          !disabled && onOpen();
        }}
        onClose={() => {
          setShowDropdown(false);
        }}
        on={['click']}
        arrowStyle={{ color: theme.enableEdit ? '#808285' : 'transparent' }}
        position={['bottom left', 'bottom right', 'bottom center']}
        contentStyle={{ zIndex: 4250000 }}
      >
        {showDropdown && !disabled && (
          <ScrollView
            showsHorizontalScrollIndicator={true}
            keyboardShouldPersistTaps="always"
            nestedScrollEnabled={true}
            style={[
              styles.dropDown,
              !_.isUndefined(dropDownContainerStyles) &&
                dropDownContainerStyles,
              {
                backgroundColor: theme.enableEdit
                  ? theme.linearGradient.primary
                  : theme.primary,
                borderColor: theme.enableEdit
                  ? theme.input.border
                  : '#C9CCD680',
              },
            ]}
          >
            {data.map((label, index) => {
              return (
                <TouchableOpacity
                  key={index}
                  style={[styles.dropDownListStyle]}
                  onPress={() => {
                    multiSelect
                      ? changeSelectedOptions(
                          [...options, label].filter(
                            (each, index, array) =>
                              array.indexOf(each) === index
                          )
                        )
                      : changeSelected(label);
                    !multiOption && setShowDropdown(false);
                  }}
                >
                  <Text
                    style={[
                      styles.textStyle,
                      fontConfig.default.segoeRegular,
                      { color: theme.text.primary },
                    ]}
                  >
                    {label}
                  </Text>
                  {selectedValue === label || optionList?.includes(label) ? (
                    <View
                      style={{
                        backgroundColor: colors.zonoWhite,
                        borderRadius: 100,
                      }}
                    >
                      <CheckCircleIcon height={18} width={18} />
                    </View>
                  ) : (
                    <CircleIcon height={18} width={18} />
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}
      </Popup>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    marginBottom: '25rem',
    marginTop: '-10rem',
    position: 'relative',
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
    width: '100%',
    borderStyle: 'solid',
    paddingTop: '20rem',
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
    fontSize: `${LABEL_FONT_SIZE}rem`,
    marginLeft: '11rem',
    marginTop: isWebPlatform ? -53 : -4,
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
    fontSize: `${TEXT_FONT_SIZE}rem`,
  },
  selectedStyle: {
    fontSize: `${TEXT_FONT_SIZE}rem`,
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
});

export default SelectDropDown;
