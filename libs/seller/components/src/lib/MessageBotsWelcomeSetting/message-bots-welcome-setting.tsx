import React, { useRef } from 'react';
import './message-bots-welcome-setting.scss';
import { ZoButton, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import { ALL_ROUTES, SHARED_SVGS, useOuterClick } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { MessageBotSettingContainer } from '../message-bot-setting-container';
import { useMessageBotWelcomeSetting } from './use-message-bot-welcome-setting';
import { Switch } from '@mui/material';
import { styled } from '@mui/material/styles';
import { TailSpin } from 'react-loader-spinner';
import Popup from 'reactjs-popup';
import { PopupActions } from 'reactjs-popup/dist/types';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { BotSettingsOptionInfo } from '@zonofi/seller-rtk-store';
import { MarkdownEditor } from '../markdown-editor/markdown-editor';
import { WelcomeBotWhatsappPreviewScreen } from './welcome-bot-whatsapp-preview-screen';
import { BotDraggableMenuItem } from '../bot-draggable-menu-item';
import { IOSSwitch } from '../Ios-swtich';

const DraggableMenuItem = ({
  item,
  remainingListOfOptions,
  onRemove,
  onChangeOption,
  isPlatForm,
  selectedLanguage,
  updateSelectedOptionDescription,
}: {
  item: BotSettingsOptionInfo;
  isPlatForm?: string;
  remainingListOfOptions: BotSettingsOptionInfo[];
  onRemove: () => void;
  onChangeOption: (newId: string) => void;
  selectedLanguage:
    | keyof BotSettingsOptionInfo['title']
    | keyof BotSettingsOptionInfo['description'];
  updateSelectedOptionDescription: (value: string, type: string) => void;
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: item?.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  const [isOpen, setIsOpen] = React.useState(false);

  const dropdownRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.message-bot-welcome-menu')) return;
    setIsOpen(false);
  });

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="message-bots-welcome-setting-body-menu-item"
    >
      <SHARED_SVGS.DragHandle
        {...attributes}
        {...listeners}
        className={`message-bots-welcome-setting-body-menu-item-drag ${
          isDragging ? 'dragging' : ''
        }`}
      />
      <div className="message-bots-welcome-setting-body-menu-item-inputs">
        <div className="message-bot-welcome-menu" ref={dropdownRef}>
          <ZoInputText
            name="menu-option-title"
            onBlur={() => {}}
            inputFieldProps={{
              name: 'Name',
              readOnly: isPlatForm === 'false' ? false : true,
              value: item?.title?.[selectedLanguage],
              onChange: (e) => {
                if (e?.target?.value?.length < 25) {
                  updateSelectedOptionDescription(e?.target?.value, 'title');
                }
              },
              onClick: () => {
                setIsOpen(true);
              },
            }}
            endAdornment={
              <div
                className="message-bot-welcome-menu-endAdornment"
                onClick={() => {
                  setIsOpen(!isOpen);
                }}
              >
                <div style={{ color: '#8c8c8c' }}>
                  {item?.title?.[selectedLanguage]?.length}/24
                </div>
                <img
                  src={
                    isOpen
                      ? SHARED_SVGS?.SelectArrowDown
                      : SHARED_SVGS?.SelectArrowUp
                  }
                  width={22}
                  height={22}
                  alt="menu-options"
                />
              </div>
            }
          />
          {isOpen && (
            <div className="message-bot-welcome-menu__input-container">
              {remainingListOfOptions?.map((each) => (
                <div
                  className="message-bot-welcome-menu__input-container-each"
                  onClick={() => {
                    onChangeOption(each?.id);
                  }}
                >
                  <span className="primary-font-regular">
                    {each?.title?.[selectedLanguage]}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <ZoInputText
          name="menu-option-description"
          onBlur={(e) => {}}
          inputFieldProps={{
            name: 'Name',
            value: item?.description?.[selectedLanguage],

            onChange: (e) => {
              if (e?.target?.value?.length < 73) {
                updateSelectedOptionDescription(
                  e?.target?.value,
                  'description'
                );
              }
            },
            style: {
              width: '100%',
            },
          }}
          value={item?.description?.[selectedLanguage]}
          endAdornment={
            <div style={{ color: '#8c8c8c' }}>
              {item?.description?.[selectedLanguage]?.length}/72
            </div>
          }
        />
      </div>
      <div>
        <SHARED_SVGS.DeleteIcon
          width={22}
          height={22}
          onClick={onRemove}
          className="message-bots-welcome-setting-body-menu-item-delete"
          color="#DD360C"
        />
      </div>
    </div>
  );
};
export const MessageBotsWelcomeSetting: React.FC = () => {
  const navigate = useNavigate();
  const ref = useRef<PopupActions>(null);

  const {
    botDetails,
    updateValue,
    openOptionsPopUp,
    setOpenOptionsPopUp,
    fetchBotDetailsAPIResponse,
    onDeleteOption,
    onSaveChanges,
    remainingListOfOptions,
    onAddItemToList,
    selectedOptions,
    setSelectedOptions,
    variableOptions,
    updateSelectedOptions,
    selectedLanguage,
    setSelectedLanguage,
    intentOptions,
    languageOptions,
    isSaveDisabled,
    isPlatForm,
    selectedIntent,
    setSelectIntent,
    botCode,
    setBotCode,
    settingsOptions,
    conditionDragEnd,
    enableSettings,
    handleEnableSettings,
    logicalOperator,
    handleLogicalOperatorChange,
    handleAddCondition,
    handleUpdateValue,
    handleUpdateComparisonOperator,
    handleRemoveCondition,
    setAgentSettings,
    agentSettings,
  } = useMessageBotWelcomeSetting();
  const [messageIsOpen, setMessageIsOpen] = React.useState(false);
  const messageDropDownRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.message-bot-welcome-menu')) return;
    setMessageIsOpen(false);
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIndex = selectedOptions?.findIndex(
        (item) => item.id === active.id
      );
      const newIndex = selectedOptions?.findIndex(
        (item) => item.id === over?.id
      );
      setSelectedOptions(arrayMove(selectedOptions, oldIndex, newIndex));
    }
  };

  return (
    <div className="message-bots-welcome-setting primary-font-regular">
      <div className="message-bots-welcome-setting-header">
        <div
          className="message-bots-welcome-setting-header-title"
          onClick={() => {
            navigate(
              `${ALL_ROUTES.AI_AGENT_WORKFLOWS.path}?tab=${isPlatForm ? 0 : 1}`
            );
          }}
        >
          <img src={SHARED_SVGS.LeftArrowIcon} />
          <span className="primary-font-semibold seller-font-size-sub-heading">
            Welcome Bot Settings
          </span>
        </div>
        <div className="message-bots-welcome-setting-header-btns">
          <ZoButton
            onClick={() => {
              navigate(
                `${ALL_ROUTES.AI_AGENT_WORKFLOWS.path}?tab=${isPlatForm ? 0 : 1}`
              );
            }}
            label={'Cancel'}
            variant="secondary"
            disabled={
              fetchBotDetailsAPIResponse?.isLoading ||
              fetchBotDetailsAPIResponse?.isFetching
            }
          />
          <ZoButton
            onClick={onSaveChanges}
            label={'Save'}
            disabled={
              isSaveDisabled ||
              fetchBotDetailsAPIResponse?.isLoading ||
              fetchBotDetailsAPIResponse?.isFetching
            }
          />
        </div>
      </div>
      <div className="message-bots-welcome-setting-body">
        {fetchBotDetailsAPIResponse?.isLoading ||
        fetchBotDetailsAPIResponse?.isFetching ? (
          <div className="message-bots-welcome-setting-body-loading">
            <TailSpin height={35} width={35} />
          </div>
        ) : (
          <>
            <div className="message-bots-welcome-setting-body-container-wrapper">
              <div className="message-bots-welcome-setting-body-container-wrapper-content">
                <MessageBotSettingContainer
                  title="Bot Name"
                  description="What will be your bot name?"
                >
                  <ZoInputText
                    name="bot-name"
                    placeholder="Welcome Bot"
                    onBlur={() => {}}
                    value={botDetails?.name}
                    disabled={true}
                    onKeyDown={(e, val) => updateValue('name', val)}
                  />
                  <div className="message-bot-welcome-setting-top-container-language">
                    <div className="message-bot-welcome-setting-top-container-language-top">
                      <div className="message-bot-welcome-setting-top-container-language-top-container">
                        <div className="primary-font-semibold seller-font-size-medium">
                          Language
                        </div>
                        <div className="primary-font-regular seller-font-size-regular message-bot-welcome-setting-top-container-language-top-container-description">
                          Choose language for your message template.
                        </div>
                      </div>
                      <ZoSelect
                        placeholder="Select Language"
                        onBlur={() => {}}
                        options={languageOptions}
                        value={selectedLanguage}
                        onSelectValue={(val) => {
                          setSelectedLanguage(val);
                        }}
                        renderValue={(selected) => {
                          const label = languageOptions?.find(
                            (item) => item?.value === selected
                          )?.label;
                          return (
                            <span className="primary-font-regular seller-font-size-medium">
                              {label || selected}
                            </span>
                          );
                        }}
                      />
                    </div>
                    {isPlatForm === 'false' && (
                      <div className="message-bot-welcome-setting-top-container-language-top">
                        <div className="message-bot-welcome-setting-top-container-language-top-container">
                          <div className="primary-font-semibold seller-font-size-medium">
                            Bot Intent
                          </div>
                          <div className="primary-font-regular seller-font-size-regular message-bot-welcome-setting-top-container-language-top-container-description">
                            Choose a message intent type.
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
                    )}
                  </div>
                </MessageBotSettingContainer>

                <MessageBotSettingContainer
                  title="Agent Settings"
                  description="Business-to-Business (B2B) Integration Process"
                  showSwitchButton={false}
                  switchButtonCurrentState={agentSettings}
                  onToggleSwitchButton={(val) => setAgentSettings(val)}
                  showLogicalConditionDropdown={false}
                >
                  <div
                    className="agent-settings-container"
                    style={{ display: 'flex', justifyContent: 'space-between' }}
                  >
                    <span className="primary-font-regular">
                      B2C Order agent
                    </span>
                    <IOSSwitch
                      checked={agentSettings}
                      onChange={(e) => setAgentSettings?.(e.target.checked)}
                    />
                  </div>
                </MessageBotSettingContainer>

                <MessageBotSettingContainer
                  title="Start Bot Condition"
                  description="Enter the text for your message in the language that you’ve selected."
                  showSwitchButton={isPlatForm === 'true' ? false : true}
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
                      onDragEnd={conditionDragEnd}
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
                <div className="message-bots-welcome-setting-body-container-message">
                  <MarkdownEditor
                    text={botDetails?.message?.[selectedLanguage]}
                    setText={(val) => updateValue('message', val)}
                    variableOptions={variableOptions}
                    title="Message"
                    description="Enter the text for your message in the language that you've selected."
                    placeholder={
                      selectedLanguage === 'en'
                        ? 'Enter text in English'
                        : 'Enter text in Hindi'
                    }
                  />
                </div>
                <MessageBotSettingContainer
                  title="Menu"
                  description="Create buttons that let customers respond to your message or take action."
                >
                  <div className="message-bots-welcome-setting-body-menu">
                    <DndContext
                      sensors={sensors}
                      collisionDetection={closestCenter}
                      onDragEnd={handleDragEnd}
                    >
                      <SortableContext
                        items={selectedOptions}
                        strategy={verticalListSortingStrategy}
                      >
                        {selectedOptions?.map((item, index) => (
                          <DraggableMenuItem
                            key={index}
                            item={item}
                            remainingListOfOptions={remainingListOfOptions}
                            selectedLanguage={selectedLanguage}
                            onRemove={() => onDeleteOption(item?.id)}
                            onChangeOption={(newId) => {
                              updateSelectedOptions(item?.id, newId);
                            }}
                            isPlatForm={isPlatForm}
                            updateSelectedOptionDescription={(
                              updateDescriptionValue,
                              selectedType
                            ) => {
                              setSelectedOptions((prev) =>
                                prev.map((opt) =>
                                  opt.id === item?.id
                                    ? {
                                        ...opt,
                                        [selectedType]: {
                                          ...opt[selectedType],
                                          [selectedLanguage]:
                                            updateDescriptionValue, // updates en or hi
                                        },
                                      }
                                    : opt
                                )
                              );
                            }}
                          />
                        ))}
                        {remainingListOfOptions?.length !== 0 && (
                          <div className="message-bots-welcome-setting-body-menu-item">
                            <Popup
                              open={openOptionsPopUp}
                              ref={ref}
                              trigger={
                                <div>
                                  <ZoButton
                                    label={'Add Button'}
                                    variant="secondary"
                                    size="small"
                                    startIcon={
                                      <SHARED_SVGS.AddCircleUnfilled color="#33a7e8" />
                                    }
                                    onClick={() => {
                                      setOpenOptionsPopUp(!openOptionsPopUp);
                                    }}
                                  />
                                </div>
                              }
                              on={['click']}
                              position={'top left'}
                              arrow={false}
                              closeOnDocumentClick={true}
                            >
                              <div
                                className="message-bots-welcome-setting-options-menu"
                                style={{ background: '#fff' }}
                              >
                                {remainingListOfOptions?.map((i, index) => {
                                  return (
                                    <div
                                      className="item"
                                      key={index}
                                      onClick={() => onAddItemToList(i)}
                                    >
                                      <img
                                        src={SHARED_SVGS.ExternalBlack}
                                        alt=""
                                      />
                                      <span className="primary-font-regular seller-font-size-medium">
                                        {i?.title?.[selectedLanguage]}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            </Popup>
                          </div>
                        )}
                      </SortableContext>
                    </DndContext>
                  </div>
                </MessageBotSettingContainer>
              </div>
            </div>
            <WelcomeBotWhatsappPreviewScreen
              menuOptions={selectedOptions?.map((item) => {
                return {
                  title: item?.title?.[selectedLanguage] || '',
                  description: item?.description?.[selectedLanguage],
                };
              })}
            />
          </>
        )}
      </div>
    </div>
  );
};
