import { FloatingLabelInput } from '@zonofi/shared';
import React from 'react';
import { View, StyleSheet } from 'react-native';

/* eslint-disable-next-line */
export interface ProductDetailsInputItemProps {
  label: string;
  initialValue: any;
  validation?: any;
  onChangeText: (text: any) => void;
  description?: string;
  multiline?: any;
  disabled?: boolean;
  width?: boolean;
}

export const ProductDetailsInputItem: React.FC<
  ProductDetailsInputItemProps
> = ({
  label,
  initialValue,
  validation,
  onChangeText,
  description,
  multiline,
  disabled,
  width,
}) => {
  return (
    <View
      // @ts-ignore
      style={
        !description && {
          width: !width ? '48%' : '31vw',
        }
      }
    >
      <FloatingLabelInput
        label={label}
        initialValue={initialValue}
        validationRules={validation}
        onChangeText={onChangeText}
        multiline={multiline}
        // style={!description ? styles.single : styles.multi}
        disabled={disabled}
      />
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  multi: {
    width: '35%',
  },
  single: {
    width: '15%',
  },
});
export default ProductDetailsInputItem;
