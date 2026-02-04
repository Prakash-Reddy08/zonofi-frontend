import React from 'react';
import './message-bots-default-setting.scss';
import {
  DrawerWrapperNew,
  GetString,
  ZoButton,
  ZoCustomerDetails,
  ZoDatePicker,
  ZoInputText,
  ZoInputTextArea,
  ZoSelect,
  ZoTimePicker,
} from '@zonofi/zo-components';
import {
  ALL_ROUTES,
  CustomSvg,
  globalStyles,
  SHARED_SVGS,
  ToastNew,
  useOuterClick,
} from '@zonofi/shared';

import { useNavigate, useSearchParams } from 'react-router-dom';
import { MessageBotSettingContainer } from '../message-bot-setting-container';
import { useMessageBotsDefaultSettings } from './hooks/use-message-bots-default-settings';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  DefaultBotOperatorEnum,
  dispatch,
  FrequencyWeekDay,
  FrequencyWeekDays,
  RateUnit,
  updateActionToastDataVisibility,
  updateSearchActive,
  updateSearchKey,
  WeekDayTriggerOn,
} from '@zonofi/seller-rtk-store';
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
import { Radio } from '@mui/material';
import { SurveyFormList } from './survey-form-list';
import { BotDraggableMenuItem } from '../bot-draggable-menu-item';
import { IOSSwitch } from '../Ios-swtich';
import { EnableAISwitch } from '../Enable-ai-switch';

