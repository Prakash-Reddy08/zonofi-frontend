import React, { useEffect, useState } from 'react';
import {
  StyleProp,
  TextStyle,
  View,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';
import { TextInput } from 'react-native-paper';
import { TextInputLabelProp } from 'react-native-paper/lib/typescript/components/TextInput/types';
import {
  InputKeyboardType,
  ValidationRule,
  useInput,
  isNative,
} from '@zonofi/helpers';
import { fontConfig } from '../fonts/fonts';
import { TextInputMaskOptionProp } from 'react-native-masked-text';
import _, { isUndefined } from 'lodash';
import { colors } from '../colors/colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import moment from 'moment';
// import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { BlurView } from '@react-native-community/blur';
/* eslint-disable-next-line */
export interface FloatingLabelInputProps {
  mode?: string;
  label: TextInputLabelProp;
  placeholder?: string;
  prefixText?: string;
  prefixTextStyle?: StyleProp<TextStyle>;
  initialValue: string;
  outlineColor?: string;
  inputStyle?: StyleProp<TextStyle>;
  validationRules: ValidationRule[];
  onValidate?: (isValid: boolean, text: string) => void;
  mask?: TextInputMaskOptionProp;
  maskType?: string;
  keyboardType?: InputKeyboardType;
  onUnmaskedText?: (rawText: string) => void;
  onChangeText?: (text: string) => void;
  errorStrings?: string[];
  maxLength?: number;
  selectionColor?: string;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
  autoCapitalize?: boolean;
  pasteDisabled?: boolean;
  height?: number;
  multiline?: boolean;
  backgroundColor?: string;
  cursorHidden?: boolean;
  cursorColor?: string;
  calendarInput?: boolean;
}

export const FloatingLabelInput: React.FC<FloatingLabelInputProps> = ({
  labelStyle,
  mode = 'flat',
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
  style,
  disabled,
  autoCapitalize = false,
  pasteDisabled = false,
  height,
  multiline = false,
  cursorHidden = true,
  cursorColor = colors.zonoWhite.color,
  backgroundColor = 'transparent',
  calendarInput = false,
}) => {
  const [value, setValue] = useState('');
  const [errors, setErrors] = useState('');
  const [isValid, setIsValid] = useState(false);
  const [focus, setFocus] = useState(false);
  // const [isDisabled,setIsDisabled]= useState(false);
  let inputColor = focus ? colors.linkColor.color : colors.containerColor.color;
  const { checkValue } = useInput();
  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);
  const validate = (isValid: boolean, text: string) => {
    if (!_.isUndefined(onValidate)) {
      onValidate(isValid, text);
    }
    setIsValid(isValid);
  };
  const [date, setDate] = useState(new Date());
  // const onChange = (event: any, selectedDate?: Date) => {
  //   const currentDate = selectedDate;
  //   setDate(currentDate ?? date);
  // };
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (date: any) => {
    // console.warn('A date has been picked: ', date);
    setDate(date);
    hideDatePicker();
  };
  return (
    <View style={{ marginVertical: hp(0.5) }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingHorizontal: 6,
          width: '100%',
          borderRadius: 10,
          borderStyle: 'solid',
          borderColor: errors.length > 0 ? colors.zonoRed.color1 : inputColor,
          borderWidth: 1,
          alignSelf: 'center',
          backgroundColor: backgroundColor,
          height: height,
        }}
      >
        <View
          style={{
            width: wp('80%'),
            flexDirection: 'row',
            borderRadius: 10,
            justifyContent: 'space-between',
          }}
        >
          <TextInput
            onFocus={() => setFocus(true)}
            label={<Text style={[styles.labelStyle, labelStyle]}>{label}</Text>}
            multiline={multiline}
            selectionColor={cursorColor}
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
            caretHidden={cursorHidden}
            onKeyPress={(event) => {
              if (pasteDisabled) {
                if (
                  //@ts-ignore
                  event.key === 'Control' ||
                  //@ts-ignore
                  event.key === 'V' ||
                  //@ts-ignore
                  event.key === 'v' ||
                  //@ts-ignore
                  event.key === 'Meta'
                ) {
                  setValue('');
                }
              }
            }}
            contextMenuHidden={true}
            placeholder={placeholder}
            value={
              calendarInput ? moment(date).format('YYYY-MM-DD  hh:mm') : value
            }
            maxLength={maxLength}
            keyboardType={keyboardType}
            style={isNative() && [styles.textFontStyle, { height: height }]}
            onChangeText={(text) => {
              if (!_.isUndefined(onChangeText)) {
                onChangeText(text);
              }
              checkValue(
                !_.isUndefined(autoCapitalize) && autoCapitalize
                  ? text.toLocaleUpperCase()
                  : text,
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
            autoCapitalize="none"
            disabled={!_.isUndefined(disabled) ? disabled : false}
            left={
              !_.isUndefined(prefixText) &&
              prefixText?.length > 0 && (
                <TextInput.Affix
                  text={prefixText}
                  textStyle={[
                    {
                      fontFamily:
                        fontConfig.default.circularStdMedium.fontFamily,
                      fontSize: 16,
                      lineHeight: 22,
                      textAlign: 'left',
                      color: disabled
                        ? colors.disabledGrey.color
                        : colors.zonoWhite.color,
                      paddingRight: wp(1),
                    },
                  ]}
                />
              )
            }
            right={
              calendarInput && (
                <TextInput.Icon
                  name={'calendar-month'}
                  color={colors.labelColor.grey}
                  onPress={() => {
                    showDatePicker();
                    // DateTimePickerAndroid.open({
                    //   value: new Date(),
                    //   mode: 'date',
                    //   display: 'calendar',
                    //   onChange: onChange,
                    // });
                  }}
                />
              )
            }
          />
        </View>
      </View>
      {errors.length > 0 && (
        // <View>
        <Text
          style={[
            styles.textFontStyle,
            { paddingVertical: hp('2%'), fontSize: 12 },
            { color: colors.zono50OpacityWhite.color },
          ]}
        >
          {errors}
        </Text>
        // </View>
      )}
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      />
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
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'left',
    color: colors.zonoWhite.color,
  },
  textFontStyle: {
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontSize: 16,
    lineHeight: 18,
    textAlign: 'left',
    width: wp('80%'),
    color: colors.zonoWhite.color,
  },
  boxStyle: {
    borderColor: colors.containerColor.color,
  },
  labelStyle: { color: colors.labelColor.grey, fontSize: 14 },
});
