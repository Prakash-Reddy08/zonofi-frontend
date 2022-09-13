import React, { Fragment, useEffect, useState } from 'react';
import { FormValue, Inputs } from '@zonofi/helpers';
import { FloatingLabelInput } from '../floating-label-input/floating-label-input';
import _ from 'lodash';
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
          isValid: _.isEmpty(value.validationRules),
        });
      }
    });
    return formValues;
  };

  const [values, setValues] = useState<FormValue[]>(defaultFormValues());

  const updateValue = (isValid: boolean, value: any, key?: string) => {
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
        key={`${value}-${Math.random() * 100}`}
        label={value.label}
        initialValue={value.initialValue ? value.initialValue : ''}
        outlineColor={value.outlineColor}
        onValidate={(isValid, result) => {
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
        calendarInput={value.calendarInput}
      />
    );
  });

  return <Fragment>{InputComponents}</Fragment>;
};
