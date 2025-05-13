import React from 'react';
import {
  FieldDropdownOptions,
  FieldSeperator,
  FieldValidationRules,
} from '../fields';
import { CustomFieldsForm } from '../interface';
import { DragEndEvent } from '@dnd-kit/core';

interface FieldTypeDropdownProps {
  customFieldsFormData: CustomFieldsForm;
  updateFieldProps: (key: string, value: any) => void;
  handleDragEnd: (event: DragEndEvent) => void;
  handleAddOption: () => void;
  handleEditOption: (index: number, value: string) => void;
  handleDeleteOption: (indexToDelete: number) => void;
  handleClearAllOptions: () => void;
}

export const FieldTypeDropdown: React.FC<FieldTypeDropdownProps> = ({
  customFieldsFormData,
  updateFieldProps,
  handleDragEnd,
  handleAddOption,
  handleEditOption,
  handleDeleteOption,
  handleClearAllOptions,
}) => {
  return (
    <div className="add-new-custom-fields-drawer-body-fieldtype-container">
      <FieldDropdownOptions
        customFieldsFormData={customFieldsFormData}
        updateFieldProps={updateFieldProps}
        handleDragEnd={handleDragEnd}
        handleAddOption={handleAddOption}
        handleEditOption={handleEditOption}
        handleDeleteOption={handleDeleteOption}
        handleClearAllOptions={handleClearAllOptions}
      />
      <FieldSeperator />
      <FieldValidationRules
        customFieldsFormData={customFieldsFormData}
        updateFieldProps={updateFieldProps}
      />
    </div>
  );
};
