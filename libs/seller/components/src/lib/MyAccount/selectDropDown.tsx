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
  ImageStyle,
  Pressable,
} from 'react-native';
import Popup from 'reactjs-popup';
import { StyleSheet } from 'react-native';
import { CircleIcon, CheckCircleIcon } from '../Icons';
import { ThemeContext, colors, fontConfig } from '@zonofi/shared';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { hash, titleTruncate, textInputValidate } from '@zonofi/common';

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
  multiSelectStyle?: StyleProp<ViewStyle>;
  containerOverrideStyle?: StyleProp<ViewStyle>;
  optionItemStyle?: StyleProp<ViewStyle>;
}

export const SelectDropDown: React.FC<selectDropDownProps> = ({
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
  multiSelectStyle,
  containerOverrideStyle,
  optionItemStyle,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const position = useRef(new Animated.Value(0)).current;
  const popupRef = useRef() as any;
  const [isFieldActive, setIsFieldActive] = useState<boolean>(false);

  const [options, setOptions] = useState<string[]>(optionList);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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
    return {
      top: position.interpolate({
        inputRange: [0, 1],
        outputRange: [30, 7],
      }),
      fontSize: isFieldActive ? 12 : 14,
      color: theme.text.primary,
    };
  };

  const onDelete = (val: string) => {
    setOptions(options?.filter((x) => x !== val));
    changeSelectedOptions(options?.filter((x) => x !== val));
  };

  return (
    <View style={[styles.container, containerOverrideStyle]}>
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
                  {
                    color: theme.input.placeHolder,
                  },
                  labelStyles,
                  isFieldActive || !_.isEmpty(options)
                    ? {
                        ...fontConfig.default.segoeBold,
                        fontSize: 12,
                        backgroundColor: colors.white.color,
                        color: colors.black.opacity80,
                      }
                    : {
                        ...fontConfig.default.segoeRegular,
                        fontSize: 14,
                        backgroundColor: colors.transparent.color,
                      },
                ]}
              >
                {title}
              </Animated.Text>
              {multiSelect && !_.isEmpty(options) ? (
                <View
                  style={[
                    {
                      flexDirection: 'row',
                      alignItems: 'center',
                      width: 173,
                      marginBottom: 15,
                    },
                    multiSelectStyle,
                  ]}
                >
                  <ScrollView
                    showsHorizontalScrollIndicator={true}
                    keyboardShouldPersistTaps="always"
                    contentContainerStyle={[
                      {
                        height: 28,
                        width: 180,
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                      },
                      multiSelectStyle,
                    ]}
                    scrollEnabled={true}
                  >
                    {options.map((item) =>
                      getTag(item, 12, theme?.enableEdit, isEditTM, () =>
                        disabled ? () => {} : onDelete(item)
                      )
                    )}
                  </ScrollView>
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
                    if (textInputValidate(text).success) {
                      searchText(text);
                    }
                  }}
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
                <Pressable
                  key={index}
                  onHoverIn={() => setHoveredIndex(index)} // web only
                  onHoverOut={() => setHoveredIndex(null)}
                  onPress={() => {
                    if (multiSelect) {
                      const isIncludes = options?.includes(label);
                      if (isIncludes) {
                        setOptions(options.filter((x) => x !== label));
                        changeSelectedOptions(
                          options?.filter((x) => x !== label)
                        );
                      } else {
                        changeSelectedOptions(
                          [...options, label].filter(
                            (each, index, array) =>
                              array.indexOf(each) === index
                          )
                        );
                      }
                    } else {
                      changeSelected(label);
                    }
                    !multiOption && setShowDropdown(false);
                  }}
                  style={[
                    styles.dropDownListStyle,
                    optionItemStyle,
                    hoveredIndex === index && {
                      backgroundColor: '#E6F2FF',
                    },
                  ]}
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
                        backgroundColor: colors.white.color,
                        borderRadius: 100,
                      }}
                    >
                      <CheckCircleIcon height={18} width={18} />
                    </View>
                  ) : (
                    <CircleIcon height={18} width={18} />
                  )}
                </Pressable>
              );
            })}
          </ScrollView>
        )}
      </Popup>
    </View>
  );
};

