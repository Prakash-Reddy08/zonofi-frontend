import { ZoInputText } from '@zonofi/zo-components';
import React from 'react';
import { CustomFieldsForm } from '../interface';

interface FieldMinmaxInputsProps {
  customFieldsFormData: CustomFieldsForm;
  updateFieldProps: (key: string, value: any) => void;
}

export const FieldMinmaxInputs: React.FC<FieldMinmaxInputsProps> = ({
  customFieldsFormData,
  updateFieldProps,
}) => {
  return (
    <div className="field-minmax-inputs">
      <ZoInputText
        name=""
        title="Min Value"
        placeholder="Enter"
        value={customFieldsFormData.fieldProps.minValue}
        onBlur={() => {}}
        inputFieldProps={{
          name: 'minValue',
          value: customFieldsFormData.fieldProps.minValue,
          onChange: (e) => {
            const value = e.target.value.replace(/\D/g, '');
            updateFieldProps('minValue', value);
          },
        }}
      />
      <ZoInputText
        name=""
        title="Max Value"
        placeholder="Enter"
        value={customFieldsFormData.fieldProps.maxValue}
        onBlur={() => {}}
        inputFieldProps={{
          name: 'maxValue',
          value: customFieldsFormData.fieldProps.maxValue,
          onChange: (e) => {
            const value = e.target.value.replace(/\D/g, '');
            updateFieldProps('maxValue', value);
          },
        }}
      />
    </div>
  );
};
