import React, { useContext } from 'react';
import {
  Text,
  View,
  Pressable,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/Ionicons';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb } from '@zonofi/seller-helpers';
import { CircleIcon, CheckCircleIcon } from '../../Icons';
import { ThemeContext } from '@zonofi/shared';

const LABEL_FONT_SIZE = isWeb() ? 18 : 16;

const SelectDropDown = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const themeDefault = useTheme() as any;
  const { colors, fonts } = themeDefault;
  const {
    data,
    showDropdown,
    setShowDropdown,
    selectedValue,
    changeSelected,
    onOpen,
    disabled,
  } = props;
  return (
    <>
      <Pressable
        style={styles.dropDownContainer}
        onPress={() => {
          if (!disabled) {
            setShowDropdown(!showDropdown);
            onOpen();
          }
        }}
      >
        <View>
          <Text
            style={[
              fonts.regular,
              styles.selectedStyle,
              { color: theme.text.primary },
            ]}
          >
            {selectedValue}
          </Text>
        </View>
        <Icon name="md-chevron-down-sharp" style={styles.iconStyle} />
      </Pressable>
      {showDropdown && data.length > 0 && (
        <View style={styles.dropDownList}>
          <ScrollView
            showsHorizontalScrollIndicator={true}
            keyboardShouldPersistTaps="always"
            nestedScrollEnabled={true}
            style={[
              styles.dropDown,
              {
                backgroundColor: theme.linearGradient.primary,
              },
            ]}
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
                      fonts.regular,
                      styles.textStyle,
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
          </ScrollView>
        </View>
      )}
    </>
  );
};

const styles = EStyleSheet.create({
  dropDownContainer: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: '45rem',
    borderRadius: '6rem',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginTop: '3rem',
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
  dropDownList: {
    position: 'relative',
    zIndex: 99999,
  },
  dropDown: {
    borderColor: '#34353e',
    borderWidth: 1,
    maxHeight: '200rem',
    borderRadius: '6rem',
    paddingTop: '15rem',
    position: 'absolute',
    width: '100%',
  },
  dropDownListStyle: {
    paddingHorizontal: '15rem',
    paddingVertical: '8rem',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  textStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
  },
  selectedStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
    marginLeft: '15rem',
    marginTop: '3rem',
  },
});

export default SelectDropDown;
