import React from 'react';
import './message-bots-default-setting.scss';
import { ZoButton, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { MessageBotSettingContainer } from '../message-bot-setting-container';
import { useMessageBotsDefaultSettings } from './hooks/use-message-bots-default-settings';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  ComparisonOperators,
  DefaultBotSettingsOptionInfo,
} from '@zonofi/seller-rtk-store';
import { CSS } from '@dnd-kit/utilities';
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';

const DraggableMenuItem = ({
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
    transform: CSS.Transform.toString(transform),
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
        User Menu
      </div>
      <div className="message-bots-default-setting-body-menu-item-inputs">
        <ZoSelect
          onSelectValue={(val) => {
            handleUpdateLogicalCondition(val);
          }}
          options={Object.entries(ComparisonOperators)?.map(([key, value]) => ({
            label: key,
            value: value,
          }))}
          placeholder=""
          value={item?.comparisonOperator}
          renderValue={(selected) => {
            const label = Object.entries(ComparisonOperators)?.find(
              ([key, value]) => value === selected
            )?.[0];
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
        <img
          src={SHARED_SVGS.DeleteIconRed}
          width={22}
          height={22}
          onClick={onRemove}
          alt="Delete"
          className="message-bots-default-setting-body-menu-item-delete"
        />
      </div>
    </div>
  );
};
export const MessageBotsDefaultSetting: React.FC = () => {
  const navigate = useNavigate();
  const {
    settingsOptions,
    handleDragEnd,
    enableSettings,
    handleEnableSettings,
    logicalOperator,
    handleLogicalOperatorChange,
    handleAddCondition,
    botName,
    setBotName,
    handleRemoveCondition,
    handleUpdateComparisonOperator,
    handleUpdateValue,
    onSaveChanges,
    updateBotDetailsAPIResponse,
  } = useMessageBotsDefaultSettings();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <div className="message-bots-default-setting primary-font-regular">
      <div className="message-bots-default-setting-header">
        <div
          className="message-bots-default-setting-header-title"
          onClick={() => {
            navigate(ALL_ROUTES.MESSAGE_BOTS.path);
          }}
        >
          <img src={SHARED_SVGS.LeftArrowIcon} />
          <span className="primary-font-semibold seller-font-size-sub-heading">
            Bot Settings
          </span>
        </div>
        <div className="message-bots-default-setting-header-btns">
          <ZoButton
            onClick={() => {
              navigate(ALL_ROUTES.MESSAGE_BOTS.path);
            }}
            label={'Cancel'}
            variant="secondary"
            disabled={updateBotDetailsAPIResponse?.isLoading}
          />
          <ZoButton
            onClick={onSaveChanges}
            isLoading={updateBotDetailsAPIResponse?.isLoading}
            disabled={updateBotDetailsAPIResponse?.isLoading}
            label={'Save'}
          />
        </div>
      </div>
      <div className="message-bots-default-setting-body">
        <div className="message-bots-default-setting-body-container">
          <MessageBotSettingContainer
            title="Bot Name"
            description="What will be your bot name"
          >
            <ZoInputText
              name="bot-name"
              placeholder="Custom Bot"
              onBlur={() => {}}
              inputFieldProps={{
                value: botName,
                onChange: (e) => setBotName(e.target.value),
              }}
              value={botName}
            />
          </MessageBotSettingContainer>
          <MessageBotSettingContainer
            title="Start Bot Condition"
            description="Enter the text for your message in the language that you’ve selected."
            showSwitchButton={true}
            switchButtonCurrentState={enableSettings}
            onToggleSwitchButton={handleEnableSettings}
            handleLogicalOperatorChange={handleLogicalOperatorChange}
            showLogicalConditionDropdown={true}
            currentLogicalCondition={logicalOperator}
          >
            <div className="settings-wrapper">
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={settingsOptions}
                  strategy={verticalListSortingStrategy}
                >
                  {settingsOptions?.map((item, index) => (
                    <DraggableMenuItem
                      key={index}
                      item={item}
                      onRemove={() => {
                        handleRemoveCondition(item.id);
                      }}
                      handleUpdateLogicalCondition={(condition) =>
                        handleUpdateComparisonOperator(
                          item.id,
                          condition as any
                        )
                      }
                      handleUpdateValue={(value) =>
                        handleUpdateValue(item.id, value)
                      }
                    />
                  ))}
                </SortableContext>
              </DndContext>
              <ZoButton
                onClick={handleAddCondition}
                label={'Add Condition'}
                variant="secondary"
                startIcon={<img src={SHARED_SVGS.AddCircleBlueIcon} alt="" />}
                className="message-bots-default-setting-body-add-condition-btn"
              />
            </div>
          </MessageBotSettingContainer>
        </div>
      </div>
    </div>
  );
};
