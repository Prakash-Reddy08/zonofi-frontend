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
import { isWeb } from '@zonofi/seller-utilities';
import {
  DropDownOptions,
  ThemeContext,
  colors,
  fontConfig,
  hash,
  titleTruncate,
} from '@zonofi/shared';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import CheckCircleIcon from '../assets/svgs/CheckCircleIcon';
import CircleIcon from '../assets/svgs/CircleIcon';

const isWebPlatform = isWeb();
const LABEL_FONT_SIZE = isWeb() ? 12 : 16;
const TEXT_FONT_SIZE = 15;


const getBackgrounds = (enableEdit: boolean) => {
    return enableEdit
      ? [
          colors.colorVarient.varientA,
          colors.colorVarient.varientB,
          colors.colorVarient.varientC,
          colors.colorVarient.varientD,
          colors.colorVarient.varientE,
          colors.colorVarient.varientF,
          colors.colorVarient.varientG,
          colors.colorVarient.varientH,
          colors.colorVarient.varientI,
          colors.colorVarient.varientJ,
          colors.colorVarient.varientK,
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
    onDelete?: () => void,
    theme?: any
  ) => {
    const backGrounds = getBackgrounds(enableEdit);
    const bgColor = backGrounds[hash(mainText, backGrounds.length)];
    return (
      <View
        style={[
          //@ts-ignore
          {
            //@ts-ignore
            backgroundColor: enableEdit ? bgColor : bgColor.background,
            borderColor: enableEdit ? bgColor : 'transparent',
          },
          styles['tagContainer'],
          { width: 'auto', height: 18 },
        ]}
      >
        {mainText?.length < 17 ? (
          <Text
            style={[
              styles['tagText'],
              //@ts-ignore
              { color: enableEdit ? colors.white.color : bgColor?.color },
            ]}
          >
            {titleTruncate(mainText, truncate)}
          </Text>
        ) : (
          <Popup
            trigger={
              <Text
                style={[
                  styles['tagText'],
                  //@ts-ignore
                  { color: enableEdit ? colors.white.color : bgColor?.color },
                ]}
              >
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
                  //@ts-ignore
                  color: enableEdit ? colors.white.color : bgColor?.color,
                  //@ts-ignore
                  backgroundColor: enableEdit ? bgColor : bgColor.background,
                },
              ]}
            >
              {mainText}
            </Text>
          </Popup>
        )}
        {isEdit && (
          <TouchableOpacity
            style={styles['circle']}
            onPress={() => {
                onDelete &&  onDelete();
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

interface selectDynamicDropDownProps {
  value?: string;
  data: DropDownOptions[];
  title: string;
  selectedValue?: DropDownOptions;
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
  dropDownShown?: boolean;
  dropDownIconShown?: boolean;
  disableAnimation?: boolean;
}

export const SelectDynamicDropDown: React.FC<selectDynamicDropDownProps> = ({
  data,
  title,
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
  dropDownShown = true,
  dropDownIconShown = true,
  disableAnimation = false,
}) => {
  const theme2 = useTheme() as any;
  const { colors, fonts } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const position = useRef(new Animated.Value(0)).current;
  const popupRef = useRef() as any;
  const [isFieldActive, setIsFieldActive] = useState<boolean>(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const [options, setOptions] = useState<string[]>(
    optionList ? optionList : []
  );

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
    optionList && setOptions(optionList);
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
    selectedValue && selectedValue?.id?.length > 0 && handleFocus();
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
    changeSelectedOptions &&
      changeSelectedOptions(options?.filter((x) => x !== val));
  };

  return (
    <View style={[styles['container']]}>
      <Popup
        trigger={
          <View
            style={[
              styles['dropDownContainer'],
              { borderColor: theme.input.border },
              !_.isUndefined(containerStyles) && containerStyles,
            ]}
          >
            <View style={{ width: '94%' }}>
              <Animated.Text
                style={[
                  !disableAnimation && _returnAnimatedTitleStyles(),
                  styles['dropDownTextInputStyle'],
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
                <View
                  style={[
                    {
                      flexDirection: 'row',
                      alignItems: 'center',
                      width: 173,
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
                  value={selectedValue?.mainText}
                  style={[
                    styles['selectedStyle'],
                    fontConfig.default.segoeRegular,
                    { color: theme.text.primary },
                    textStyles,
                  ]}
                  onChangeText={(text) => {
                    searchText && searchText(text);
                  }}
                  // underlineColorAndroid="transparent"
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  editable={isSearchDropdown ? true : false}
                />
              )}
            </View>
            {!disabled && dropDownIconShown && (
              <Icon
                type="antdesign"
                name={showDropdown && !disabled ? 'caretup' : 'caretdown'}
                size={15}
                color={theme.dropDown.arrow}
                style={[styles['iconStyle'], iconStyles]}
              />
            )}
          </View>
        }
        ref={popupRef}
        onOpen={() => {
          !disabled && setShowDropdown(true);
          !disabled && onOpen && onOpen();
        }}
        onClose={() => {
          setShowDropdown(false);
        }}
        on={['click']}
        arrowStyle={{ color: theme.enableEdit ? '#808285' : 'transparent' }}
        position={['bottom left', 'bottom right', 'bottom center']}
        contentStyle={{ zIndex: 4250000 }}
      >
        {showDropdown && !disabled && dropDownShown && (
          <ScrollView
            showsHorizontalScrollIndicator={true}
            keyboardShouldPersistTaps="always"
            nestedScrollEnabled={true}
            style={[
              styles['dropDown'],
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
            {data.map((item, index) => {
              return (
                <TouchableOpacity
                  key={index}
                  style={[styles['dropDownListStyle']]}
                  onPress={() => {
                    if (multiSelect) {
                      const isIncludes = options?.includes(item.id);
                      if (isIncludes) {
                        setOptions(options.filter((x) => x !== item.id));
                        changeSelectedOptions &&
                          changeSelectedOptions(
                            options?.filter((x) => x !== item.id)
                          );
                      } else {
                        changeSelectedOptions &&
                          changeSelectedOptions(
                            [...options, item.id].filter(
                              (each, index, array) =>
                                array.indexOf(each) === index
                            )
                          );
                      }
                    } else {
                      changeSelected && changeSelected(item.id);
                    }
                    !multiOption && setShowDropdown(false);
                  }}
                >
                  <Text
                    style={[
                      styles['textStyle'],
                      fontConfig.default.segoeRegular,
                      { color: theme.text.primary },
                    ]}
                  >
                    {item.mainText}
                  </Text>
                  {selectedValue?.id === item.id ||
                  optionList?.includes(item.id) ? (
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
  tagText: {
    fontSize: 12,
    color: colors.white.color,
    lineHeight: 25,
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
  tagContainer2: {
    minWidth: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SelectDynamicDropDown;