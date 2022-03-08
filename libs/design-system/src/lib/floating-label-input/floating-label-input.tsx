import * as React from 'react';
import { useEffect, useState } from 'react';
import { StyleProp, TextStyle, View, StyleSheet, Text } from 'react-native';
import { TextInput } from 'react-native-paper';
import { TextInputLabelProp } from 'react-native-paper/lib/typescript/components/TextInput/types';
import {
  InputKeyboardType,
  ValidationRule,
  useInput,
  Strings,
  isNative,
} from '@zonofi/helpers';
import { fontConfig } from '../fonts/fonts';
import { TextInputMaskOptionProp } from 'react-native-masked-text';
import _ from 'lodash';
import { colors } from '../colors/colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface FloatingLabelInputProps {
  mode: 'flat';
  label: TextInputLabelProp;
  placeholder?: string;
  prefixText?: string;
  prefixTextStyle?: StyleProp<TextStyle>;
  initialValue: string;
  outlineColor: string;
  inputStyle?: StyleProp<TextStyle>;
  validationRules: ValidationRule[];
  onValidate?: (isValid: boolean) => void;
  mask?: TextInputMaskOptionProp;
  maskType?: string;
  keyboardType?: InputKeyboardType;
  onUnmaskedText?: (rawText: string) => void;
  onChangeText?: (text: string) => void;
  errorStrings?: string[];
  maxLength?: number;
  selectionColor?: string;
  disabled?:boolean;
}

export const FloatingLabelInput: React.FC<FloatingLabelInputProps> = ({
  mode,
  label,
  placeholder,
  prefixText,
  initialValue,
  prefixTextStyle,
  outlineColor,
  inputStyle,
  validationRules,
  onValidate,
  mask,
  maskType,
  keyboardType,
  onUnmaskedText,
  onChangeText,
  errorStrings,
  maxLength,
  selectionColor,
  disabled,
}) => {
  const [labelInput, setLabelInput] = useState('+91');
  const [value, setValue] = useState('');
  const [errors, setErrors] = useState('');
  const [isValid, setIsValid] = useState(false);
  // const [isDisabled,setIsDisabled]= useState(false);
  const { checkValue } = useInput();
  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);
  const validate = (isValid: boolean) => {
    if (!_.isUndefined(onValidate)) {
      onValidate(isValid);
    }
    setIsValid(isValid);
  };
  return (
    //   <View>
    //     <View style={styles.floatingLabelView}>
    //       <View
    //         style={{
    //           width: '100%',
    //           flexDirection: 'row',
    //           borderRadius: 10,
    //           justifyContent: 'space-between',
    //         }}
    //       >
    //         {!_.isUndefined(prefixText) && prefixText?.length > 0 && (
    //           <Text
    //             style={[
    //               styles.inputFontStyle,
    //               prefixTextStyle,
    //               styles.labelPrefixStyle,
    //             ]}
    //           >
    //             {prefixText}
    //           </Text>

    //         )}

    //         <TextInput
    //           label={
    //             <Text style={[styles.inputFontStyle]}>
    //               {Strings.MOBILE_NUMBER}
    //             </Text>
    //           }
    //           theme={{
    //             colors: {
    //               primary: 'transparent',
    //               text: '#FFFFFF',
    //               accent: 'transparent',
    //               background: 'transparent',
    //               placeholder: 'rgba(255, 255, 255, 0.5)',
    //             },
    //             fonts: {
    //               regular: styles.inputFontStyle,
    //             },
    //           }}
    //           placeholder={placeholder}
    //           value={value}
    //           maxLength={maxLength}
    //           keyboardType={keyboardType}
    //           style={[
    //             inputStyle,
    //             styles.inputFontStyle,
    //             styles.textFontStyle,
    //             { width: '100%' },
    //             styles.boxStyle,
    //           ]}
    //           onChangeText={(text) => {
    //             if (!_.isUndefined(onChangeText)) {
    //               onChangeText(text);
    //             }
    //             checkValue(
    //               text,
    //               mask,
    //               maskType,
    //               setValue,
    //               onUnmaskedText,
    //               validationRules,
    //               errorStrings,
    //               setErrors,
    //               validate
    //             );
    //           }}
    //         />
    //       </View>
    //     </View>
    //     {errors.length > 0 && (
    //       <Text
    //         style={[
    //           styles.textFontStyle,
    //           { color: colors.zono50OpacityWhite.color },
    //         ]}
    //       >
    //         {errors}
    //       </Text>
    //     )}
    //   </View>
    // );
    <View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingHorizontal: 6,
          width: '100%',
          borderRadius: 10,
          borderStyle: 'solid',
          borderColor: colors.containerColor.color,
          borderWidth: 1,
          marginTop: 3,
          alignSelf: 'center',
        }}
      >
        <View
          style={{
            width: '100%',
            flexDirection: 'row',
            borderRadius: 10,
            justifyContent: 'space-between',
          }}
        >
          {!_.isUndefined(prefixText) && prefixText?.length > 0 && (
            <Text
              style={[
                styles.inputFontStyle,
                prefixTextStyle,
                styles.labelPrefixStyle,
              ]}
            >
              {prefixText}
            </Text>
          )}
          <TextInput
            label={
              <Text style={styles.inputFontStyle}>{Strings.MOBILE_NUMBER}</Text>
            }
            theme={{
              colors: {
                primary: 'transparent',
                text: '#FFFFFF',
                accent: 'transparent',
                background: 'transparent',
                placeholder: 'rgba(255, 255, 255, 0.5)',
              },
              fonts: {
                regular: styles.inputFontStyle,
              },
            }}
            placeholder={placeholder}
            value={value}
            maxLength={maxLength}
            keyboardType={keyboardType}
            style={isNative()&&styles.textFontStyle}
            onChangeText={(text) => {
              if (!_.isUndefined(onChangeText)) {
                onChangeText(text);
              }
              checkValue(
                text,
                mask,
                maskType,
                setValue,
                onUnmaskedText,
                validationRules,
                errorStrings,
                setErrors,
                validate
              );
            }}
            disabled={!_.isUndefined(disabled)?disabled:false}
          />
        </View>
      </View>
      {errors.length > 0 && (
        <Text
          style={[
            styles.textFontStyle,
            { color: colors.zono50OpacityWhite.color },
          ]}
        >
          {errors}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  floatingLabelView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
    width: '100%',
    borderRadius: 10,
    borderStyle: 'solid',
    borderColor: colors.containerColor.color,
    borderWidth: 1,
    marginTop: 3,
    alignSelf: 'center',
  },
  labelPrefixStyle: {
    alignSelf: 'center',
    marginRight: 1,
    marginBottom: 2,
    alignItems: 'center',
  },
  inputFontStyle: {
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontSize: 18,
    lineHeight: 22,
    textAlign: 'left',
    color: colors.zonoWhite.color,
  },
  textFontStyle: {
    flex: 1,
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontSize: 16,
    lineHeight: 18,
    textAlign: 'left',
    width:wp('90%'),
    color: colors.zonoWhite.color,
  },
  boxStyle: {
    borderColor: colors.containerColor.color,
  },
});
