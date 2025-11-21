import React, { useRef } from 'react';
import { TextInput as RNTextInput } from 'react-native';
import { ProductVariants } from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../styles';
import { InputKeyboardType } from '../../types';
import { Strings } from '../../locales';
import { camelCase, startCase } from 'lodash';
import { Text, TextInput } from '../../common';
import { onlyDigits } from '@zonofi/common';

interface ProductQuantityInputProps {
  item: ProductVariants;
  needToEditCount: boolean;
  quantityValue: string;
  onChangeText: (item: ProductVariants, text: string) => void;
}

export const ProductQuantityInput: React.FC<ProductQuantityInputProps> = ({
  item,
  needToEditCount,
  quantityValue,
  onChangeText,
}) => {
  const textInputRef = useRef<RNTextInput>(null);

  if (!needToEditCount) {
    return (
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          { color: colors['lightTheme'].black },
        ]}
      >
        {`${startCase(camelCase(Strings.QTY))}: ${quantityValue}`}
      </Text>
    );
  }

  return (
    <TextInput
      ref={textInputRef}
      style={[
        globalStyles.borderWidth1,
        globalStyles.borderRd6,
        globalStyles.pV0,
        globalStyles.pH10,
        globalStyles.ttHovesMedium16,
        {
          height: 42,
          width: 90,
          borderColor: colors['lightTheme'].dimGray,
          color: colors['lightTheme'].black,
        },
      ]}
      onChangeText={(text) => onChangeText(item, text)}
      value={quantityValue}
      placeholder={Strings.QTY}
      placeholderTextColor={colors['lightTheme'].mistGray}
      keyboardType={InputKeyboardType.PHONE}
      validateInput={onlyDigits}
    />
  );
};
