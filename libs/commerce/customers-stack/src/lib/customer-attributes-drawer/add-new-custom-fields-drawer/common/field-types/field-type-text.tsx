import React from 'react';
import {
  FieldCharacterLimit,
  FieldInputType,
  FieldSeperator,
  FieldValidationRules,
} from '../fields';
import { CustomFieldsForm, CustomFieldsFormErrors } from '../interface';

interface FieldTypeTextProps {
  customFieldsFormData: CustomFieldsForm;
  updateFieldProps: (key: string, value: any) => void;
  customFieldsFormErrors: CustomFieldsFormErrors;
}

export const FieldTypeText: React.FC<FieldTypeTextProps> = ({
  customFieldsFormData,
  updateFieldProps,
  customFieldsFormErrors,
}) => {
  return (
    <div className="add-new-custom-fields-drawer-body-fieldtype-container">
      <FieldSeperator />
      <FieldValidationRules
        customFieldsFormData={customFieldsFormData}
        updateFieldProps={updateFieldProps}
      />
      <FieldSeperator color="#f0f0f0" />
      <FieldInputType
        customFieldsFormData={customFieldsFormData}
        updateFieldProps={updateFieldProps}
        customFieldsFormErrors={customFieldsFormErrors}
      />
      <FieldCharacterLimit
        customFieldsFormData={customFieldsFormData}
        updateFieldProps={updateFieldProps}
      />
    </div>
  );
};
