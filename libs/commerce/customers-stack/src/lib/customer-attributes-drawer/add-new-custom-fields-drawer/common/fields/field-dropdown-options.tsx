import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { FieldDraggableOption } from './field-draggable-option';
import { SHARED_SVGS } from '@zonofi/shared';
import { CustomFieldsForm } from '../interface';

interface Item {
  id: string;
  content: string;
}

const initialItems: Item[] = [
  { id: '1', content: 'Item One' },
  { id: '2', content: 'Item Two' },
  { id: '3', content: 'Item Three' },
];

interface FieldDropdownOptionsProps {
  customFieldsFormData: CustomFieldsForm;
  updateFieldProps: (key: string, value: any) => void;
  handleDragEnd: (event: DragEndEvent) => void;
  handleAddOption: () => void;
  handleEditOption: (index: number, value: string) => void;
  handleDeleteOption: (indexToDelete: number) => void;
  handleClearAllOptions: () => void;
}

export const FieldDropdownOptions: React.FC<FieldDropdownOptionsProps> = ({
  customFieldsFormData,
  updateFieldProps,
  handleDragEnd,
  handleAddOption,
  handleEditOption,
  handleDeleteOption,
  handleClearAllOptions,
}) => {
  const items = customFieldsFormData.fieldProps.dropdownOptions || [];

  const sensors = useSensors(useSensor(PointerSensor));

  return (
    <div className="field-dropdown-options primary-font-regular">
      <span className="field-dropdown-options-header primary-font-semibold">{`Dropdown Options(${items.length})`}</span>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={items.map((item) => item.id)}
          strategy={verticalListSortingStrategy}
        >
          {items.map((item, index) => (
            <FieldDraggableOption
              key={item.id}
              id={item.id}
              content={item.content}
              index={index}
              handleEditOption={handleEditOption}
              handleDeleteOption={handleDeleteOption}
            />
          ))}
        </SortableContext>
      </DndContext>
      <div className="field-dropdown-options-buttons">
        <div className="add-options-btn" onClick={() => handleAddOption()}>
          <img
            src={SHARED_SVGS.AddBlueIcon}
            alt=""
            className="add-options-btn-icon"
          />
          <span className="add-options-btn-text primary-font-semibold">
            Add Option
          </span>
        </div>
        <div
          className="clear-options-btn"
          onClick={() => handleClearAllOptions()}
        >
          <img
            src={SHARED_SVGS.DeleteIconRed}
            alt=""
            className="clear-options-btn-icon"
          />
          <span className="clear-options-btn-text primary-font-semibold">
            Clear All
          </span>
        </div>
      </div>
    </div>
  );
};
