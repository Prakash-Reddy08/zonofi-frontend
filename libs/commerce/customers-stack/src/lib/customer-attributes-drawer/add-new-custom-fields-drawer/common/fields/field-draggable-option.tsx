import React from 'react';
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
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

import { CSS } from '@dnd-kit/utilities';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText } from '@zonofi/zo-components';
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

interface FieldDraggableOptionProps {
  id: string;
  content: string;
  index: number;
  handleEditOption: (index: number, value: string) => void;
  handleDeleteOption: (indexToDelete: number) => void;
}

export const FieldDraggableOption: React.FC<FieldDraggableOptionProps> = ({
  id,
  content,
  index,
  handleEditOption,
  handleDeleteOption,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="field-draggable-option">
      {/* Drag handle (icon) */}
      <span
        {...listeners}
        {...attributes}
        style={{
          cursor: 'grab',
          marginRight: 10,
          userSelect: 'none',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <CustomSvg
          svg={SHARED_SVGS.DragHandle}
          height={16}
          width={16}
          colors={{
            fill: '#000000',
          }}
        />
      </span>

      <ZoInputText
        name=""
        onBlur={() => {}}
        value={content}
        inputFieldProps={{
          onChange: (e) => {
            const value = e.target.value;
            handleEditOption(index, value);
          },
        }}
      />
      <img
        src={SHARED_SVGS.CloseIconNew}
        alt=""
        className="field-draggale-option-close"
        onClick={() => handleDeleteOption(index)}
      />
    </div>
  );
};
