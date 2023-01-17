import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import { onlyDigits } from '../helpers';

/* eslint-disable-next-line */
export interface IncrementDecrementInputProps {
  value: number;
  setValue?: (val: number) => void;
  disabled?: boolean;
}

export const IncrementDecrementInput: React.FC<
  IncrementDecrementInputProps
> = ({ value, setValue, disabled = false }) => {
  return (
    <View style={styles.container}>
      <TextInput
        value={value.toString()}
        onChangeText={(text) => {
          if (onlyDigits(text).success) {
            setValue && setValue(Number(text));
          } else {
            setValue && setValue(0);
          }
        }}
        style={styles.input}
        editable={!disabled}
      />
      {!disabled && (
        <View>
          <Icon
            type={'antdesign'}
            name={'caretup'}
            size={15}
            color={colors.manatee.color}
            onPress={() => setValue && setValue(value + 1)}
          />
          <Icon
            type={'antdesign'}
            name={'caretdown'}
            size={15}
            color={colors.manatee.color}
            onPress={() => {
              if (value > 0) setValue && setValue(value - 1);
            }}
          />
        </View>
      )}{' '}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 10,
    paddingRight: wp(2),
    paddingLeft: wp(1),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderColor: colors.onyx.color,
    paddingVertical: hp(1),
  },
  input: {
    ...fontConfig.default.regular,
    color: colors.white.color,
    fontSize: 19,
    lineHeight: 23,
    width: '80%',
  },
});

export default IncrementDecrementInput;
