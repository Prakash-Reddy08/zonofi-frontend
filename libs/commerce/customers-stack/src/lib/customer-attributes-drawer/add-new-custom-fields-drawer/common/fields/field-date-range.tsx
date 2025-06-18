import React from 'react';
import { CustomFieldsForm } from '../interface';
import { ZoDatePicker } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import dayjs from 'dayjs';

interface FieldDateRangeProps {
  customFieldsFormData: CustomFieldsForm;
  updateFieldProps: (key: string, value: any) => void;
}
export const FieldDateRange: React.FC<FieldDateRangeProps> = ({
  customFieldsFormData,
  updateFieldProps,
}) => {
  return (
    <div className="field-date-range">
      <ZoDatePicker
        label={''}
        onChange={(val) => {
          updateFieldProps('startDate', val);
        }}
        title="Start Date"
        value={customFieldsFormData?.fieldProps.startDate}
        endAdornment={
          <img
            src={SHARED_SVGS.CalendarIcon}
            className="field-date-range-calendar"
          />
        }
      />
      <ZoDatePicker
        label={''}
        onChange={(val) => {
          updateFieldProps('endDate', val);
        }}
        title="End Date"
        value={customFieldsFormData?.fieldProps?.endDate}
        endAdornment={
          <img
            src={SHARED_SVGS.CalendarIcon}
            className="field-date-range-calendar"
          />
        }
      />
    </div>
  );
};
