import { SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText, ZoTooltip } from '@zonofi/zo-components';
import React from 'react';
import { AttributeOptionValue } from '../../../../types';

interface CustomFieldTypeTextProps {
  id: string;
  isRequired: boolean;
  value: string;
  displayName: string;
  description: string;
  pattern: string;
  minLength?: number;
  maxLength?: number;
  updateCustomFieldValue: (
    id: string,
    value: string | AttributeOptionValue[]
  ) => void;
}

export const CustomFieldTypeText: React.FC<CustomFieldTypeTextProps> = ({
  id,
  isRequired,
  value,
  description,
  displayName,
  updateCustomFieldValue,
  pattern,
  minLength,
  maxLength,
}) => {
  return (
    <ZoInputText
      name=""
      onBlur={() => {}}
      title={displayName}
      value={value}
      customZoInputContinaerTitle={{
        fontSize: '12px',
      }}
      inputFieldProps={{
        onChange: (e) => {
          const value = e.target.value;
          updateCustomFieldValue(id, value);
        },
      }}
      required={isRequired}
      showIcon={description !== '' || description !== undefined}
      helperText={description && description}
      placeholder="Enter"
    />
  );
};
