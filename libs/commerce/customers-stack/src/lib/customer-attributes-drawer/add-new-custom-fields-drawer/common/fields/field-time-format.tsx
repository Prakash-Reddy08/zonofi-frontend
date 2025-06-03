import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import { CustomFieldsForm, TimeFormatEnum } from '../interface';

interface FieldTimeProps {
  customFieldsFormData: CustomFieldsForm;
  updateFieldProps: (key: string, value: any) => void;
}

export const FieldTimeFormat: React.FC<FieldTimeProps> = ({
  customFieldsFormData,
  updateFieldProps,
}) => {
  return (
    <div className="field-time-format">
      <span className="field-time-format-heading primary-font-semibold">
        Time Format
      </span>
      <div className="field-time-format-body">
        <div className="field-time-format-body-item">
          <img
            src={
              customFieldsFormData.fieldProps.timeFormat ===
              TimeFormatEnum.TWELVE_HOUR
                ? SHARED_SVGS.RadioSelected
                : SHARED_SVGS.RadioUnselected
            }
            alt=""
            className="field-time-format-body-item-radio"
            onClick={() =>
              updateFieldProps('timeFormat', TimeFormatEnum.TWELVE_HOUR)
            }
          />
          <span className="field-time-format-body-item-text">AM/PM</span>
        </div>
        <div className="field-time-format-body-item">
          <img
            src={
              customFieldsFormData.fieldProps.timeFormat ===
              TimeFormatEnum.TWENTY_FOUR_HOUR
                ? SHARED_SVGS.RadioSelected
                : SHARED_SVGS.RadioUnselected
            }
            alt=""
            className="field-time-format-body-item-radio"
            onClick={() =>
              updateFieldProps('timeFormat', TimeFormatEnum.TWENTY_FOUR_HOUR)
            }
          />
          <span className="field-time-format-body-item-text">24 hrs</span>
        </div>
      </div>
    </div>
  );
};
