import React from 'react';
import {
  FieldSeperator,
  FieldTimeFormat,
  FieldValidationRules,
} from '../fields';
import { CustomFieldsForm } from '../interface';

interface FieldTypeTimeProps {
  customFieldsFormData: CustomFieldsForm;
  updateFieldProps: (key: string, value: any) => void;
}

export const FieldTypeTime: React.FC<FieldTypeTimeProps> = ({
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
      <FieldSeperator />
      <FieldTimeFormat
        customFieldsFormData={customFieldsFormData}
        updateFieldProps={updateFieldProps}
      />
    </div>
  );
};
