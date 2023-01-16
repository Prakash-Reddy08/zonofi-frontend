import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Text, View } from 'react-native';
import { TextInput } from 'react-native-paper';
import { FloatingLabelInput } from '../FloatingLableInput';

const ProductDetailsInputItem = (props) => {
  const {
    label,
    initialValue,
    validation,
    onChangeText,
    description,
    multiline,
    disabled,
  } = props;
  return (
    <View
      style={[
        styles.header,
        !description && {
          width: '48%',
        },
      ]}
    >
      <FloatingLabelInput
        label={label}
        initialValue={initialValue}
        validationRules={validation}
        onChangeText={onChangeText}
        multiline={multiline}
        style={!description ? styles.single : styles.multi}
        disabled={disabled}
      />
    </View>
  );
};

const styles = EStyleSheet.create({
  header: {
    // justifyContent: 'center',
    // marginTop: '3%',
  },
  text: {
    fontFamily: 'Fira Sans',
    fontSize: 12,
    color: '#A1A3B3',
  },
  records: {
    backgroundColor: '#2D2F39',
    maxHeight: '50%',
    maxWidth: '13%',
    borderRadius: 4,
    marginTop: 10,
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  multi: {
    width: '35%',
  },
  single: {
    width: '15%',
  },
});

export default ProductDetailsInputItem;
