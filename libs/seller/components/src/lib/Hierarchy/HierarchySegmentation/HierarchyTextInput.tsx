import React, { useState, useContext } from 'react';
import { Text, View, TextInput, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { ThemeContext, fontConfig, colors } from '@zonofi/shared';
import { textInputValidate } from '@zonofi/common';

const HierarchyTextInput = (props) => {
  const { text, onEnter, setText, data, level, isModify, onModifyText } = props;
  const theme2: any = useTheme();
  const { fonts, fontSize } = theme2;
  const [title, setTitle] = useState(text ?? '');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={[
        styles.textInputView,
        {
          borderColor: theme.input.border,
          justifyContent: 'center',
        },
      ]}
    >
      <TextInput
        maxLength={60}
        value={title}
        onChangeText={(name) => {
          if (textInputValidate(name).success) {
            setText(name);
            setTitle(name);
          }
        }}
        placeholderTextColor={theme.input.placeHolder}
        onSubmitEditing={() => {
          if (isModify) {
            onModifyText(data);
          } else {
            onEnter(level);
          }
        }}
        placeholder={`Enter a name for Level ${level}`}
        style={[
          fonts.regular,
          fontConfig.default.segoeRegular,
          { color: theme.text.primary, width: '100%', fontSize: 14 },
        ]}
      />
      {title.trim().length > 3 ? (
        <View style={{ flexDirection: 'row', position: 'absolute', right: 5 }}>
          <TouchableOpacity
            onPress={() => {
              setText('');
              setTitle('');
            }}
            style={[styles.crossIcon]}
          >
            <Icon
              type={'antdesign'}
              name={'close'}
              color={colors.manatee.color}
              size={25}
              style={{ alignItems: 'center', justifyContent: 'center' }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              if (isModify) {
                onModifyText(data);
              } else {
                onEnter(level);
              }
            }}
            style={[styles.crossIcon, { backgroundColor: '#194a3b' }]}
          >
            <Icon
              type="ionicon"
              name="checkmark"
              size={25}
              color="#1ec17f"
              style={{ alignItems: 'center', justifyContent: 'center' }}
            />
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  );
};
const styles = EStyleSheet.create({
  textInputView: {
    // backgroundColor: '#17171e',
    // width: '302rem',
    height: '65rem',
    borderRadius: '6rem',
    margin: '14rem',
    justifyContent: 'center',
    paddingLeft: '11rem',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#6c46a8',
    // width: '282rem',
    height: '40rem',
    borderWidth: 1,
    borderRadius: 4,
    borderStyle: 'dashed',
    marginHorizontal: 15,
    // alignSelf: 'center',
    // margin: '14rem',
  },
  crossIcon: {
    width: 32,
    height: 32,
    backgroundColor: '#34353e',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  editIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#332b46',
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
export default HierarchyTextInput;
