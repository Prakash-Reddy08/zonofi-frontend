import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import { CustomFieldsForm } from '../interface';

interface FieldValidationRulesProps {
  customFieldsFormData: CustomFieldsForm;
  updateFieldProps: (key: string, value: any) => void;
}
export const FieldValidationRules: React.FC<FieldValidationRulesProps> = ({
  customFieldsFormData,
  updateFieldProps,
}) => {
  return (
    <div className="field-validation-rules">
      <div className="field-validation-rules-header">
        <span className="field-validation-rules-header-heading primary-font-semibold">
          Validation Rules
        </span>
      </div>
      {/* <div className="field-validation-rules-body">
        <div className="field-validation-rules-body-required">
          <img
            src={
              customFieldsFormData.fieldProps.isRequired
                ? SHARED_SVGS.CheckedCheckboxNew
                : SHARED_SVGS.DefaultCheckboxNew
            }
            alt=""
            className="field-validation-rules-body-required-checkbox"
            onClick={() =>
              updateFieldProps(
                'isRequired',
                !customFieldsFormData.fieldProps.isRequired
              )
            }
          />
          <span className="field-validation-rules-body-required-text">
            Is this field required?
          </span>
        </div>
      </div> */}
    </div>
  );
};
