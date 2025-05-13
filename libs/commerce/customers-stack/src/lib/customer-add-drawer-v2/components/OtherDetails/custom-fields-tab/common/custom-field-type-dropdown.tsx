import { ZoSelect } from '@zonofi/zo-components';
import React from 'react';
import { AttributeOptionValue } from '../../../../types';

interface CustomFieldTypeDropdownProps {
  id: string;
  value: string;
  displayName: string;
  description: string;
  options: {
    optionId: string;
    optionValue: string;
    isSelected: boolean;
  }[];
  updateCustomFieldValue: (
    id: string,
    value: string | AttributeOptionValue[]
  ) => void;
}

export const CustomFieldTypeDropdown: React.FC<
  CustomFieldTypeDropdownProps
> = ({
  id,
  value,
  displayName,
  description,
  options,
  updateCustomFieldValue,
}) => {
  return (
    <ZoSelect
      options={options.map(
        (item: {
          optionId: string;
          optionValue: string;
          isSelected: boolean;
        }) => {
          return {
            label: item?.optionValue || '',
            value: item?.optionValue || '',
          };
        }
      )}
      value={value}
      onSelectValue={(val) => {
        updateCustomFieldValue(id, val);
      }}
      placeholder={'Select'}
      title={displayName}
    />
  );
};
