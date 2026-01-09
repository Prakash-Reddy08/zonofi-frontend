import React from 'react';
import {
  DrawerWrapperNew,
  GetString,
  ZoButton,
  ZoDatePicker,
  ZoInputText,
  ZoSelect,
  ZoTimePicker,
} from '@zonofi/zo-components';
import './trigger-bot-drawer.scss';
import { ChatDetailsHeader } from './trigger-bot-header';
import { MessageBotSettingContainer } from './message-bot-setting-container';
import { useTriggerBotDrawer } from './hooks/use-trigger-bot-drawer';
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { SHARED_SVGS, globalStyles, useOuterClick } from '@zonofi/shared';
import { IOSSwitch } from './Ios-swtich';
import { BotDraggableMenuItem } from './bot-draggable-menu-item';
import {
  FrequencyWeekDay,
  FrequencyWeekDays,
  RateUnit,
  WeekDayTriggerOn,
} from '@zonofi/seller-rtk-store';
import { Radio } from '@mui/material';
import _ from 'lodash';
import { MessageBotsList } from './message-bots-list-drawer/message-bots-list';
import { CustomHeader } from '@zonofi/seller-design-system';

export const TriggerBotDrawer: React.FC = () => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );
  const [messageIsOpen, setMessageIsOpen] = React.useState(false);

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
    setSelectIntent,
    selectedIntent,
    intentOptions,
    agentSettings,
    setAgentSettings,
    isValidIntent,
    endRecord,
    setPageSize,
    pageSize,
    listBotsAPIResponse,
    pageNo,
    setPageNo,
    selectedBotDetails,
    setSelectedBotDetails,
    handleKeyEnter,
    onCancelSearch,
    actionDrawer,
    onCloseActionDrawer,
    addedAudienceToastState,
  } = useTriggerBotDrawer({});

  const messageDropDownRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.message-bot-welcome-menu')) return;
    setMessageIsOpen(false);
  });

  return (
    <DrawerWrapperNew
      open={actionDrawer.open}
      onClose={() => {
        onCloseActionDrawer();
      }}
      width={'55%'}
    >
      <div
        style={{
          backgroundColor: '#ecf0f4',
          overflow: 'hidden',
          ...globalStyles.displayFlex,
          ...globalStyles.flexColumn,
        }}
      >
        <ChatDetailsHeader
          onClose={() => {
            onCloseActionDrawer();
          }}
          onGoBack={
            !_.isEmpty(selectedBotDetails?.botId)
              ? () => {
                  setSelectedBotDetails({
                    botId: '',
                    intent: '',
                  });
                }
              : undefined
          }
          showBackIcon={!_.isEmpty(selectedBotDetails?.botId)}
          onSaveChanges={() => {
            onSaveChanges();
          }}
        />
        {selectedBotDetails?.botId && !_.isEmpty(selectedBotDetails?.botId) ? (
          <div
            className="message-bots-default-setting primary-font-regular"
            style={{ margin: 0 }}
          >
            <div className="message-bots-default-setting-body">
              <div
                className="message-bots-default-setting-body-container"
                style={{ width: '80%' }}
              >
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
                    disabled={false}
                  />

                  <div
                    className="message-bot-welcome-setting-top-container-language-top"
                    style={{ marginTop: 16 }}
                  >
                    <div className="message-bot-welcome-setting-top-container-language-top-container">
                      <div className="primary-font-semibold seller-font-size-medium">
                        Bot Intent
                      </div>
                      <div className="primary-font-regular seller-font-size-regular message-bot-welcome-setting-top-container-language-top-container-description">
                        Choose a message intent type
                      </div>
                    </div>
                    <div className="message-bots-welcome-setting-body-menu-item-inputs">
                      <div
                        className="message-bot-welcome-menu"
                        ref={messageDropDownRef}
                      >
                        <ZoInputText
                          name="bot-intent"
                          onBlur={() => {}}
                          placeholder="Enter custom intent"
                          inputFieldProps={{
                            name: 'Name',
                            autoComplete: 'off',
                            value: selectedIntent,
                            onChange: (e) => {
                              setSelectIntent(e?.target.value);
                            },
                            onClick: () => setMessageIsOpen(true),
                          }}
                          endAdornment={
                            <div className="message-bot-welcome-menu-endAdornment">
                              <img
                                src={
                                  messageIsOpen
                                    ? SHARED_SVGS?.SelectArrowDown
                                    : SHARED_SVGS?.SelectArrowUp
                                }
                                onClick={() => {
                                  setMessageIsOpen(!messageIsOpen);
                                }}
                                alt="menu-options"
                              />
                            </div>
                          }
                        />
                        {messageIsOpen && (
                          <div className="message-bot-welcome-menu__input-container">
                            {intentOptions?.map((each) => (
                              <div
                                className="message-bot-welcome-menu__input-container-each"
                                onClick={() => {
                                  setSelectIntent(each?.value);
                                }}
                              >
                                <span className="primary-font-regular">
                                  {each?.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </MessageBotSettingContainer>
                {isValidIntent && (
                  <MessageBotSettingContainer
                    title="Agent Settings"
                    description=""
                    showSwitchButton={false}
                    switchButtonCurrentState={agentSettings}
                    onToggleSwitchButton={(val) => setAgentSettings(val)}
                    showLogicalConditionDropdown={false}
                  >
                    <div
                      className="agent-settings-container"
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span
                        className="primary-font-regular"
                        style={{ fontSize: '14px' }}
                      >
                        Enable B2C Order agent
                      </span>
                      <IOSSwitch
                        checked={agentSettings}
                        onChange={(e) => setAgentSettings?.(e.target.checked)}
                      />
                    </div>
                  </MessageBotSettingContainer>
                )}
                <>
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
                            <BotDraggableMenuItem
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
                        startIcon={
                          <SHARED_SVGS.AddCircleUnfilled color="#33a7e8" />
                        }
                        className="message-bots-default-setting-body-add-condition-btn"
                      />
                    </div>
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
                            endAdornment={
                              <img src={SHARED_SVGS.TimeIcon} alt="" />
                            }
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
                      <>
                        <div
                          style={{
                            ...globalStyles.displayFlex,
                            ...globalStyles.flexRowAlCenter,
                            width: '100%',
                            gap: 8,
                            ...globalStyles.mT10,
                          }}
                        >
                          <div style={{ width: '18%' }}>
                            <GetString text={'Start Date:'} fontSize="14px" />
                          </div>

                          <div style={{ width: '30%', ...globalStyles.mR10 }}>
                            <ZoDatePicker
                              label={''}
                              disablePast
                              error={false}
                              onChange={(val) => {
                                handleRecurringChange('startDate', val);
                              }}
                              isRequired={true}
                              title={''}
                              value={recurringData.startDate ?? ''}
                              placeholder="DD-MM-YYYY"
                              endAdornment={
                                <img src={SHARED_SVGS.CalendarIcon} />
                              }
                              height={38}
                              inputFieldProps={{ padding: '8px 10px' }}
                              dateFeildStyleProps={{ padding: '8px 10px' }}
                            />
                          </div>
                          <div style={{ width: '30%' }}>
                            <ZoTimePicker
                              label=""
                              placeholder="hh:mm aa"
                              value={(recurringData.startTime as any) ?? ''}
                              onChange={(newValue) => {
                                handleRecurringChange('startTime', newValue);
                              }}
                              endAdornment={
                                <img src={SHARED_SVGS.TimeIcon} alt="" />
                              }
                              error={false}
                              enableAllMinutes
                            />
                          </div>
                        </div>

                        <div
                          style={{
                            height: '1px',
                            width: '100%',
                            backgroundColor: '#D9D9D9',
                            ...globalStyles.mT10,
                          }}
                        />

                        <div
                          style={{
                            ...globalStyles.displayFlex,
                            ...globalStyles.flexRowAlCenter,
                            width: '100%',
                            gap: 8,
                            ...globalStyles.mT10,
                          }}
                        >
                          <div style={{ width: '18%' }}>
                            <GetString text={'Repeat Every:'} fontSize="14px" />
                          </div>

                          <div style={{ width: '30%', ...globalStyles.mR10 }}>
                            <ZoInputText
                              name=""
                              value={recurringData?.repeatEvery}
                              inputFieldProps={{
                                name: '',
                                value: recurringData?.repeatEvery,
                                onChange: (e) =>
                                  handleRecurringChange(
                                    'repeatEvery',
                                    e?.target?.value?.toString()
                                  ),
                                type: 'number',
                              }}
                              min={1}
                              max={99}
                              maxLength={2}
                              placeholder=""
                              required={true}
                              onFocus={() => {}}
                              onBlur={() => {}}
                              customZoInputContainerTitle={{
                                paddingBottom: 2,
                                marginBottom: 2,
                                fontWeight: 500,
                                lineHeight: '20px',
                                fontFamily: 'Segoe-UI-SemiBold',
                              }}
                            />
                          </div>

                          <div style={{ width: '30%' }}>
                            <ZoSelect
                              title=""
                              value={recurringData.repeatType}
                              options={Object.values(RateUnit).map((item) => ({
                                label: item,
                                value: item,
                              }))}
                              placeholder=""
                              onSelectValue={(selctedValue) => {
                                handleRecurringChange(
                                  'repeatType',
                                  selctedValue
                                );
                                handleRecurringChange('weekDays', '');
                              }}
                              required={true}
                            />
                          </div>
                        </div>
                        {recurringData.repeatType === RateUnit.WEEK && (
                          <div
                            style={{
                              ...globalStyles.displayFlex,
                              ...globalStyles.flexRowAlCenter,
                              ...globalStyles.mT10,
                              marginLeft: '19.6%',
                            }}
                          >
                            {FrequencyWeekDay?.map((item) => (
                              <GetString
                                text={item?.label}
                                fontSize="14px"
                                onClick={() => {
                                  const isIncludes =
                                    recurringData.weekDays?.includes(
                                      item?.value
                                    );

                                  const weekDays = isIncludes
                                    ? (recurringData.weekDays?.replace(
                                        item?.value,
                                        ''
                                      ) ?? '')
                                    : recurringData.weekDays + item?.value;
                                  handleRecurringChange('weekDays', weekDays);
                                }}
                                style={{
                                  ...globalStyles.pT4,
                                  borderRadius: '50px',
                                  ...globalStyles.mR8,
                                  height: '30px',
                                  width: '30px',
                                  boxSizing: 'border-box',
                                  cursor: 'pointer',
                                  textAlign: 'center',
                                  backgroundColor:
                                    recurringData.weekDays?.includes(
                                      item?.value
                                    )
                                      ? '#32A7E8'
                                      : 'transparent',
                                  ...(recurringData.weekDays?.includes(
                                    item?.value
                                  )
                                    ? {}
                                    : { border: '1px solid #D9D9D9' }),
                                }}
                                fontColor={
                                  recurringData.weekDays?.includes(item?.value)
                                    ? '#fff'
                                    : '#000'
                                }
                              />
                            ))}
                          </div>
                        )}

                        {recurringData.repeatType === RateUnit.MONTH && (
                          <>
                            <div
                              style={{
                                ...globalStyles.displayFlex,
                                ...globalStyles.flexRowAlCenter,
                                width: '100%',
                                gap: 8,
                                ...globalStyles.mT10,
                              }}
                            >
                              <div
                                style={{
                                  width: '18%',
                                  gap: '12px',
                                  ...globalStyles.displayFlex,
                                  ...globalStyles.flexRowAlCenter,
                                }}
                              >
                                <Radio
                                  checked={recurringData?.isTriggerOnDay}
                                  size="small"
                                  value={recurringData?.isTriggerOnDay}
                                  onChange={() => {
                                    handleRecurringChange(
                                      'isTriggerOnDay',
                                      true
                                    );
                                    handleRecurringChange('weekDays', '');
                                    handleRecurringChange(
                                      'triggerOnWeekDay',
                                      null
                                    );
                                  }}
                                  style={{
                                    padding: '0px',
                                    color: `${
                                      !recurringData?.isTriggerOnDay
                                        ? '#758195'
                                        : '#32A7E8'
                                    }`,
                                  }}
                                />
                                <div
                                  className="campaign-form-radio-text"
                                  onClick={() => {
                                    handleRecurringChange(
                                      'isTriggerOnDay',
                                      true
                                    );
                                    handleRecurringChange('weekDays', '');
                                    handleRecurringChange(
                                      'triggerOnWeekDay',
                                      null
                                    );
                                  }}
                                >
                                  <GetString
                                    text="On Day"
                                    fontStyle="semibold"
                                  />
                                </div>
                              </div>

                              <div style={{ width: '30%' }}>
                                <ZoInputText
                                  name=""
                                  value={recurringData?.triggerOnDay}
                                  inputFieldProps={{
                                    name: '',
                                    value: recurringData?.triggerOnDay,
                                    onChange: (e) =>
                                      handleRecurringChange(
                                        'triggerOnDay',
                                        e?.target?.value?.toString()
                                      ),
                                    type: 'number',
                                    maxLength: 31,
                                    minLength: 1,
                                  }}
                                  min={1}
                                  max={99}
                                  maxLength={2}
                                  placeholder=""
                                  required={true}
                                  disabled={!recurringData?.isTriggerOnDay}
                                  onFocus={() => {}}
                                  onBlur={() => {}}
                                  customZoInputContainerTitle={{
                                    paddingBottom: 2,
                                    marginBottom: 2,
                                    fontWeight: 500,
                                    lineHeight: '20px',
                                    fontFamily: 'Segoe-UI-SemiBold',
                                  }}
                                />
                              </div>
                            </div>

                            <div
                              style={{
                                ...globalStyles.displayFlex,
                                ...globalStyles.flexRowAlCenter,
                                width: '100%',
                                gap: 8,
                                ...globalStyles.mT10,
                              }}
                            >
                              <div
                                style={{
                                  width: '18%',
                                  gap: '12px',
                                  ...globalStyles.displayFlex,
                                  ...globalStyles.flexRowAlCenter,
                                }}
                              >
                                <Radio
                                  checked={!recurringData?.isTriggerOnDay}
                                  size="small"
                                  value={recurringData?.isTriggerOnDay}
                                  onChange={() => {
                                    handleRecurringChange(
                                      'isTriggerOnDay',
                                      false
                                    );
                                    handleRecurringChange('weekDays', 'Monday');
                                    handleRecurringChange('triggerOnDay', '');
                                  }}
                                  style={{
                                    padding: '0px',
                                    color: `${
                                      recurringData?.isTriggerOnDay
                                        ? '#758195'
                                        : '#32A7E8'
                                    }`,
                                  }}
                                />
                                <div
                                  className="campaign-form-radio-text"
                                  onClick={() => {
                                    handleRecurringChange(
                                      'isTriggerOnDay',
                                      false
                                    );
                                    handleRecurringChange('weekDays', 'Monday');
                                    handleRecurringChange('triggerOnDay', '');
                                  }}
                                >
                                  <GetString
                                    text="On the"
                                    fontStyle="semibold"
                                  />
                                </div>
                              </div>

                              <div
                                style={{ width: '30%', ...globalStyles.mR10 }}
                              >
                                <ZoSelect
                                  title=""
                                  value={recurringData.triggerOnWeekDay}
                                  disabled={recurringData.isTriggerOnDay}
                                  options={WeekDayTriggerOn}
                                  placeholder=""
                                  onSelectValue={(selctedValue) => {
                                    handleRecurringChange(
                                      'triggerOnWeekDay',
                                      selctedValue
                                    );
                                  }}
                                  renderValue={(selectedValue) => {
                                    const selectedDay = WeekDayTriggerOn.find(
                                      (day) => day.value === selectedValue
                                    )?.label;
                                    return (
                                      <div
                                        className="primary-font-regular"
                                        style={{ fontSize: '16px' }}
                                      >
                                        {selectedDay ?? selectedValue}
                                      </div>
                                    );
                                  }}
                                  required={true}
                                />
                              </div>
                              <div style={{ width: '30%' }}>
                                <ZoSelect
                                  title=""
                                  value={recurringData.weekDays}
                                  options={FrequencyWeekDays}
                                  placeholder=""
                                  disabled={recurringData.isTriggerOnDay}
                                  onSelectValue={(selctedValue) => {
                                    handleRecurringChange(
                                      'weekDays',
                                      selctedValue
                                    );
                                  }}
                                  required={true}
                                />
                              </div>
                            </div>
                          </>
                        )}

                        <div
                          style={{
                            height: '1px',
                            width: '100%',
                            backgroundColor: '#D9D9D9',
                            ...globalStyles.mT10,
                          }}
                        />
                        <div
                          style={{
                            ...globalStyles.displayFlex,
                            ...globalStyles.flexRowAlCenter,
                            width: '100%',
                            gap: 8,
                            ...globalStyles.mT10,
                            ...globalStyles.mB10,
                          }}
                        >
                          <div style={{ width: '18%' }}>
                            <GetString text={'End Date:'} fontSize="14px" />
                          </div>

                          <div style={{ width: '30%', ...globalStyles.mR10 }}>
                            <ZoDatePicker
                              title={''}
                              label={''}
                              disablePast
                              error={false}
                              onChange={(val) => {
                                handleRecurringChange('endDate', val);
                              }}
                              height={38}
                              isRequired={true}
                              value={recurringData?.endDate ?? ''}
                              placeholder="DD-MM-YYYY"
                              endAdornment={
                                <img src={SHARED_SVGS.CalendarIcon} />
                              }
                              inputFieldProps={{ padding: '8px 10px' }}
                              dateFeildStyleProps={{ padding: '8px 10px' }}
                            />
                          </div>
                        </div>
                      </>
                    ) : null}
                  </MessageBotSettingContainer>
                </>
              </div>
            </div>
          </div>
        ) : (
          <div
            className="message-bots"
            style={{
              margin: 16,
              borderRadius: '12px',
              border: '1px solid #d9d9d9',
            }}
          >
            <div className="message-bots-header">
              <CustomHeader
                left={['tabs']}
                right={['search', 'other', 'break', 'pagination']}
                heading={{
                  text: 'Message Bots',
                }}
                pagination={{
                  startRecord: (listBotsAPIResponse?.data?.meta?.skip ?? 0) + 1,
                  endRecord: endRecord ?? 0,
                  totalRecords: listBotsAPIResponse?.data?.meta?.total ?? 0,
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage: Math.ceil(
                    (listBotsAPIResponse?.data?.meta?.total || 0) / pageSize
                  ),
                  pageSize: pageSize,
                  setPageSize: setPageSize,
                }}
                search={{
                  handleKeyEnter: handleKeyEnter,
                  onCancelSearch: onCancelSearch,
                  searchData: [],
                  showSearchCard: false,
                  isLoading: false,
                  showEnterIcon: true,
                  placeholderText: 'Search by Customer Name, Customer Code',
                }}
              />
            </div>

            <MessageBotsList
              isLoading={
                listBotsAPIResponse?.isLoading ||
                listBotsAPIResponse?.isFetching
              }
              data={listBotsAPIResponse?.data}
              setSelectedBotDetails={setSelectedBotDetails}
              onCloseActionDrawer={onCloseActionDrawer}
            />
          </div>
        )}
      </div>
      {addedAudienceToastState.displayToast && (
        <div className="message-bot-custom-setting-toast">
          <img src={SHARED_SVGS.TickDoneCheckGreen} alt="" />
          <span className="primary-font-regular">
            {addedAudienceToastState.toastMessage}
          </span>
        </div>
      )}
    </DrawerWrapperNew>
  );
};
