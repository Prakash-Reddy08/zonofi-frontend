import { SHARED_SVGS } from '@zonofi/shared';
import { ZoDatePicker } from '@zonofi/zo-components';
import React from 'react';
import { AttributeOptionValue } from '../../../../types';
import dayjs from 'dayjs';

interface CustomFieldTypeDateProps {
  id: string;
  isRequired: boolean;
  value: string;
  displayName: string;
  updateCustomFieldValue: (
    id: string,
    value: string | AttributeOptionValue[]
  ) => void;
}

export const CustomFieldTypeDate: React.FC<CustomFieldTypeDateProps> = ({
  id,
  isRequired,
  value,
  displayName,
  updateCustomFieldValue,
}) => {
  return (
    <div className="custom-field-type-date">
      <ZoDatePicker
        label={''}
        onChange={(val) => {
          updateCustomFieldValue(id, dayjs(val).format('YYYY-MM-DD'));
        }}
        isRequired={isRequired}
        title={displayName}
        value={value}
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
