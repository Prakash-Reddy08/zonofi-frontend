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
  multi: {
    width: '35%',
  },
  single: {
    width: '15%',
  },
});

export default ProductDetailsInputItem;
