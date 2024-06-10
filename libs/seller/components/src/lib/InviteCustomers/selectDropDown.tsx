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
import EStyleSheet from 'react-native-extended-stylesheet';
import { CircleIcon, CheckCircleIcon } from '../Icons';
import { ThemeContext, fontConfig } from '@zonofi/shared';
import { isWeb } from '@zonofi/common';

const LABEL_FONT_SIZE = isWeb() ? 18 : 16;

const SelectDropDown = (props) => {
  const theme2 = useTheme() as any;
  const { colors, fonts } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const {
    data,
    title,
    showDropdown,
    setShowDropdown,
    selectedValue,
    changeSelected,
    onOpen,
  } = props;
  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.dropDownContainer, { borderColor: theme.input.border }]}
        onPress={() => {
          setShowDropdown(!showDropdown);
          onOpen();
        }}
      >
        <View>
          <Text
            style={[
              styles.dropDownTextInputStyle,
              fonts.regular,
              { color: theme.input.placeHolder },
            ]}
          >
            {title}
          </Text>
          <Text
            style={[
              styles.selectedStyle,
              fontConfig.default.segoeRegular,
              { color: theme.text.primary },
            ]}
          >
            {selectedValue}
          </Text>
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
                  changeSelected(label.name);
                }}
              >
                <Text
                  style={[
                    styles.textStyle,
                    fontConfig.default.segoeRegular,
                    { color: theme.text.primary },
                  ]}
                >
                  {label.name}
                </Text>
                {selectedValue === label.name ? (
                  <CheckCircleIcon />
                ) : (
                  <CircleIcon />
                )}
              </TouchableOpacity>
            );
          })}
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
    fontSize: `${LABEL_FONT_SIZE}rem`,
  },
  selectedStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
    marginLeft: '15rem',
    marginTop: '3rem',
  },
});

export default SelectDropDown;
