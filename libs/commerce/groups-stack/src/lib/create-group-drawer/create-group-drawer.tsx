import { Drawer } from '@mui/material';
import {
  CustomerGroupType,
  DynamicSegmentRule,
  FolderItem,
} from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
  globalStyles,
  SHARED_SVGS,
  Hoverable,
} from '@zonofi/shared';
import React from 'react';
import { Radio, Button, IconButton } from '@mui/material';
import './create-group-drawer.scss';
import {
  GetString,
  ZoButton,
  ZoInputText,
  ZoInputTextArea,
  ZoSelect,
} from '@zonofi/zo-components';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { useCreateGroup } from './hooks/use-create-group-drawer';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import emojiData from '@emoji-mart/data';
import FolderSelect from '../folder-select/folder-select';
import Picker from '@emoji-mart/react';
import _ from 'lodash';
import { v4 as uuidv4 } from 'uuid';

interface CreateGroupDrawerProps {
  createGroupDrawerState: {
    open: boolean;
    type: CustomerGroupType;
    groupId: string;
    isEdit: boolean;
  };
  setCreateGroupDrawerState: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      type: CustomerGroupType;
      groupId: string;
      isEdit: boolean;
    }>
  >;
  selectedCustomerGroupType: CustomerGroupType;
  onCreateGroup: (payload: {
    name: string;
    description: string;
    emojiId: string;
    customerGroupType: CustomerGroupType;
    segmentRules?: DynamicSegmentRule[];
    isAutomatic?: boolean;
  }) => void;
  onUpdateGroup: (payload: {
    name: string;
    description: string;
    emojiId: string;
    customerGroupType: CustomerGroupType;
    groupId: string;
    segmentRules?: DynamicSegmentRule[];
    isAutomatic?: boolean;
  }) => void;
  selectedGroupId: string;
  setSelectedGroupId: React.Dispatch<React.SetStateAction<string>>;
  folders: FolderItem[];
  onCreateFolder: (payload: {
    name: string;
    parentId: string;
    type: CustomerGroupType;
  }) => void;
}

export const extractGroupIds = (folders: FolderItem[]): string[] => {
  const groupIds: string[] = [];

  const traverse = (folderList: FolderItem[]): void => {
    folderList.forEach((folder) => {
      if (folder.customerGroups?.length) {
        groupIds.push(...folder.customerGroups.map((g) => g.id));
      }
      if (folder.subFolders?.length) {
        traverse(folder.subFolders);
      }
    });
  };

  traverse(folders);
  return groupIds;
};