export const MessageBotsDefaultSetting: React.FC = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const botId = params.get('id');

  const isPlatFormBot = params.get('isPlatFormBot') === 'true';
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
    handleRemoveDynamicSegment,
    addedAudienceToastState,
    setAddedAudienceToastState,
    enableSurveyFormInWelcomeMenu,
    setEnableSurveyFormInWelcomeMenu,
    enableSurveyFormInSupportMenu,
    setEnableSurveyFormInSupportMenu,
    selectedSurveyFormsInWelcomeMenu,
    selectedSurveyFormsInSupportMenu,
    surveyFormModalType,
    setSurveyFormModalType,
    setSelectedSurveyFormsInSupportMenu,
    setSelectedSurveyFormsInWelcomeMenu,
    fetchData,
    removeWelcomeMenuSurveyFormItem,
    removeSupportMenuSurveyFormItem,
    setSelectIntent,
    selectedIntent,
    botCode,
    setBotCode,
    intentOptions,
    agentSettings,
    setAgentSettings,
    isValidIntent,
    actionToastData,
    inactivityNudgeData,
    updateInactivityNudgeData,
    handleBotInactivityNudgeBodyChange,
  } = useMessageBotsDefaultSettings({ isPlatFormBot });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );
  const [messageIsOpen, setMessageIsOpen] = React.useState(false);
  const nudgeTextareaContainerRef = React.useRef<HTMLDivElement>(null);

  const messageDropDownRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.message-bot-welcome-menu')) return;
    setMessageIsOpen(false);
  });

  return (
    <>
      <div className="message-bots-default-setting primary-font-regular">
        <div className="message-bots-default-setting-header">
          <div
            className="message-bots-default-setting-header-title"
            onClick={() => {
              navigate(
                `${ALL_ROUTES.AI_AGENT_WORKFLOWS.path}?tab=${isPlatFormBot ? 0 : 1}`
              );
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
                navigate(
                  `${ALL_ROUTES.AI_AGENT_WORKFLOWS.path}?tab=${isPlatFormBot ? 0 : 1}`
                );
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
                disabled={isPlatFormBot && botId !== 'sales-welcome'}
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
                <div className="message-bot-welcome-setting-top-container-language-top-container">
                  <div className="primary-font-semibold seller-font-size-medium">
                    Bot Code
                  </div>
                  <div className="primary-font-regular seller-font-size-regular message-bot-welcome-setting-top-container-language-top-container-description">
                    Enter bot code
                  </div>
                </div>
                <div className="message-bots-welcome-setting-body-menu-item-inputs">
                  <div
                    className="message-bot-welcome-menu"
                    ref={messageDropDownRef}
                  >
                    <ZoInputText
                      name="menu-option-title"
                      onBlur={() => {}}
                      inputFieldProps={{
                        name: 'Name',
                        value: botCode,
                        onChange: (e) => {
                          setBotCode(e?.target.value);
                        },
                      }}
                    />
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
                  style={{ display: 'flex', justifyContent: 'space-between' }}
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
            {isPlatFormBot && botId !== 'sales-welcome' ? null : botId !==
              'sales-welcome' ? (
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
                  title="Bot Inactivity Nudge"
                  description="Configure a nudge message to notify users when the bot is about to expire. Sending this message will extend the bot session by 10 minutes."
                  showSwitchButton={true}
                  switchButtonCurrentState={
                    inactivityNudgeData.enableBotInactivityNudge
                  }
                  onToggleSwitchButton={(val) =>
                    updateInactivityNudgeData({
                      enableBotInactivityNudge: val,
                    })
                  }
                >
                  {inactivityNudgeData.enableBotInactivityNudge && (
                    <div className="bot-inactivity-nudge-body-container">
                      <div className="bot-inactivity-nudge-body-header">
                        <div className="bot-inactivity-nudge-body-label">
                          <span className="primary-font-semibold seller-font-size-caption-md">
                            Body
                          </span>
                          <span
                            className="primary-font-semibold seller-font-size-caption-md"
                            style={{ color: '#dd360c' }}
                          >
                            *
                          </span>
                        </div>
                        <div className="bot-inactivity-nudge-ai-toggle">
                          <div className="bot-inactivity-nudge-ai-toggle-label">
                            <span
                              className="primary-font-semibold seller-font-size-caption-md"
                              style={{ color: '#8c3cff' }}
                            >
                              Enable AI
                            </span>
                            <CustomSvg
                              svg={SHARED_SVGS.ZoaiIcon}
                              colors={{
                                fill: '#8C3CFF',
                              }}
                              width={20}
                              height={20}
                              className="thread-left-panel-zoey-icon-new"
                            />
                          </div>
                          <EnableAISwitch
                            checked={inactivityNudgeData.enableAIForNudge}
                            onChange={(e) => {
                              updateInactivityNudgeData({
                                enableAIForNudge: e.target.checked,
                              });
                            }}
                            className="bot-inactivity-nudge-ai-toggle-small"
                          />
                        </div>
                      </div>
                      <div className="bot-inactivity-nudge-input-wrapper">
                        {!inactivityNudgeData.enableAIForNudge ? (
                          <>
                            <div className="bot-inactivity-nudge-toolbar">
                              <div className="formatting-buttons-container">
                                <div
                                  className="formatting-buttons clickable"
                                  onClick={() => {
                                    const textarea =
                                      nudgeTextareaContainerRef.current?.querySelector(
                                        'textarea'
                                      ) as HTMLTextAreaElement;
                                    if (textarea) {
                                      const start = textarea.selectionStart;
                                      const end = textarea.selectionEnd;
                                      const selectedText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          start,
                                          end
                                        );
                                      const beforeText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          0,
                                          start
                                        );
                                      const afterText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          end
                                        );
                                      const newText =
                                        beforeText +
                                        `*${selectedText || 'bold'}*` +
                                        afterText;
                                      handleBotInactivityNudgeBodyChange(
                                        newText,
                                        false
                                      );
                                      setTimeout(() => {
                                        textarea.focus();
                                        textarea.setSelectionRange(
                                          start + 1,
                                          start +
                                            1 +
                                            (selectedText || 'bold').length
                                        );
                                      }, 0);
                                    }
                                  }}
                                >
                                  <img
                                    src={SHARED_SVGS.BoldText}
                                    alt="Bold"
                                    style={{ width: '16px', height: '16px' }}
                                  />
                                </div>
                                <div
                                  className="formatting-buttons clickable"
                                  onClick={() => {
                                    const textarea =
                                      nudgeTextareaContainerRef.current?.querySelector(
                                        'textarea'
                                      ) as HTMLTextAreaElement;
                                    if (textarea) {
                                      const start = textarea.selectionStart;
                                      const end = textarea.selectionEnd;
                                      const selectedText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          start,
                                          end
                                        );
                                      const beforeText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          0,
                                          start
                                        );
                                      const afterText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          end
                                        );
                                      const newText =
                                        beforeText +
                                        `_${selectedText || 'italic'}_` +
                                        afterText;
                                      handleBotInactivityNudgeBodyChange(
                                        newText,
                                        false
                                      );
                                      setTimeout(() => {
                                        textarea.focus();
                                        textarea.setSelectionRange(
                                          start + 1,
                                          start +
                                            1 +
                                            (selectedText || 'italic').length
                                        );
                                      }, 0);
                                    }
                                  }}
                                >
                                  <img
                                    src={SHARED_SVGS.ItalicText}
                                    alt="Italic"
                                    style={{ width: '16px', height: '16px' }}
                                  />
                                </div>
                                <div
                                  className="formatting-buttons clickable"
                                  onClick={() => {
                                    const textarea =
                                      nudgeTextareaContainerRef.current?.querySelector(
                                        'textarea'
                                      ) as HTMLTextAreaElement;
                                    if (textarea) {
                                      const start = textarea.selectionStart;
                                      const end = textarea.selectionEnd;
                                      const selectedText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          start,
                                          end
                                        );
                                      const beforeText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          0,
                                          start
                                        );
                                      const afterText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          end
                                        );
                                      const newText =
                                        beforeText +
                                        `~${selectedText || 'strikethrough'}~` +
                                        afterText;
                                      handleBotInactivityNudgeBodyChange(
                                        newText,
                                        false
                                      );
                                      setTimeout(() => {
                                        textarea.focus();
                                        textarea.setSelectionRange(
                                          start + 1,
                                          start +
                                            1 +
                                            (selectedText || 'strikethrough')
                                              .length
                                        );
                                      }, 0);
                                    }
                                  }}
                                >
                                  <img
                                    src={SHARED_SVGS.StrikeThrough}
                                    alt="Strikethrough"
                                    style={{ width: '16px', height: '16px' }}
                                  />
                                </div>
                                <div
                                  className="formatting-buttons clickable"
                                  onClick={() => {
                                    const textarea =
                                      nudgeTextareaContainerRef.current?.querySelector(
                                        'textarea'
                                      ) as HTMLTextAreaElement;
                                    if (textarea) {
                                      const start = textarea.selectionStart;
                                      const end = textarea.selectionEnd;
                                      const selectedText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          start,
                                          end
                                        );
                                      const beforeText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          0,
                                          start
                                        );
                                      const afterText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          end
                                        );
                                      const newText =
                                        beforeText +
                                        `\`${selectedText || 'code'}\`` +
                                        afterText;
                                      handleBotInactivityNudgeBodyChange(
                                        newText,
                                        false
                                      );
                                      setTimeout(() => {
                                        textarea.focus();
                                        textarea.setSelectionRange(
                                          start + 1,
                                          start +
                                            1 +
                                            (selectedText || 'code').length
                                        );
                                      }, 0);
                                    }
                                  }}
                                >
                                  <img
                                    src={SHARED_SVGS.codeIcon}
                                    alt="Code"
                                    style={{ width: '16px', height: '16px' }}
                                  />
                                </div>

                                <div
                                  className="formatting-buttons clickable"
                                  onClick={() => {
                                    const textarea =
                                      nudgeTextareaContainerRef.current?.querySelector(
                                        'textarea'
                                      ) as HTMLTextAreaElement;
                                    if (textarea) {
                                      const start = textarea.selectionStart;
                                      const end = textarea.selectionEnd;
                                      const selectedText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          start,
                                          end
                                        );
                                      const beforeText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          0,
                                          start
                                        );
                                      const afterText =
                                        inactivityNudgeData.botInactivityNudgeBodyManual.substring(
                                          end
                                        );
                                      const newText =
                                        beforeText +
                                        `{{${selectedText || 'input'}}}` +
                                        afterText;
                                      handleBotInactivityNudgeBodyChange(
                                        newText,
                                        false
                                      );
                                      setTimeout(() => {
                                        textarea.focus();
                                        textarea.setSelectionRange(
                                          start + 2,
                                          start +
                                            2 +
                                            (selectedText || 'input').length
                                        );
                                      }, 0);
                                    }
                                  }}
                                  title="Double Curly Braces"
                                >
                                  <span
                                    style={{
                                      fontSize: '14px',
                                      fontWeight: '600',
                                      color: '#000000',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      lineHeight: '16px',
                                      height: '16px',
                                    }}
                                  >
                                    {'{{}}'}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div
                              className="bot-inactivity-nudge-textarea-container"
                              ref={nudgeTextareaContainerRef}
                            >
                              <ZoInputTextArea
                                placeholder="Enter body message..."
                                value={
                                  inactivityNudgeData.botInactivityNudgeBodyManual
                                }
                                onChange={(e) => {
                                  handleBotInactivityNudgeBodyChange(
                                    e.target.value,
                                    false
                                  );
                                }}
                                minRows={5}
                                inputFieldProps={{
                                  className: 'bot-inactivity-nudge-textarea',
                                }}
                                inputTextAreaStyle={{
                                  border: 'none',
                                  borderTop: '0.5px solid #d9d9d9',
                                  borderRadius: '0 0 6px 6px',
                                  padding: '8px 10px',
                                  fontSize: '16px',
                                  lineHeight: '20px',
                                  fontFamily: 'Segoe-UI-VF',
                                  color: '#000000',
                                }}
                              />
                              <div className="bot-inactivity-nudge-char-count">
                                {
                                  inactivityNudgeData
                                    .botInactivityNudgeBodyManual.length
                                }
                                /1024
                              </div>
                            </div>
                          </>
                        ) : (
                          <div
                            className="bot-inactivity-nudge-textarea-container"
                            ref={nudgeTextareaContainerRef}
                          >
                            <ZoInputTextArea
                              placeholder="Enter body message..."
                              value={
                                inactivityNudgeData.botInactivityNudgeBodyAI
                              }
                              onChange={(e) => {
                                handleBotInactivityNudgeBodyChange(
                                  e.target.value,
                                  true
                                );
                              }}
                              minRows={5}
                              inputFieldProps={{
                                className: 'bot-inactivity-nudge-textarea',
                              }}
                              inputTextAreaStyle={{
                                border: '1px solid #d9d9d9',
                                borderRadius: '6px',
                                padding: '8px 10px',
                                fontSize: '16px',
                                lineHeight: '20px',
                                fontFamily: 'Segoe-UI-VF',
                                color: '#000000',
                              }}
                            />
                            <div className="bot-inactivity-nudge-char-count">
                              {
                                inactivityNudgeData.botInactivityNudgeBodyAI
                                  .length
                              }
                              /1024
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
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
                                  onClick={() =>
                                    handleRemoveDynamicSegment(item.id)
                                  }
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
                        icon={SHARED_SVGS.CustomersIconNew}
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
                            {selectedCustomers.map((item, index) => {
                              let phoneNumber = item?.phoneNumber;
                              if (phoneNumber) {
                                phoneNumber = '+' + phoneNumber;
                              }

                              return (
                                <div
                                  className="message-bots-default-setting-body-audience-tag primary-font-regular"
                                  key={item.id || index}
                                >
                                  <ZoCustomerDetails
                                    customer={{
                                      id: item?.id,
                                      companyName: item?.name,
                                      customerName: item?.distributorCode || '',
                                      mobileNumber: phoneNumber || 'N/A',
                                      address: '',
                                      invitationNotSent: false,
                                      invitationSent: false,
                                      newEntry: false,
                                      isLocked: false,
                                    }}
                                    wrapperStyles={{
                                      padding: '4px 0px',
                                    }}
                                  />
                                  <img
                                    src={SHARED_SVGS.CloseIconSmallGrey}
                                    alt=""
                                    onClick={() =>
                                      handleRemoveCustomer(item.id)
                                    }
                                  />
                                </div>
                              );
                            })}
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
                              handleRecurringChange('repeatType', selctedValue);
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
                                  recurringData.weekDays?.includes(item?.value);

                                const weekDays = isIncludes
                                  ? recurringData.weekDays?.replace(
                                      item?.value,
                                      ''
                                    )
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
                                  recurringData.weekDays?.includes(item?.value)
                                    ? '#32A7E8'
                                    : 'transparent',
                                ...(recurringData.weekDays?.includes(
                                  item?.value
                                )
                                  ? undefined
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
                                  handleRecurringChange('isTriggerOnDay', true);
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
                                  handleRecurringChange('isTriggerOnDay', true);
                                  handleRecurringChange('weekDays', '');
                                  handleRecurringChange(
                                    'triggerOnWeekDay',
                                    null
                                  );
                                }}
                              >
                                <GetString text="On Day" fontStyle="semibold" />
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
                                <GetString text="On the" fontStyle="semibold" />
                              </div>
                            </div>

                            <div style={{ width: '30%', ...globalStyles.mR10 }}>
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
            ) : (
              <>
                <MessageBotSettingContainer
                  title="Survey Form in Welcome Menu"
                  description={`Include a survey form in the menu options shown after user sends "Hi". Useful for collecting general feedback, onboarding inputs, or customer preferences upfront.`}
                  showSwitchButton={true}
                  switchButtonCurrentState={enableSurveyFormInWelcomeMenu}
                  onToggleSwitchButton={(val) =>
                    setEnableSurveyFormInWelcomeMenu(val)
                  }
                >
                  {enableSurveyFormInWelcomeMenu && (
                    <AudienceContainer
                      icon={SHARED_SVGS.Filter}
                      onAdd={() => {
                        setSurveyFormModalType('welcomeMenu');
                        setOpenModal({
                          type: 'surveyForms',
                          isOpen: true,
                        });
                      }}
                      hideClear={selectedSegments.length === 0}
                      onClear={() => {
                        setSelectedSegments([]);
                      }}
                      heading={'Survey Form'}
                    >
                      {selectedSurveyFormsInWelcomeMenu.length > 0 ? (
                        <div className="message-bots-default-setting-body-audience-tags">
                          {selectedSurveyFormsInWelcomeMenu.map(
                            (item, index) => (
                              <div
                                className="message-bots-default-setting-body-audience-tag primary-font-regular"
                                key={item.id || index}
                              >
                                {item.name}
                                <img
                                  src={SHARED_SVGS.CloseIconSmallGrey}
                                  alt=""
                                  onClick={() =>
                                    removeWelcomeMenuSurveyFormItem(item.id)
                                  }
                                />
                              </div>
                            )
                          )}
                        </div>
                      ) : (
                        <div className="empty-audience-state primary-font-regular seller-font-regular">
                          <img
                            src={SHARED_SVGS.InfoIcon}
                            alt=""
                            width={16}
                            height={16}
                          />{' '}
                          No survey forms added
                        </div>
                      )}
                    </AudienceContainer>
                    // <SearchableDropdown
                    //   fetchOptions={fetchData}
                    //   onChange={(selected) =>
                    //     setSelectedSurveyFormsInWelcomeMenu({
                    //       id: selected.id,
                    //       name: selected.title,
                    //     })
                    //   }
                    //   value={{
                    //     id: selectedSurveyFormsInWelcomeMenu?.id,
                    //     title: selectedSurveyFormsInWelcomeMenu?.name,
                    //   }}
                    //   placeholder="Select Survey Form"
                    // />
                  )}
                </MessageBotSettingContainer>
                <MessageBotSettingContainer
                  title="Survey Form in Support Menu"
                  description={`Include the survey option within the Customer Support menu. Ideal for capturing feedback after issue resolution, support interactions, or specific service-related flows.`}
                  showSwitchButton={true}
                  switchButtonCurrentState={enableSurveyFormInSupportMenu}
                  onToggleSwitchButton={(val) =>
                    setEnableSurveyFormInSupportMenu(val)
                  }
                >
                  {enableSurveyFormInSupportMenu && (
                    <AudienceContainer
                      icon={SHARED_SVGS.Filter}
                      onAdd={() => {
                        setOpenModal({
                          type: 'surveyForms',
                          isOpen: true,
                        });
                        setSurveyFormModalType('supportMenu');
                      }}
                      hideClear={selectedSegments.length === 0}
                      onClear={() => {
                        setSelectedSegments([]);
                      }}
                      heading={'Survey Form'}
                    >
                      {selectedSurveyFormsInSupportMenu.length > 0 ? (
                        <div className="message-bots-default-setting-body-audience-tags">
                          {selectedSurveyFormsInSupportMenu.map(
                            (item, index) => (
                              <div
                                className="message-bots-default-setting-body-audience-tag primary-font-regular"
                                key={item.id || index}
                              >
                                {item.name}
                                <img
                                  src={SHARED_SVGS.CloseIconSmallGrey}
                                  alt=""
                                  onClick={() =>
                                    removeSupportMenuSurveyFormItem(item.id)
                                  }
                                />
                              </div>
                            )
                          )}
                        </div>
                      ) : (
                        <div className="empty-audience-state primary-font-regular seller-font-regular">
                          <img
                            src={SHARED_SVGS.InfoIcon}
                            alt=""
                            width={16}
                            height={16}
                          />{' '}
                          No survey forms added
                        </div>
                      )}
                    </AudienceContainer>
                    // <SearchableDropdown
                    //   fetchOptions={fetchData}
                    //   onChange={(selected) =>
                    //     setSelectedSurveyFormsInSupportMenu({
                    //       id: selected.id,
                    //       name: selected.title,
                    //     })
                    //   }
                    //   value={{
                    //     id: selectedSurveyFormsInSupportMenu?.id,
                    //     title: selectedSurveyFormsInSupportMenu?.name,
                    //   }}
                    //   placeholder="Select Survey Form"
                    // />
                  )}
                </MessageBotSettingContainer>
              </>
            )}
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
              setAddedAudienceToastState({
                displayToast: true,
                toastMessage: `${
                  [...selectedSegments, ...selectedRoutes].length
                } Segments added successfully`,
              });

              setSelectedSegments(
                [...selectedSegments, ...selectedRoutes].map((item) => ({
                  id: item.id,
                  name: item.name,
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
            onAddCustomer={(num) => {
              if (num <= 0) return;
              setAddedAudienceToastState({
                displayToast: true,
                toastMessage: `${num} Dynamic Segments added successfully`,
              });
            }}
          />
        </DrawerWrapperNew>
      )}
      {openModal.type === 'surveyForms' && openModal.isOpen && (
        <DrawerWrapperNew
          open={true}
          onClose={() => {
            setSurveyFormModalType('');
            setOpenModal({
              isOpen: false,
              type: '',
            });
          }}
          width={'40%'}
        >
          <SurveyFormList
            onClose={() => {
              setSurveyFormModalType('');
              setOpenModal({
                isOpen: false,
                type: '',
              });
            }}
            selectedSurveyFormList={
              surveyFormModalType === 'supportMenu'
                ? selectedSurveyFormsInSupportMenu
                : selectedSurveyFormsInWelcomeMenu
            }
            setSelectedSurveyFormList={
              surveyFormModalType === 'supportMenu'
                ? setSelectedSurveyFormsInSupportMenu
                : setSelectedSurveyFormsInWelcomeMenu
            }
            onAddCustomer={(num) => {
              if (num <= 0) return;
              setAddedAudienceToastState({
                displayToast: true,
                toastMessage: `${num} Survey Forms added successfully`,
              });
            }}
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
            dispatch(updateSearchActive(false));
            dispatch(updateSearchKey(''));
          }}
          width={'40%'}
        >
          <CustomerSelection
            onClose={() => {
              setOpenModal({
                isOpen: false,
                type: '',
              });
              dispatch(updateSearchActive(false));
              dispatch(updateSearchKey(''));
            }}
            selectedCustomers={selectedCustomers}
            setSelectedCustomers={setSelectedCustomers}
            onAddCustomer={(num) => {
              if (num <= 0) return;
              setAddedAudienceToastState({
                displayToast: true,
                toastMessage: `${num} Customers added successfully`,
              });
            }}
          />
        </DrawerWrapperNew>
      )}
      {actionToastData.visibility && (
        <ToastNew
          open={actionToastData.visibility}
          type={actionToastData.type}
          onClose={() => dispatch(updateActionToastDataVisibility(false))}
          message={actionToastData.title}
        />
      )}

      {addedAudienceToastState.displayToast && (
        <div className="message-bot-custom-setting-toast">
          <img src={SHARED_SVGS.TickDoneCheckGreen} alt="" />
          <span className="primary-font-regular">
            {addedAudienceToastState.toastMessage}
          </span>
        </div>
      )}
    </>
  );
};
