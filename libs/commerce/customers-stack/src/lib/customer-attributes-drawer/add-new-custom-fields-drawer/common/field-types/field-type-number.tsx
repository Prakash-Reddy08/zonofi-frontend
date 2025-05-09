import React from 'react';
import {
  FieldMinmaxInputs,
  FieldSeperator,
  FieldValidationRules,
} from '../fields';
import { CustomFieldsForm } from '../interface';

interface FieldTypeNumberProps {
  customFieldsFormData: CustomFieldsForm;
  updateFieldProps: (key: string, value: any) => void;
}

export const FieldTypeNumber: React.FC<FieldTypeNumberProps> = ({
  customFieldsFormData,
  updateFieldProps,
}) => {
  return (
    <div className="add-new-custom-fields-drawer-body-fieldtype-container">
      <FieldSeperator />
      <FieldValidationRules
        customFieldsFormData={customFieldsFormData}
        updateFieldProps={updateFieldProps}
      />
      <FieldSeperator color="#f0f0f0" />
      <FieldMinmaxInputs
        customFieldsFormData={customFieldsFormData}
        updateFieldProps={updateFieldProps}
      />
    </div>
  );
};