export const CreateGroupDrawer: React.FC<CreateGroupDrawerProps> = ({
  createGroupDrawerState,
  setCreateGroupDrawerState,
  selectedCustomerGroupType,
  onCreateGroup,
  onUpdateGroup,
  selectedGroupId,
  setSelectedGroupId,
  folders,
  onCreateFolder,
}) => {
  const {
    emojiPickerShown,
    groupDescription,
    setGroupDescription,
    handleEmojiInsertion,
    setEmojiPickerShown,
    emoji,
    pickerRef,
    groupName,
    setGroupName,
    isAutomatic,
    setIsAutomatic,
    onChange,
    segmentDetailsState,
    metricOptions,
    getMetricOperator,
    applyFilterButttonStatus,
    handleDragEnd,
    isButtonDisable,
    customerGroupRules,
  } = useCreateGroup({
    createGroupDrawerState,
    setSelectedGroupId,
    groupId: extractGroupIds(folders)?.includes(createGroupDrawerState?.groupId)
      ? createGroupDrawerState?.groupId
      : '',
  });

  const type =
    selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE'
      ? 'Group'
      : selectedCustomerGroupType === 'ROUTE'
        ? 'Route'
        : 'Segment';

  return (
    <Drawer
      open={createGroupDrawerState.open}
      onClose={() => {
        setCreateGroupDrawerState({
          open: false,
          type: 'ROUTE',
          groupId: '',
          isEdit: true,
        });
      }}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          height: '100vh',
          overflow: 'hidden',
          zIndex: 999999,
          backgroundColor: '#ecf0f4',
        },
      }}
    >
      <div className="create-group-form-header">
        <GetString
          text={
            !_.isEmpty(createGroupDrawerState?.groupId) &&
            extractGroupIds(folders)?.includes(createGroupDrawerState?.groupId)
              ? createGroupDrawerState?.isEdit
                ? `Update ${type}`
                : `${type} Details`
              : `Create New ${type}`
          }
          fontStyle="semibold"
          fontSize="14px"
        />

        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
            gap: 16,
          }}
        >
          {!createGroupDrawerState?.isEdit && (
            <Button
              variant="outlined"
              startIcon={
                <CustomSvg
                  svg={SHARED_SVGS.EditIcon}
                  colors={{
                    fill: '#32A7E8',
                  }}
                  height={20}
                  width={20}
                />
              }
              onClick={() => {
                setCreateGroupDrawerState({
                  open: true,
                  type: selectedCustomerGroupType,
                  groupId: createGroupDrawerState?.groupId,
                  isEdit: true,
                });
              }}
              sx={{
                color: '#33A7E8',
                textTransform: 'none',
                borderColor: '#33A7E8',
                width: '77px',
                height: '36px',
                fontSize: {
                  xs: 14,
                  sm: 14,
                  md: 14,
                  lg: 14,
                  xl: 16,
                },
              }}
            >
              <span className="primary-font-semibold">Edit</span>
            </Button>
          )}
          <CustomSvg
            svg={SHARED_SVGS.CloseIconNewComp}
            colors={{
              fill: '#262626',
            }}
            className={`create-group-drawer-close-button`}
            onClick={() => {
              setCreateGroupDrawerState({
                open: false,
                type: 'ROUTE',
                groupId: '',
                isEdit: true,
              });
            }}
          />
        </div>
      </div>

      <div style={{ overflowY: 'scroll', maxHeight: '82%' }}>
        <div className="create-route-panel">
          <GetString
            text={`${type} Details`}
            fontSize="16px"
            fontColor="#262626"
            fontStyle="semibold"
            style={{
              ...(!createGroupDrawerState?.isEdit ? globalStyles.mB16 : {}),
            }}
          />

          {createGroupDrawerState?.isEdit ? (
            <>
              <GetString
                text={`Provide ${type} name, a short description to define this ${type}’s purpose and usage.`}
                fontColor="#8C8C8C"
                fontSize="14px"
                style={{ marginTop: '2px' }}
              />
              <div style={{ ...globalStyles.mT16 }}>
                <ZoInputText
                  title={`${type} name`}
                  name={`${type}Name`}
                  value={groupName}
                  focusInput={true}
                  placeholder="Enter text in english"
                  required={true}
                  startAdornment={
                    <div
                      onClick={() => {
                        setEmojiPickerShown(true);
                      }}
                      className="emoji-button create__group-emoji"
                    >
                      <span className="emoji-char">{emoji}</span>
                      <KeyboardArrowDown fontSize="small" />
                    </div>
                  }
                  endAdornment={
                    <span className="group-name-count primary-font-regular">
                      {groupName?.length}/20
                    </span>
                  }
                  inputFieldProps={{
                    name: '',
                    value: groupName,
                    onChange: (e) => {
                      if (e.target.value.length <= 20) {
                        setGroupName(e.target.value);
                      }
                    },
                  }}
                  onFocus={() => {}}
                  onBlur={(val) => {}}
                />
              </div>
              {emojiPickerShown && (
                <div
                  className="input__emoji-picker"
                  ref={pickerRef}
                  style={{ left: 'unset' }}
                >
                  {React.cloneElement(
                    <Picker
                      data={emojiData}
                      theme={'light'}
                      previewPosition={'none'}
                    />,
                    {
                      onEmojiSelect: handleEmojiInsertion,
                    }
                  )}
                </div>
              )}

              <div style={{ ...globalStyles.mT16 }}>
                <ZoInputTextArea
                  title={'Description'}
                  value={groupDescription}
                  placeholder={`Enter description`}
                  maxRows={4}
                  onChange={(e) => {
                    setGroupDescription(e.target.value);
                  }}
                  inputFieldProps={{
                    value: groupDescription,
                    maxLength: 250,
                  }}
                  inputTextAreaStyle={{
                    height: 'auto',
                    minHeight: '60px',
                    overflow: 'scroll',
                  }}
                  required={true}
                />

                <FolderSelect
                  options={folders}
                  selectedId={
                    selectedGroupId && !_.isEmpty(selectedGroupId)
                      ? selectedGroupId
                      : folders?.[0]?.id
                  }
                  onSelect={(id) => setSelectedGroupId(id)}
                  onCreate={({ name, parentId, type }) =>
                    onCreateFolder({ name, parentId, type })
                  }
                  createType={selectedCustomerGroupType}
                />
              </div>
            </>
          ) : (
            <div
              style={{
                gap: 16,
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
              }}
            >
              <div>
                <GetString
                  text={'Group Name*'}
                  fontColor="#8C8C8C"
                  fontSize="14px"
                />
                <GetString
                  text={`${emoji} ${groupName}`}
                  fontColor="#262626"
                  fontSize="16px"
                />
              </div>
              <div>
                <GetString
                  text={'Assign to Folder'}
                  fontColor="#8C8C8C"
                  fontSize="14px"
                />
                <GetString
                  text={
                    folders
                      .flatMap((f) => {
                        const flatten = (nodes: FolderItem[]): FolderItem[] =>
                          nodes.reduce(
                            (acc, x) => [...acc, x, ...flatten(x.subFolders)],
                            [] as FolderItem[]
                          );
                        return flatten(folders);
                      })
                      .find((f) => f.id === selectedGroupId)?.name || ''
                  }
                  fontColor="#262626"
                  fontSize="16px"
                />
              </div>

              <div>
                <GetString
                  text={'Description'}
                  fontColor="#8C8C8C"
                  fontSize="14px"
                />
                <GetString
                  text={groupDescription}
                  fontColor="#262626"
                  fontSize="16px"
                />
              </div>
            </div>
          )}
        </div>
        {selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE' && (
          <div className="create-route-panel group-type-section">
            <GetString
              text={`Group Type`}
              fontSize="16px"
              fontColor="#262626"
              fontStyle="semibold"
              style={{ marginBottom: '2px' }}
            />
            <GetString
              text={`Defines how a group is assigned:`}
              fontColor="#8C8C8C"
              fontSize="14px"
            />
            {createGroupDrawerState?.isEdit ? (
              <>
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                    marginTop: '16px',
                    gap: '12px',
                    justifyContent: 'space-around',
                  }}
                >
                  <Hoverable style={{ display: 'flex', flex: 1 }}>
                    {(hovered) => (
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlCenter,
                          width: '100%',
                          height: 48,
                          ...(isAutomatic
                            ? {
                                border: '1.5px solid #32A7E8',
                                backgroundColor: '#ebf6fd',
                              }
                            : {
                                border: hovered
                                  ? '1.5px solid #32A7E8'
                                  : '1px solid #D9D9D9',
                              }),
                          padding: '0px 12px',
                          borderRadius: 8,

                          cursor: 'pointer',
                        }}
                        onClick={() => {
                          setIsAutomatic(true);
                        }}
                      >
                        <Radio
                          checked={isAutomatic}
                          size="small"
                          value={'Automatic'}
                          sx={{
                            height: 24,
                            width: 24,
                          }}
                          style={{
                            padding: '0px',
                            color: `${!isAutomatic ? '#758195' : '#32A7E8'}`,
                          }}
                        />
                        <GetString
                          text={'Automatic'}
                          fontSize="14px"
                          style={{ margin: '0px 6px 4px 6px' }}
                        />
                        <img src={SHARED_SVGS.Automatic} alt="" />
                      </div>
                    )}
                  </Hoverable>

                  <Hoverable style={{ display: 'flex', flex: 1 }}>
                    {(hovered) => (
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlCenter,
                          width: '100%',
                          ...(!isAutomatic
                            ? {
                                border: '2px solid #32A7E8',
                                backgroundColor: '#ebf6fd',
                              }
                            : {
                                border: hovered
                                  ? '2px solid #32A7E8'
                                  : '1px solid #D9D9D9',
                              }),
                          height: 48,
                          padding: '0px 12px',
                          borderRadius: 12,
                          cursor: 'pointer',
                        }}
                        onClick={() => {
                          setIsAutomatic(false);
                        }}
                      >
                        <Radio
                          checked={!isAutomatic}
                          size="small"
                          value={'Change Manually'}
                          sx={{
                            height: 24,
                            width: 24,
                          }}
                          style={{
                            padding: '0px',
                            color: `${isAutomatic ? '#758195' : '#32A7E8'}`,
                          }}
                        />
                        <GetString
                          text={'Change Manually'}
                          fontSize="14px"
                          style={{ margin: '0px 6px 4px 6px' }}
                        />
                        <img src={SHARED_SVGS.Manual} alt="" />
                      </div>
                    )}
                  </Hoverable>
                </div>

                {isAutomatic && (
                  <>
                    <DragDropContext onDragEnd={handleDragEnd}>
                      <Droppable droppableId="segmentRules">
                        {(provided) => (
                          <div
                            className="segment-rules-container"
                            {...provided.droppableProps}
                            ref={provided.innerRef}
                          >
                            {segmentDetailsState?.segmentRules?.map(
                              (rules, index) => {
                                return (
                                  <>
                                    <Draggable
                                      key={rules.id}
                                      draggableId={rules.id}
                                      index={index}
                                    >
                                      {(provided, snapshot) => (
                                        <div
                                          className={`segment-rules-item ${
                                            snapshot.isDragging
                                              ? 'dragging'
                                              : ''
                                          }`}
                                          ref={provided.innerRef}
                                          {...provided.draggableProps}
                                          {...provided.dragHandleProps}
                                        >
                                          <img
                                            src={SHARED_SVGS.GroupIcon}
                                            style={{
                                              width: '20px',
                                              ...globalStyles.mT16,
                                            }}
                                            alt=""
                                          />
                                          <div
                                            style={{
                                              ...globalStyles.displayFlex,
                                              ...globalStyles.flexColumn,
                                              width: '100%',
                                              ...globalStyles.mL8,
                                              ...globalStyles.mR8,
                                              gap: '8px',
                                            }}
                                          >
                                            <ZoSelect
                                              title=""
                                              value={rules.metricName}
                                              options={metricOptions?.metricNames?.map(
                                                (x) => ({
                                                  label: x?.label,
                                                  value: x?.label,
                                                })
                                              )}
                                              placeholder="Select Filter"
                                              onSelectValue={(selctedValue) => {
                                                const filteredSegments =
                                                  segmentDetailsState?.segmentRules?.map(
                                                    (item, ind) => {
                                                      if (index === ind) {
                                                        return {
                                                          ...item,
                                                          metricId:
                                                            metricOptions?.metricNames?.find(
                                                              (x) =>
                                                                x?.label ===
                                                                selctedValue
                                                            )?.value,
                                                          metricName:
                                                            selctedValue,
                                                        };
                                                      } else {
                                                        return item;
                                                      }
                                                    }
                                                  );
                                                onChange(
                                                  'segmentRules',
                                                  filteredSegments
                                                );
                                              }}
                                              customInputStyle={{
                                                width: '100%',
                                                backgroundColor: '#fff',
                                              }}
                                              required={true}
                                            />
                                            {metricOptions?.metrics?.[
                                              rules?.metricId
                                            ]?.requiresTimePeriod && (
                                              <ZoSelect
                                                title=""
                                                value={
                                                  rules?.metricPeriod &&
                                                  !_.isEmpty(
                                                    rules?.metricPeriod
                                                  )
                                                    ? `Last ${rules?.metricPeriod} Days`
                                                    : ''
                                                }
                                                options={
                                                  metricOptions?.metrics?.[
                                                    rules?.metricId
                                                  ]?.metricDays
                                                    ? metricOptions?.metrics?.[
                                                        rules?.metricId
                                                      ]?.metricDays?.map(
                                                        (x) => ({
                                                          label: x?.label,
                                                          value: x?.label,
                                                        })
                                                      )
                                                    : []
                                                }
                                                placeholder="Select Days"
                                                onSelectValue={(
                                                  selctedValue
                                                ) => {
                                                  const filteredSegments =
                                                    segmentDetailsState?.segmentRules?.map(
                                                      (item, ind) => {
                                                        if (index === ind) {
                                                          return {
                                                            ...item,
                                                            metricPeriod:
                                                              metricOptions?.metrics?.[
                                                                rules?.metricId
                                                              ]?.metricDays?.find(
                                                                (x) =>
                                                                  x?.label ===
                                                                  selctedValue
                                                              )?.value,
                                                          };
                                                        } else {
                                                          return item;
                                                        }
                                                      }
                                                    );
                                                  onChange(
                                                    'segmentRules',
                                                    filteredSegments
                                                  );
                                                }}
                                                customInputStyle={{
                                                  width: '100%',
                                                  backgroundColor: '#fff',
                                                }}
                                                required={true}
                                              />
                                            )}

                                            <div
                                              style={{
                                                ...globalStyles.displayFlex,
                                                ...globalStyles.flexRowAlCenter,
                                              }}
                                            >
                                              <ZoSelect
                                                title=""
                                                value={
                                                  rules?.operator &&
                                                  !_.isEmpty(rules?.operator)
                                                    ? getMetricOperator(
                                                        rules?.operator
                                                      )
                                                    : ''
                                                }
                                                options={
                                                  metricOptions?.metrics?.[
                                                    rules?.metricId
                                                  ]?.metricOperator
                                                    ? metricOptions?.metrics?.[
                                                        rules?.metricId
                                                      ]?.metricOperator.map(
                                                        (x) => ({
                                                          label: x?.label,
                                                          value: x?.label,
                                                        })
                                                      )
                                                    : []
                                                }
                                                placeholder="Operator"
                                                onSelectValue={(
                                                  selctedValue
                                                ) => {
                                                  const filteredSegments =
                                                    segmentDetailsState?.segmentRules?.map(
                                                      (item, ind) => {
                                                        if (index === ind) {
                                                          return {
                                                            ...item,
                                                            operator:
                                                              metricOptions?.metrics?.[
                                                                rules?.metricId
                                                              ]?.metricOperator?.find(
                                                                (x) =>
                                                                  x?.label ===
                                                                  selctedValue
                                                              )?.value,
                                                            ...(selctedValue ===
                                                            'In Between (-)'
                                                              ? {
                                                                  metricValue:
                                                                    '',
                                                                }
                                                              : {
                                                                  valueFrom: '',
                                                                  valueTo: '',
                                                                }),
                                                          };
                                                        } else {
                                                          return item;
                                                        }
                                                      }
                                                    );
                                                  onChange(
                                                    'segmentRules',
                                                    filteredSegments
                                                  );
                                                }}
                                                customInputStyle={{
                                                  width: '100%',
                                                  backgroundColor: '#fff',
                                                  marginRight: '6px',
                                                }}
                                                required={true}
                                              />
                                              {rules?.operator === 'BETWEEN' ? (
                                                <div
                                                  style={{
                                                    ...globalStyles.displayFlex,
                                                    ...globalStyles.flexRowAlCenter,
                                                  }}
                                                >
                                                  <div
                                                    style={{
                                                      width: '50%',
                                                      ...globalStyles.mL8,
                                                    }}
                                                  >
                                                    <ZoInputText
                                                      name="metricValueFrom"
                                                      value={rules?.metricValue}
                                                      inputFieldProps={{
                                                        name: 'metricValueFrom',
                                                        value: rules?.valueFrom,
                                                        onChange: (e) => {
                                                          const filteredSegments =
                                                            segmentDetailsState?.segmentRules?.map(
                                                              (item, ind) => {
                                                                if (
                                                                  index === ind
                                                                ) {
                                                                  return {
                                                                    ...item,
                                                                    valueFrom:
                                                                      e?.target?.value?.toString(),
                                                                  };
                                                                } else {
                                                                  return item;
                                                                }
                                                              }
                                                            );

                                                          onChange(
                                                            'segmentRules',
                                                            filteredSegments
                                                          );
                                                        },

                                                        type: 'number',
                                                      }}
                                                      min={1}
                                                      max={99999999999999}
                                                      required={true}
                                                      onFocus={() => {}}
                                                      onBlur={() => {}}
                                                      placeholder="From"
                                                      containerStyles={{
                                                        backgroundColor: '#fff',
                                                      }}
                                                      customZoInputContainerTitle={{
                                                        paddingBottom: '2px',
                                                        fontWeight: 500,
                                                        lineHeight: '20px',
                                                        fontFamily:
                                                          'Segoe-UI-VF',
                                                      }}
                                                    />
                                                  </div>

                                                  <div
                                                    style={{
                                                      width: '50%',
                                                      ...globalStyles.mL8,
                                                    }}
                                                  >
                                                    <ZoInputText
                                                      name="metricValueTo"
                                                      value={rules?.valueTo}
                                                      inputFieldProps={{
                                                        name: 'metricValueTo',
                                                        value: rules?.valueTo,
                                                        onChange: (e) => {
                                                          const filteredSegments =
                                                            segmentDetailsState?.segmentRules?.map(
                                                              (item, ind) => {
                                                                if (
                                                                  index === ind
                                                                ) {
                                                                  return {
                                                                    ...item,
                                                                    valueTo:
                                                                      e?.target?.value?.toString(),
                                                                  };
                                                                } else {
                                                                  return item;
                                                                }
                                                              }
                                                            );

                                                          onChange(
                                                            'segmentRules',
                                                            filteredSegments
                                                          );
                                                        },

                                                        type: 'number',
                                                      }}
                                                      min={1}
                                                      max={99999999999999}
                                                      required={true}
                                                      onFocus={() => {}}
                                                      onBlur={() => {}}
                                                      placeholder="To"
                                                      containerStyles={{
                                                        backgroundColor: '#fff',
                                                      }}
                                                      customZoInputContainerTitle={{
                                                        paddingBottom: '2px',
                                                        fontWeight: 500,
                                                        lineHeight: '20px',
                                                        fontFamily:
                                                          'Segoe-UI-VF',
                                                      }}
                                                    />
                                                  </div>
                                                </div>
                                              ) : (
                                                <div
                                                  style={{
                                                    width: '40%',
                                                    ...globalStyles.mL8,
                                                  }}
                                                >
                                                  <ZoInputText
                                                    name="metricValue"
                                                    value={rules?.metricValue}
                                                    inputFieldProps={{
                                                      name: 'metricValue',
                                                      value: rules?.metricValue,
                                                      onChange: (e) => {
                                                        const filteredSegments =
                                                          segmentDetailsState?.segmentRules?.map(
                                                            (item, ind) => {
                                                              if (
                                                                index === ind
                                                              ) {
                                                                return {
                                                                  ...item,
                                                                  metricValue:
                                                                    e?.target?.value?.toString(),
                                                                };
                                                              } else {
                                                                return item;
                                                              }
                                                            }
                                                          );

                                                        onChange(
                                                          'segmentRules',
                                                          filteredSegments
                                                        );
                                                      },

                                                      type: 'number',
                                                    }}
                                                    min={1}
                                                    max={99999999999999}
                                                    required={true}
                                                    onFocus={() => {}}
                                                    onBlur={() => {}}
                                                    placeholder="Value"
                                                    containerStyles={{
                                                      backgroundColor: '#fff',
                                                    }}
                                                    customZoInputContainerTitle={{
                                                      paddingBottom: '2px',
                                                      fontWeight: 500,
                                                      lineHeight: '20px',
                                                      fontFamily: 'Segoe-UI-VF',
                                                    }}
                                                  />
                                                </div>
                                              )}
                                            </div>
                                          </div>
                                          {segmentDetailsState?.segmentRules
                                            ?.length > 1 && (
                                            <SHARED_SVGS.DeleteIcon
                                              color={'#DD360C'}
                                              style={{
                                                cursor: 'pointer',
                                                width: '20px',
                                                ...globalStyles.mT12,
                                              }}
                                              onClick={() => {
                                                const newSegmentRules =
                                                  segmentDetailsState?.segmentRules?.filter(
                                                    (item, ind) => index !== ind
                                                  );
                                                onChange(
                                                  'segmentRules',
                                                  newSegmentRules
                                                );
                                              }}
                                            />
                                          )}
                                        </div>
                                      )}
                                    </Draggable>

                                    {segmentDetailsState?.segmentRules
                                      ?.length !==
                                      index + 1 && (
                                      <>
                                        <div className="segment-rules-hr-line" />
                                        <div
                                          style={{
                                            alignSelf: 'center',
                                            ...globalStyles.mB10,
                                          }}
                                        >
                                          <ZoSelect
                                            title=""
                                            value={
                                              rules?.groupOperator &&
                                              !_.isEmpty(rules?.groupOperator)
                                                ? rules?.groupOperator
                                                : 'AND'
                                            }
                                            options={[
                                              { label: 'AND', value: 'AND' },
                                              { label: 'OR', value: 'OR' },
                                            ]}
                                            placeholder=""
                                            selectInputStyle={{
                                              fontSize: '12px',
                                              fontFamily: 'Segoe-UI-SemiBold',
                                              paddingRight: '0px',
                                              border: 'none',
                                            }}
                                            onSelectValue={(selctedValue) => {
                                              const filteredSegments =
                                                segmentDetailsState?.segmentRules?.map(
                                                  (item, ind) => {
                                                    if (index === ind) {
                                                      return {
                                                        ...item,
                                                        groupOperator:
                                                          selctedValue,
                                                      };
                                                    } else {
                                                      return item;
                                                    }
                                                  }
                                                );
                                              onChange(
                                                'segmentRules',
                                                filteredSegments
                                              );
                                            }}
                                            customInputStyle={{
                                              width: '70px',
                                              height: '36px',
                                              marginTop: '-20px',
                                              backgroundColor: '#F0F0F0',
                                              borderRadius: '4px',
                                              fontSize: '12px',
                                              paddingRight: '0px',
                                              border: 'none',
                                              borderColor: 'transparent',
                                              //@ts-ignore
                                              '& .MuiSelect-select': {
                                                paddingRight: '0px !important',
                                                borderColor:
                                                  'transparent !important',
                                              },
                                              //@ts-ignore
                                              '& .MuiOutlinedInput-input': {
                                                paddingRight: '0px !important',
                                              },
                                            }}
                                            fontSize={12}
                                            required={true}
                                          />
                                        </div>
                                      </>
                                    )}
                                  </>
                                );
                              }
                            )}
                            {provided.placeholder}
                          </div>
                        )}
                      </Droppable>
                    </DragDropContext>

                    <Button
                      variant="outlined"
                      startIcon={
                        <img
                          src={SHARED_SVGS.AddCircle}
                          width={18}
                          height={18}
                          alt=""
                        />
                      }
                      onClick={() => {
                        onChange('segmentRules', [
                          ...(segmentDetailsState?.segmentRules ?? []),
                          {
                            id: uuidv4(),
                            metricId: '',
                            metricPeriod: '',
                            operator: '',
                            metricValue: '',
                            metricName: '',
                            groupOperator: 'AND',
                          },
                        ]);
                      }}
                      sx={{
                        color: '#33A7E8',
                        textTransform: 'none',
                        backgroundColor: '#e0f2fe',
                        borderColor: '#33A7E8',
                        width: '135px',
                        marginTop: '12px',
                        fontSize: {
                          xs: 14,
                          sm: 14,
                          md: 14,
                          lg: 14,
                          xl: 16,
                        },
                      }}
                    >
                      <span className="primary-font-semibold">Add Filter</span>
                    </Button>
                  </>
                )}
              </>
            ) : (
              <>
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                    ...globalStyles.mT16,
                    gap: 4,
                  }}
                >
                  <GetString
                    text={isAutomatic ? 'Automatic' : 'Change Manually'}
                    fontSize="16px"
                    fontColor="#000"
                  />
                  {isAutomatic ? (
                    <img src={SHARED_SVGS.Automatic} alt="" />
                  ) : (
                    <img src={SHARED_SVGS.Manual} alt="" />
                  )}
                </div>
                {isAutomatic &&
                  segmentDetailsState?.segmentRules?.length > 0 && (
                    <div className="segment-rule-text">
                      {segmentDetailsState?.segmentRules?.map(
                        (rules, index) => (
                          <>
                            <GetString
                              text={`${
                                metricOptions?.metricNames?.find(
                                  (x) => x?.value === rules?.metricId
                                )?.label
                              } ${getMetricOperator(rules.operator)} ${
                                rules.metricValue
                              }${
                                rules?.metricName ===
                                'Number of days since last order'
                                  ? ''
                                  : rules.metricPeriod &&
                                      !_.isNull(rules.metricPeriod)
                                    ? `in Last ${rules.metricPeriod} days`
                                    : ''
                              }`}
                              fontSize="14px"
                              style={{
                                backgroundColor: '#F5F5F5',
                                border: '1px solid #D9D9D9',
                                padding: '4px 8px',
                                borderRadius: '4px',
                              }}
                            />
                            {segmentDetailsState?.segmentRules?.length !==
                              index + 1 && (
                              <GetString
                                text={rules.groupOperator}
                                fontSize="14px"
                                fontStyle="semibold"
                                style={{ ...globalStyles.mL8 }}
                              />
                            )}
                          </>
                        )
                      )}
                    </div>
                  )}
              </>
            )}
          </div>
        )}

        {createGroupDrawerState?.isEdit && (
          <div
            className="form-actions"
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '1rem',
              paddingLeft: '24px',
              paddingRight: '24px',
              borderTop: '1px solid #e5e7eb',
              display: 'flex',
              justifyContent: 'space-around',
              zIndex: 99,
              margin: 0,
              width: '100%',
              boxSizing: 'border-box',
              backgroundColor: '#132c45',
            }}
          >
            <ZoButton
              className="font-semiBold"
              style={{ width: '50%' }}
              label="Cancel"
              variant="secondary"
              size="medium"
              shape="squared"
              onClick={() => {
                setCreateGroupDrawerState({
                  open: false,
                  type: selectedCustomerGroupType,
                  groupId: '',
                  isEdit: true,
                });
              }}
            />

            <ZoButton
              className="font-semiBold"
              label={'Save'}
              style={{ width: '50%' }}
              variant="primary"
              size="medium"
              shape="squared"
              disabled={
                selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE'
                  ? !applyFilterButttonStatus || !isButtonDisable
                  : !isButtonDisable
              }
              onClick={() => {
                if (
                  !_.isEmpty(createGroupDrawerState?.groupId) &&
                  extractGroupIds(folders)?.includes(
                    createGroupDrawerState?.groupId
                  )
                ) {
                  onUpdateGroup({
                    name: groupName,
                    description: groupDescription,
                    emojiId: emoji,
                    groupId: createGroupDrawerState?.groupId,
                    customerGroupType: selectedCustomerGroupType,
                    segmentRules:
                      isAutomatic &&
                      createGroupDrawerState.type === 'CUSTOMER_LIFE_CYCLE'
                        ? segmentDetailsState?.segmentRules?.map(
                            ({ id, ...rest }) => ({
                              ...rest,
                              ...(id &&
                              customerGroupRules?.map((x) => x?.id).includes(id)
                                ? { id: id }
                                : {}),
                              metricPeriod: metricOptions?.metrics?.[
                                rest?.metricId
                              ]?.requiresTimePeriod
                                ? rest.metricPeriod
                                : null,
                            })
                          )
                        : [],
                    isAutomatic:
                      createGroupDrawerState.type === 'CUSTOMER_LIFE_CYCLE'
                        ? isAutomatic
                        : false,
                  });
                } else {
                  onCreateGroup({
                    name: groupName,
                    description: groupDescription,
                    emojiId: emoji,
                    customerGroupType: selectedCustomerGroupType,
                    segmentRules:
                      isAutomatic &&
                      createGroupDrawerState.type === 'CUSTOMER_LIFE_CYCLE'
                        ? segmentDetailsState?.segmentRules?.map(
                            ({ id, ...rest }, index) => ({
                              ...rest,
                              sequence: index + 1,
                              metricPeriod: metricOptions?.metrics?.[
                                rest?.metricId
                              ]?.requiresTimePeriod
                                ? rest.metricPeriod
                                : null,
                              groupOperator:
                                segmentDetailsState?.segmentRules?.length ===
                                index + 1
                                  ? segmentDetailsState?.segmentRules[index - 1]
                                      ?.groupOperator
                                  : rest?.groupOperator,
                            })
                          )
                        : [],
                    isAutomatic:
                      createGroupDrawerState.type === 'CUSTOMER_LIFE_CYCLE'
                        ? isAutomatic
                        : false,
                  });
                }
              }}
            />
          </div>
        )}
      </div>
    </Drawer>
  );
};
