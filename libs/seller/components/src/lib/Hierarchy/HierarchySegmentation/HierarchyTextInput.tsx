import React, { useState } from 'react';
import { Text, View, TextInput, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';

const HierarchyTextInput = (props) => {
  const { text, onEnter, setText, data, level, isModify, onModifyText } = props;
  const theme: any = useTheme();
  const { colors, fonts, fontSize } = theme;
  const [title, setTitle] = useState(text ?? '');
  return (
    <View
      style={[
        styles.textInputView,
        {
          justifyContent: 'center',
        },
      ]}
    >
      <TextInput
        maxLength={60}
        value={title}
        onChangeText={(name) => {
          setText(name);
          setTitle(name);
        }}
        placeholderTextColor={'#9295a5'}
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
          fontSize.p2,
          { color: colors.white, width: '100%' },
        ]}
      />
      {title.trim().length > 3 ? (
        <View style={{ flexDirection: 'row', position: 'absolute', right: 5 }}>
          <TouchableOpacity
            onPress={() => {
              setText('');
              setTitle('');
            }}
            style={styles.crossIcon}
          >
            <Icon
              type="evilicon"
              name="close"
              size={25}
              color="#9295a5"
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
    backgroundColor: '#17171e',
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
