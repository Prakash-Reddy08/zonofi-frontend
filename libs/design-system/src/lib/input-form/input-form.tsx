import React, { useState } from 'react';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { FormValue, Inputs } from '@zonofi/helpers';
import { FloatingLabelInput } from '../floating-label-input/floating-label-input';

interface InputFormProps {
  inputs: Inputs[];
  onValuesChanged(values: FormValue[]): void;
}

export const InputForm: React.FC<InputFormProps> = ({
  inputs,
  onValuesChanged,
}) => {
  const defaultFormValues = () => {
    const formValues: FormValue[] = [];
    inputs.forEach((value) => {
      if (value.key) {
        formValues.push({
          key: value.key,
          value: undefined,
          //@ts-ignore
          isValid: value.validationRules?.length > 0 ? false : true,
        });
      }
    });
    return formValues;
  };

  const [values, setValues] = useState<FormValue[]>(defaultFormValues());

  const updateValue = (isValid: boolean, value: any, key: string) => {
    const formValues = values;
    if (key) {
      const index = formValues.findIndex((value1) => value1.key === key);
      formValues[index].value = value;
      formValues[index].isValid = isValid;
      setValues(formValues);
      onValuesChanged(formValues);
    }
  };

  const InputComponents = inputs.map((value) => {
    return (
      <FloatingLabelInput
        label={value.label}
        initialValue={value.initialValue ? value.initialValue : ''}
        outlineColor={value.outlineColor}
        onValidate={(isValid, result) => {
          //@ts-ignore
          updateValue(isValid, result, value.key);
        }}
        validationRules={value.validationRules ? value.validationRules : []}
        prefixText={value.prefixText}
        mask={
          value.mask
            ? {
                mask: value.mask,
              }
            : undefined
        }
        keyboardType={value.inputKeyBoardType}
        maxLength={value.maxLength}
        disabled={value.disabled ? value.disabled : false}
        autoCapitalize={value.autoCapitalized}
        pasteDisabled={value.pasteDisabled}
      />
    );
  });

  return (
    <KeyboardAwareScrollView extraScrollHeight={hp(30)} enableOnAndroid={true}>
      {InputComponents}
    </KeyboardAwareScrollView>
  );
};
