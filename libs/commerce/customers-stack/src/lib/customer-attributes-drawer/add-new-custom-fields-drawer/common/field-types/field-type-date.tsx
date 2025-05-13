import React from 'react';
import {
  FieldDateRange,
  FieldSeperator,
  FieldValidationRules,
} from '../fields';
import { CustomFieldsForm } from '../interface';

interface FieldTypeDateProps {
  customFieldsFormData: CustomFieldsForm;
  updateFieldProps: (key: string, value: any) => void;
}

export const FieldTypeDate: React.FC<FieldTypeDateProps> = ({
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
      <FieldDateRange
        customFieldsFormData={customFieldsFormData}
        updateFieldProps={updateFieldProps}
      />
    </div>
  );
};
