import React from 'react';
import './message-bots-default-setting.scss';
import {
  DrawerWrapperNew,
  ZoButton,
  ZoCustomerDetails,
  ZoDatePicker,
  ZoInputText,
  ZoSelect,
  ZoTimePicker,
} from '@zonofi/zo-components';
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
  DefaultBotOperatorEnum,
  DefaultBotSettingsOptionInfo,
  RateUnit,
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
import { AudienceContainer } from './audience-container';
import { AssignSegmentsAndRoutes } from '@zonofi/seller-design-system';
import { DynamicSegments } from './dynamic-segments';
import { CustomerSelection } from './customers-selection';
import { capitalize } from 'lodash';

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
    enableRecurrence,
    enableScheduling,
    toggleRecurrence,
    toggleScheduling,
    scheduleData,
    handleScheduleChange,
    recurringData,
    handleRecurringChange,
    enableAudience,
    setEnableAudience,
    openModal,
    setOpenModal,
    setSelectedSegments,
    selectedSegments,
    handleRemoveSegment,
    selectedDynamicSegments,
    setSelectedDynamicSegments,
    setAudienceOperator,
    audienceOperator,
    selectedCustomers,
    setSelectedCustomers,
    handleRemoveCustomer,
  } = useMessageBotsDefaultSettings();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <>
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
              description="What will be your bot name?"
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
            <MessageBotSettingContainer
              title="Audience"
              description="Target selected audience"
              showSwitchButton={true}
              switchButtonCurrentState={enableAudience}
              onToggleSwitchButton={(val) => setEnableAudience(val)}
            >
              {enableAudience ? (
                <div className="message-bots-default-setting-body-audience-contents">
                  <AudienceContainer
                    icon={SHARED_SVGS.Filter}
                    onAdd={() => {
                      setOpenModal({
                        type: 'segments',
                        isOpen: true,
                      });
                    }}
                    hideClear={selectedSegments.length === 0}
                    onClear={() => {
                      setSelectedSegments([]);
                    }}
                  >
                    {selectedSegments.length > 0 ? (
                      <div className="message-bots-default-setting-body-audience-tags">
                        {selectedSegments.map((item, index) => (
                          <div
                            className="message-bots-default-setting-body-audience-tag primary-font-regular"
                            key={item.id || index}
                          >
                            {item.name}
                            <img
                              src={SHARED_SVGS.CloseIconSmallGrey}
                              alt=""
                              onClick={() => handleRemoveSegment(item.id)}
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="empty-audience-state primary-font-regular seller-font-regular">
                        <img
                          src={SHARED_SVGS.InfoIcon}
                          alt=""
                          width={16}
                          height={16}
                        />{' '}
                        No segments added
                      </div>
                    )}
                  </AudienceContainer>
                  <div className="operator-section">
                    <div className="divider" />
                    <ZoSelect
                      options={Object.values(DefaultBotOperatorEnum).map(
                        (item) => ({
                          value: item,
                          label: item,
                        })
                      )}
                      onSelectValue={(val) => {
                        setAudienceOperator(val);
                      }}
                      placeholder="Operator"
                      value={audienceOperator}
                      customZoContainerStyle={{
                        width: '80px',
                      }}
                      customInputStyle={{
                        backgroundColor: '#F5F5F5',
                      }}
                    />
                    <div className="divider" />
                  </div>
                  <AudienceContainer
                    icon={SHARED_SVGS.Filter}
                    heading="Dynamic Segments"
                    onAdd={() => {
                      setOpenModal({
                        type: 'dynamicSegments',
                        isOpen: true,
                      });
                    }}
                    hideClear={selectedDynamicSegments.length === 0}
                    onClear={() => {
                      setSelectedDynamicSegments([]);
                    }}
                  >
                    {selectedDynamicSegments.length > 0 ? (
                      <div className="message-bots-default-setting-body-audience-tags">
                        {selectedDynamicSegments.map((item, index) => (
                          <div
                            className="message-bots-default-setting-body-audience-tag primary-font-regular"
                            key={item.id || index}
                          >
                            {item.name}
                            <img
                              src={SHARED_SVGS.CloseIconSmallGrey}
                              alt=""
                              onClick={() => handleRemoveSegment(item.id)}
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="empty-audience-state primary-font-regular seller-font-regular">
                        <img
                          src={SHARED_SVGS.InfoIcon}
                          alt=""
                          width={16}
                          height={16}
                        />{' '}
                        No dynamic segments added
                      </div>
                    )}
                  </AudienceContainer>
                  <div className="operator-section">
                    <div className="divider" />
                    <ZoSelect
                      options={Object.values(DefaultBotOperatorEnum).map(
                        (item) => ({
                          value: item,
                          label: item,
                        })
                      )}
                      onSelectValue={(val) => {
                        setAudienceOperator(val);
                      }}
                      placeholder="Operator"
                      value={audienceOperator}
                      customZoContainerStyle={{
                        width: '80px',
                      }}
                      customInputStyle={{
                        backgroundColor: '#F5F5F5',
                      }}
                    />
                    <div className="divider" />
                  </div>
                  <AudienceContainer
                    icon={SHARED_SVGS.Filter}
                    heading="Customers"
                    onAdd={() => {
                      setOpenModal({
                        type: 'customers',
                        isOpen: true,
                      });
                    }}
                    hideClear={selectedCustomers.length === 0}
                    onClear={() => {
                      setSelectedCustomers([]);
                    }}
                  >
                    {selectedCustomers.length > 0 ? (
                      <div className="message-bots-default-setting-body-audience-tags">
                        {selectedCustomers.map((item, index) => (
                          <div
                            className="message-bots-default-setting-body-audience-tag primary-font-regular"
                            key={item.id || index}
                          >
                            <ZoCustomerDetails
                              customer={{
                                id: item?.id,
                                companyName: item?.name,
                                customerName: item?.phoneNumber || 'N/A',
                                mobileNumber: item?.distributorCode || '',
                                address: '',
                                invitationNotSent: false,
                                invitationSent: false,
                                newEntry: false,
                                isLocked: false,
                              }}
                            />
                            <img
                              src={SHARED_SVGS.CloseIconSmallGrey}
                              alt=""
                              onClick={() => handleRemoveCustomer(item.id)}
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="empty-audience-state primary-font-regular seller-font-regular">
                        <img
                          src={SHARED_SVGS.InfoIcon}
                          alt=""
                          width={16}
                          height={16}
                        />{' '}
                        No Customers added
                      </div>
                    )}
                  </AudienceContainer>
                </div>
              ) : null}
            </MessageBotSettingContainer>
            <MessageBotSettingContainer
              title="Schedule Bot"
              description="Set the date and time to trigger the bot."
              showSwitchButton={true}
              switchButtonCurrentState={enableScheduling}
              onToggleSwitchButton={toggleScheduling}
            >
              {enableScheduling ? (
                <div className="message-bots-default-setting-body-schedule">
                  <div>
                    <ZoDatePicker
                      label={''}
                      disablePast
                      error={false}
                      onChange={(val) => {
                        handleScheduleChange('startDate', val);
                      }}
                      isRequired={true}
                      title={'Activating on'}
                      value={scheduleData.startDate}
                      placeholder="DD-MM-YYYY"
                      endAdornment={
                        <img src={SHARED_SVGS.CalendarIcon} alt="" />
                      }
                      height={38}
                    />
                  </div>
                  <div>
                    <ZoTimePicker
                      label=""
                      placeholder="hh:mm aa"
                      value={scheduleData.startTime as any}
                      onChange={(newValue) => {
                        handleScheduleChange('startTime', newValue);
                      }}
                      endAdornment={<img src={SHARED_SVGS.TimeIcon} alt="" />}
                      error={false}
                      enableAllMinutes
                    />
                  </div>
                </div>
              ) : null}
            </MessageBotSettingContainer>

            <MessageBotSettingContainer
              title="Bot Recurrence"
              description="Want it to run again and again? Set your frequency."
              showSwitchButton={true}
              switchButtonCurrentState={enableRecurrence}
              onToggleSwitchButton={toggleRecurrence}
            >
              {enableRecurrence ? (
                <div className="message-bots-default-setting-body-recurrence">
                  <div className="message-bots-default-setting-body-recurrence-start-date">
                    <div style={{ width: '30%' }}>
                      <ZoDatePicker
                        label={''}
                        disablePast
                        error={false}
                        onChange={(val) => {
                          handleRecurringChange('startDate', val);
                        }}
                        isRequired={true}
                        title={'Start Date'}
                        value={recurringData.startDate}
                        placeholder="DD-MM-YYYY"
                        endAdornment={
                          <img src={SHARED_SVGS.CalendarIcon} alt="" />
                        }
                        height={38}
                      />
                    </div>
                    <div style={{ width: '30%' }}>
                      <ZoTimePicker
                        label=""
                        placeholder="hh:mm aa"
                        value={recurringData.startTime as any}
                        onChange={(newValue) => {
                          handleRecurringChange('startTime', newValue);
                        }}
                        endAdornment={<img src={SHARED_SVGS.TimeIcon} alt="" />}
                        error={false}
                        enableAllMinutes
                      />
                    </div>
                  </div>
                  <div className="custom-bot-setting-divider" />
                  <div className="message-bots-default-setting-body-recurrence-repeat-every">
                    <div style={{ width: '30%' }}>
                      <ZoInputText
                        name="repeat-every"
                        title="Repeat Every"
                        value={recurringData.repeatEvery}
                        inputFieldProps={{
                          name: 'repeat-every',
                          value: recurringData.repeatEvery,
                          onChange: (e) => {
                            const value = parseInt(e.target.value);
                            if (!isNaN(value) && value < 0) return;
                            handleRecurringChange('repeatEvery', value);
                          },
                          type: 'number',
                          placeholder: 'Ex: 7',
                        }}
                        min={1}
                        max={99}
                        maxLength={2}
                        placeholder=""
                        required={true}
                        onFocus={() => {}}
                        onBlur={() => {}}
                      />
                    </div>
                    <div style={{ width: '30%' }}>
                      <ZoSelect
                        title=""
                        value={capitalize(recurringData.repeatType)}
                        options={Object.values(RateUnit).map((item) => ({
                          label: capitalize(item),
                          value: capitalize(item),
                        }))}
                        placeholder="Ex: Day"
                        onSelectValue={(selectedValue) => {
                          handleRecurringChange(
                            'repeatType',
                            selectedValue.toLowerCase()
                          );
                        }}
                        required={true}
                      />
                    </div>
                  </div>
                  <div className="custom-bot-setting-divider" />
                  <div className="message-bots-default-setting-body-recurrence-repeat-every">
                    <div style={{ width: '30%' }}>
                      <ZoDatePicker
                        label={''}
                        disablePast
                        error={false}
                        onChange={(val) => {
                          handleRecurringChange('endDate', val);
                        }}
                        title={'End Date'}
                        value={recurringData.endDate}
                        placeholder="DD-MM-YYYY"
                        endAdornment={
                          <img src={SHARED_SVGS.CalendarIcon} alt="" />
                        }
                        height={38}
                        inputFieldProps={{ padding: '8px 10px' }}
                        dateFeildStyleProps={{ padding: '8px 10px' }}
                      />
                    </div>
                  </div>
                </div>
              ) : null}
            </MessageBotSettingContainer>
          </div>
        </div>
      </div>
      {openModal.type === 'segments' && openModal.isOpen && (
        <DrawerWrapperNew
          open={true}
          onClose={() => {
            setOpenModal({
              isOpen: false,
              type: '',
            });
          }}
          width={'40%'}
        >
          <AssignSegmentsAndRoutes
            selectedCustomers={[]}
            onClose={() => {
              setOpenModal({
                isOpen: false,
                type: '',
              });
            }}
            type={'assign'}
            tab={0}
            onSave={({ selectedSegments, selectedRoutes }) => {
              setSelectedSegments(
                [...selectedSegments, ...selectedRoutes].map((item) => ({
                  id: item.id,
                  name: item.channelName,
                }))
              );
            }}
          />
        </DrawerWrapperNew>
      )}
      {openModal.type === 'dynamicSegments' && openModal.isOpen && (
        <DrawerWrapperNew
          open={true}
          onClose={() => {
            setOpenModal({
              isOpen: false,
              type: '',
            });
          }}
          width={'40%'}
        >
          <DynamicSegments
            onClose={() => {
              setOpenModal({
                isOpen: false,
                type: '',
              });
            }}
            selectedDynamicSegments={selectedDynamicSegments}
            setSelectedDynamicSegments={setSelectedDynamicSegments}
          />
        </DrawerWrapperNew>
      )}
      {openModal.type === 'customers' && openModal.isOpen && (
        <DrawerWrapperNew
          open={true}
          onClose={() => {
            setOpenModal({
              isOpen: false,
              type: '',
            });
          }}
          width={'40%'}
        >
          <CustomerSelection
            onClose={() => {
              setOpenModal({
                isOpen: false,
                type: '',
              });
            }}
            selectedCustomers={selectedCustomers}
            setSelectedCustomers={setSelectedCustomers}
          />
        </DrawerWrapperNew>
      )}
    </>
  );
};