const styles = StyleSheet.create({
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
    left: 0,
    fontSize: `12rem`,
    marginLeft: 0,
    marginTop: -53,
    // paddingHorizontal: 3,
  },
  dropDown: {
    borderWidth: 1,
    maxHeight: 200,
    // borderRadius: '6rem',
    paddingVertical: 8,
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
    paddingHorizontal: 15,
    paddingVertical: 4,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  textStyle: {
    fontSize: 14,
  },
  selectedStyle: {
    fontSize: 15,
    fontFamily: 'Avenir-Medium',
    width: '100%',
    paddingLeft: 10,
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

export default SelectDropDown;

const getBackgrounds = (enableEdit: boolean) => {
  return enableEdit
    ? [
        { background: colors.colorVarient.varientA, color: colors.white.color },
        { background: colors.colorVarient.varientB, color: colors.white.color },
        { background: colors.colorVarient.varientC, color: colors.white.color },
        { background: colors.colorVarient.varientD, color: colors.white.color },
        { background: colors.colorVarient.varientE, color: colors.white.color },
        { background: colors.colorVarient.varientF, color: colors.white.color },
        { background: colors.colorVarient.varientG, color: colors.white.color },
        { background: colors.colorVarient.varientH, color: colors.white.color },
        { background: colors.colorVarient.varientI, color: colors.white.color },
        { background: colors.colorVarient.varientJ, color: colors.white.color },
        { background: colors.colorVarient.varientK, color: colors.white.color },
      ]
    : [
        { background: '#DBD1F5', color: '#24118A' },
        { background: '#EFFBDA', color: '#7AA049' },
        { background: '#F6DDD4', color: '#A38E4E' },
        { background: '#DEF0FC', color: '#862E29' },
        { background: '#FDF6D6', color: '#5E9A75' },
        { background: '#F9E9D4', color: '#8D532F' },
        { background: '#F1D5D6', color: '#862E29' },
        { background: '#F1EFE6', color: '#A38E4E' },
        { background: '#DFFBEF', color: '#5E9A75' },
      ];
};

export const getTag = (
  mainText: string,
  truncate: number,
  enableEdit: boolean,
  isEdit?: boolean | string,
  onDelete?: () => void
) => {
  const backGrounds = getBackgrounds(enableEdit);
  const bgColor = backGrounds[hash(mainText, backGrounds.length)];
  return (
    <View
      style={[
        {
          backgroundColor: bgColor.background,
          borderColor: 'transparent',
        },
        styles.tagContainer,
        { width: 'auto', height: 18 },
      ]}
    >
      {mainText?.length < 17 ? (
        <Text style={[styles.tagText, { color: bgColor?.color }]}>
          {titleTruncate(mainText, truncate)}
        </Text>
      ) : (
        <Popup
          trigger={
            <Text style={[styles.tagText, { color: bgColor?.color }]}>
              {titleTruncate(mainText ?? '-', 17)}
            </Text>
          }
          arrowStyle={{ color: 'transparent' }}
          on={['hover', 'focus']}
        >
          <Text
            style={[
              styles.tagText,

              {
                color: bgColor?.color,
                padding: 2,
                paddingHorizontal: 3,
                borderRadius: 2,
                backgroundColor: bgColor.background,
              },
            ]}
          >
            {mainText}
          </Text>
        </Popup>
      )}
      {isEdit && (
        <TouchableOpacity
          style={styles.circle}
          onPress={() => {
            onDelete();
          }}
        >
          <Icon
            type="entypo"
            name="cross"
            size={12}
            color={colors.white.color}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};
