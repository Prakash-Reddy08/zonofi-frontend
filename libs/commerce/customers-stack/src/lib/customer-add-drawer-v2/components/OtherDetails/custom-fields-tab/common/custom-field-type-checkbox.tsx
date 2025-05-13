import { SHARED_SVGS } from '@zonofi/shared';
import React, { useState } from 'react';
import { AttributeOptionValue, CustomerAttribute } from '../../../../types';
import { string } from 'prop-types';

interface CustomFieldTypeCheckboxProps {
  id: string;
  isRequired: boolean;
  value: AttributeOptionValue[];
  displayName: string;
  description: string;
  updateCustomFieldValue: (
    id: string,
    value: string | AttributeOptionValue[]
  ) => void;
  customFields: CustomerAttribute[];
}

export const CustomFieldTypeCheckbox: React.FC<
  CustomFieldTypeCheckboxProps
> = ({
  id,
  isRequired,
  value,
  displayName,
  description,
  updateCustomFieldValue,
  customFields,
}) => {
  const onCustomFieldCheckboxClick = (index: number) => {
    const updatedValues = [...value];
    updatedValues[index] = {
      ...updatedValues[index],
      isSelected: !updatedValues[index].isSelected,
    };
    console.log('updatedValues: ', updatedValues);
    updateCustomFieldValue(id, updatedValues);
  };
  return (
    <div className="custom-fields-tab-form-body-checkbox-section">
      <span className="section-header">
        {displayName}
        <span>{isRequired && '*'}</span>
      </span>
      <div className="section-body">
        {value.map((item: AttributeOptionValue, index) => {
          return (
            <div className="section-body-item">
              <img
                src={
                  item.isSelected
                    ? SHARED_SVGS.CheckedCheckboxNew
                    : SHARED_SVGS.DefaultCheckboxNew
                }
                alt=""
                className="section-body-item-checkbox"
                onClick={() => {
                  onCustomFieldCheckboxClick(index);
                }}
              />
              <span className="section-body-item-text">
                {item.textOptionValue}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
