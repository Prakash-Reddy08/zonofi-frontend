import _ from 'lodash';
import { MaskService, TextInputMaskOptionProp } from 'react-native-masked-text';
import { ValidationRule } from './function-types';
import { ValidationResult } from './validation-rules';

export const useInput = () => {
  const checkValue = (
    text: string,
    mask: TextInputMaskOptionProp | undefined,
    maskType: string | undefined,
    setValue: (value: React.SetStateAction<string>) => void,
    onUnmaskedText: ((rawText: string) => void) | undefined,
    validationRules: ValidationRule[],
    errorStrings: string[] | undefined,
    setError: React.Dispatch<React.SetStateAction<string>>,
    onValidate: ((isValid: boolean, text: string) => void) | undefined
  ) => {
    if (text && mask) {
      if (maskType) {
        const maskedText = MaskService.toMask(maskType, text, mask);
        const rawValue = MaskService.toRawValue(maskType, maskedText, mask);
        setValue(maskedText);
        if (!_.isUndefined(onUnmaskedText)) {
          onUnmaskedText(rawValue);
        }
      } else {
        const maskedText = MaskService.toMask('custom', text, mask);
        const rawValue = MaskService.toRawValue('custom', maskedText, mask);
        setValue(maskedText);
        if (!_.isUndefined(onUnmaskedText)) {
          onUnmaskedText(rawValue);
        }
      }
    } else {
      setValue(text);
    }
    const result: ValidationResult[] = [];
    let checkResult: ValidationResult;
    const errorString = [];
    if (validationRules) {
      for (let i = 0; i < validationRules.length; i += 1) {
        if (errorStrings) {
          if (errorStrings?.length >= i)
            //@ts-ignore
            checkResult = validationRules[i](text, errorStrings[i]);
          else checkResult = validationRules[i](text);
        } else checkResult = validationRules[i](text);
        if (!checkResult.success) {
          result.push(checkResult);
          if (checkResult.error) {
            //@ts-ignore
            errorString.push(
              [checkResult.error].toString() || checkResult.error
            );
          }
        }
      }
    } else {
      checkResult = {
        success: true,
      };
      result.push(checkResult);
    }
    setError(errorString.toString());
    if (!_.isUndefined(onValidate)) {
      if (result.length === 0) {
        onValidate(true, text);
      } else {
        onValidate(false, text);
      }
    }
  };

  return {
    checkValue,
  };
};
