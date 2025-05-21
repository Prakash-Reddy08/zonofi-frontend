import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import {
  CustomFieldsForm,
  CustomFieldsFormErrors,
  InputTypeEnum,
} from '../interface';
import { ZoInputText } from '@zonofi/zo-components';
import { isEmpty } from 'lodash';

interface FieldInputTypeProps {
  customFieldsFormData: CustomFieldsForm;
  customFieldsFormErrors: CustomFieldsFormErrors;
  updateFieldProps: (key: string, value: any) => void;
}

export const FieldInputType: React.FC<FieldInputTypeProps> = ({
  customFieldsFormData,
  customFieldsFormErrors,
  updateFieldProps,
}) => {
  return (
    <div className="field-input-type">
      <span className="field-input-type-heading primary-font-semibold">
        Input Type <span className="sub-text">{'(Validation Rules)'}</span>
        <span>*</span>
      </span>
      <div className="field-input-type-item">
        <img
          src={
            customFieldsFormData.fieldProps.inputType ===
            InputTypeEnum.ALPHABETIC
              ? SHARED_SVGS.RadioSelected
              : SHARED_SVGS.RadioUnselected
          }
          alt=""
          className="field-input-type-item-radio"
          onClick={() =>
            updateFieldProps('inputType', InputTypeEnum.ALPHABETIC)
          }
        />
        <span className="field-input-type-item-text">
          Alphabetic <span>{`(Ex: A-Z, a-z)`}</span>
        </span>
      </div>
      <div className="field-input-type-item">
        <img
          src={
            customFieldsFormData.fieldProps.inputType ===
            InputTypeEnum.ALPHANUMERIC
              ? SHARED_SVGS.RadioSelected
              : SHARED_SVGS.RadioUnselected
          }
          alt=""
          className="field-input-type-item-radio"
          onClick={() =>
            updateFieldProps('inputType', InputTypeEnum.ALPHANUMERIC)
          }
        />
        <span className="field-input-type-item-text">
          Alphanumeric <span>{`(Ex: A-Z, a-z, 0-9)`}</span>
        </span>
      </div>
      <div className="field-input-type-item">
        <img
          src={
            customFieldsFormData.fieldProps.inputType === InputTypeEnum.TEXTBOX
              ? SHARED_SVGS.RadioSelected
              : SHARED_SVGS.RadioUnselected
          }
          alt=""
          className="field-input-type-item-radio"
          onClick={() => updateFieldProps('inputType', InputTypeEnum.TEXTBOX)}
        />
        <span className="field-input-type-item-text">Textbox</span>
      </div>
      {customFieldsFormErrors?.fieldProps?.inputType?.isError &&
        !customFieldsFormData.fieldProps.inputType && (
          <div className="field-input-type-error">
            <img
              src={SHARED_SVGS.Danger}
              alt=""
              className="field-input-type-error-icon"
            />
            <span className="field-input-type-error-text">
              Input type is required
            </span>
          </div>
        )}
      {customFieldsFormData.fieldProps.inputType === InputTypeEnum.TEXTBOX && (
        <ZoInputText
          name=""
          onBlur={() => {}}
          value={customFieldsFormData.fieldProps.pattern}
          customZoInputContainerStyle={{
            width: '150px',
            paddingLeft: '28px',
          }}
          error={
            isEmpty(customFieldsFormData.fieldProps.pattern) &&
            customFieldsFormErrors.fieldProps?.pattern?.isError
          }
          showIcon={
            isEmpty(customFieldsFormData.fieldProps.pattern) &&
            customFieldsFormErrors.fieldProps?.pattern?.isError
          }
          helperText={
            isEmpty(customFieldsFormData.fieldProps.pattern)
              ? customFieldsFormErrors.fieldProps?.pattern?.errorMsg
              : ''
          }
          inputFieldProps={{
            onChange: (e) => {
              const value = e.target.value;
              updateFieldProps('pattern', value);
            },
          }}
        />
      )}
    </div>
  );
};
