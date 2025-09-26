import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import {
  ComparisonOperators,
  DefaultBotSettingsOptionInfo,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText, ZoSelect } from '@zonofi/zo-components';

export const BotDraggableMenuItem = ({
  item,
  onRemove,
  handleUpdateLogicalCondition,
  handleUpdateValue,
}: {
  item: DefaultBotSettingsOptionInfo;
  onRemove: () => void;
  handleUpdateLogicalCondition: (condition: string) => void;
  handleUpdateValue: (value: string) => void;
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="message-bots-default-setting-body-menu-item"
    >
      <SHARED_SVGS.DragHandle
        {...attributes}
        {...listeners}
        className={`message-bots-default-setting-body-menu-item-drag ${
          isDragging ? 'dragging' : ''
        }`}
      />
      <div className="message-bots-default-setting-body-menu-item-text primary-font-regular">
        User Message
      </div>
      <div className="message-bots-default-setting-body-menu-item-inputs">
        <ZoSelect
          onSelectValue={(val) => {
            handleUpdateLogicalCondition(val);
          }}
          options={Object.values(ComparisonOperators)?.map((value) => ({
            label: value,
            value: value,
          }))}
          placeholder=""
          value={item?.comparisonOperator}
          renderValue={(selected) => {
            const label = Object.entries(ComparisonOperators).find(
              ([key, value]) => value === selected
            )?.[1];
            return (
              <span className="primary-font-regular seller-font-size-medium">
                {label}
              </span>
            );
          }}
          customZoContainerStyle={{
            flex: 1,
          }}
        />
        <ZoInputText
          name="menu-option-text"
          onBlur={(e) => {}}
          inputFieldProps={{
            value: item?.value,
            onChange: (e) => {
              handleUpdateValue(e.target.value);
            },
          }}
          customZoInputContainerStyle={{
            flex: 1,
          }}
        />
      </div>
      <div>
        <SHARED_SVGS.DeleteIcon
          width={22}
          height={22}
          onClick={onRemove}
          color="#DD360C"
          className="message-bots-default-setting-body-menu-item-delete"
        />
      </div>
    </div>
  );
};
