import React, { useContext, useRef, useState } from 'react';
import {
  Text,
  View,
  Pressable,
  ScrollView,
  TouchableOpacity,
  ViewStyle,
  StyleProp,
  Animated,
  TextInput,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
import EStyleSheet from 'react-native-extended-stylesheet';
import { CircleIcon, CheckCircleIcon } from '../Icons';
import { isWeb } from '@zonofi/seller-utilities';
import { ThemeContext, fontConfig } from '@zonofi/shared';
import _ from 'lodash';

const LABEL_FONT_SIZE = isWeb() ? 12 : 16;
const TEXT_FONT_SIZE = 15;
interface selectDropDownProps {
  value?: string;
  data: string[];
  title: string;
  showDropdown: boolean;
  setShowDropdown: (value: boolean) => void;
  selectedValue?: string;
  changeSelected: (value: string) => void;
  onOpen?: () => void;
  containerStyles?: StyleProp<ViewStyle>;
  dropDownContainerStyles?: StyleProp<ViewStyle>;
}

const SelectDropDown: React.FC<selectDropDownProps> = ({
  data,
  title,
  showDropdown,
  setShowDropdown,
  selectedValue,
  changeSelected,
  onOpen,
  containerStyles,
  dropDownContainerStyles,
  value,
}) => {
  const theme2 = useTheme() as any;
  const { colors, fonts } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const position = useRef(new Animated.Value(0)).current;
  const [isFieldActive, setIsFieldActive] = useState<boolean>(false);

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
    if (isWeb()) {
      return {
        top: position.interpolate({
          inputRange: [0, 4],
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

  return (
    <View
      style={[
        styles.container,
        !_.isUndefined(dropDownContainerStyles) && dropDownContainerStyles,
      ]}
    >
      <Pressable
        style={[
          styles.dropDownContainer,
          { borderColor: theme.input.border },
          !_.isUndefined(containerStyles) && containerStyles,
        ]}
        onPress={() => {
          setShowDropdown(!showDropdown);
          onOpen();
        }}
      >
        <View>
          <Animated.Text
            style={[
              _returnAnimatedTitleStyles(),
              styles.dropDownTextInputStyle,
              fontConfig.default.segoeRegular,
              { color: theme.input.placeHolder },
            ]}
          >
            {title}
          </Animated.Text>
          <TextInput
            value={selectedValue}
            style={[
              styles.selectedStyle,
              fontConfig.default.segoeRegular,
              { color: theme.text.primary },
              // {marginLeft: -10, paddingLeft:0, paddingTop: 1, marginTop: -20 },
            ]}
            underlineColorAndroid="transparent"
            onFocus={handleFocus}
            onBlur={handleBlur}
            editable={false}
          />
          {/* <Text
            style={[
              styles.selectedStyle,
              fontConfig.default.segoeRegular,
              { color: theme.text.primary },
            ]}
          >
            {selectedValue}
          </Text> */}
        </View>
        <Icon name="md-chevron-down-sharp" style={styles.iconStyle} />
      </Pressable>
      {showDropdown && (
        <ScrollView
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
          nestedScrollEnabled={true}
          style={[styles.dropDown, { borderColor: theme.input.border }]}
        >
          {data.map((label, index) => {
            return (
              <TouchableOpacity
                key={index}
                style={[styles.dropDownListStyle]}
                onPress={() => {
                  changeSelected(label);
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
                {selectedValue === label ? (
                  <View
                    style={{
                      backgroundColor: colors.zonoWhite,
                      borderRadius: 100,
                    }}
                  >
                    <CheckCircleIcon />
                  </View>
                ) : (
                  <CircleIcon />
                )}
              </TouchableOpacity>
            );
          })}
          <View>
            <Text></Text>
          </View>
        </ScrollView>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    marginBottom: '25rem',
    marginTop: '-10rem',
  },
  dropDownContainer: {
    // borderColor: '#34353e',
    borderWidth: 1,
    height: '65rem',
    borderRadius: '6rem',
    paddingTop: '20rem',
    paddingBottom: '20rem',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconStyle: {
    color: '#9295a5',
    fontSize: '30rem',
    alignItems: 'center',
    marginRight: '10rem',
  },
  dropDownTextInputStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
    color: '#9295a5',
    paddingLeft: '15rem',
  },
  dropDown: {
    borderColor: '#34353e',
    borderWidth: 1,
    maxHeight: '200rem',
    borderRadius: '6rem',
    paddingTop: '15rem',
  },
  dropDownListStyle: {
    paddingHorizontal: '15rem',
    paddingVertical: '10rem',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  textStyle: {
    fontSize: `${TEXT_FONT_SIZE}rem`,
  },
  selectedStyle: {
    fontSize: `${TEXT_FONT_SIZE}rem`,
    marginLeft: '15rem',
    marginTop: '3rem',
  },
});

export default SelectDropDown;
