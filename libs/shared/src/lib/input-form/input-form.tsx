import React, { Fragment } from 'react';
import { FormValue, Inputs } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import { FloatingLabelInput } from '@zonofi/zono-money-design-system';
interface InputFormProps {
  inputs: Inputs[];
  onValuesChanged(values: FormValue[]): void;
  values: FormValue[];
}

export const InputForm: React.FC<InputFormProps> = ({
  inputs,
  onValuesChanged,
  values,
}) => {
  const updateValue = (isValid: boolean, value: any, key?: string) => {
    const formValues = values;
    if (key) {
      const index = formValues.findIndex((value1) => value1.key === key);
      formValues[index].value = value;
      formValues[index].isValid = isValid;
      onValuesChanged(formValues);
    }
  };

  const getValue = (key: string) => {
    const index = values.findIndex((value) => value.key === key);
    return values[index].value;
  };
  const InputComponents = inputs.map((value) => {
    return (
      <FloatingLabelInput
        key={`${value}-${Math.random() * 100}`}
        label={value.label}
        initialValue={
          value.key
            ? getValue(value.key)
            : value.initialValue
            ? value.initialValue
            : ''
        }
        outlineColor={value.outlineColor}
        onValidate={(isValid: boolean, result: any) => {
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
        maskType={value.maskType}
        keyboardType={value.inputKeyBoardType}
        maxLength={value.maxLength}
        disabled={value.disabled ? value.disabled : false}
        autoCapitalize={value.autoCapitalized}
        pasteDisabled={value.pasteDisabled}
        backgroundColor={value.backgroundColor}
        cursorHidden={value.cursorHidden}
      />
    );
  });

  return <Fragment>{InputComponents}</Fragment>;
};
