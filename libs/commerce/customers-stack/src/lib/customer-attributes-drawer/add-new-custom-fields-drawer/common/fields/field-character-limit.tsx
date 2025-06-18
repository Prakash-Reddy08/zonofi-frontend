import { ZoInputText, ZoSwitch } from '@zonofi/zo-components';
import React from 'react';
import { CustomFieldsForm } from '../interface';

interface FieldCharacterLimitProps {
  customFieldsFormData: CustomFieldsForm;
  updateFieldProps: (key: string, value: any) => void;
}

export const FieldCharacterLimit: React.FC<FieldCharacterLimitProps> = ({
  customFieldsFormData,
  updateFieldProps,
}) => {
  return (
    <div className="field-character-limit">
      <div className="field-character-limit-toggle">
        <ZoSwitch
          checked={customFieldsFormData.fieldProps.isCharacterLimit}
          onClick={() => {
            updateFieldProps(
              'isCharacterLimit',
              !customFieldsFormData.fieldProps.isCharacterLimit
            );
          }}
        />
        <span className="field-character-limit-toggle-text">
          Character Limit
        </span>
      </div>
      {customFieldsFormData.fieldProps.isCharacterLimit && (
        <div className="field-character-limit-inputs">
          <ZoInputText
            name=""
            onBlur={() => {}}
            placeholder="Min"
            value={customFieldsFormData.fieldProps.minLength}
            inputFieldProps={{
              name: 'minLength',
              onChange: (e) => {
                const value = e.target.value.replace(/[^0-9\s]/g, '');
                updateFieldProps('minLength', value);
              },
            }}
          />
          <ZoInputText
            name=""
            onBlur={() => {}}
            placeholder="Max"
            value={customFieldsFormData.fieldProps.maxLength}
            inputFieldProps={{
              name: 'maxLength',
              onChange: (e) => {
                const value = e.target.value.replace(/[^0-9\s]/g, '');
                updateFieldProps('maxLength', value);
              },
            }}
          />
        </div>
      )}
    </div>
  );
};
