import React, { useMemo, useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  Box,
  Paper,
  TextField,
  List,
  Select,
  MenuItem,
  FormControl,
  Popover,
  ListItemIcon,
  ListItemText,
  ListItem,
  ListItemButton,
  Popper,
  ClickAwayListener,
  Button,
} from '@mui/material';
import { SelectChangeEvent } from '@mui/material/Select';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import QuestionAnswerOutlinedIcon from '@mui/icons-material/QuestionAnswerOutlined';
import FeaturedPlayListOutlinedIcon from '@mui/icons-material/FeaturedPlayListOutlined';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { ListSurveyFormsResponseData } from '@zonofi/seller-rtk-store';

// Button type enums
enum ButtonTypeEnum {
  URL = 'URL',
  FLOW = 'FLOW',
  QUICK_REPLY = 'QUICK_REPLY',
}

enum ButtonURLSubTypeEnum {
  VIEW_CATALOGUE = 'catalogue_url',
  VIEW_PRODUCT = 'product_url',
  VIEW_ORDER = 'order_url',
  VIEW_CAMPAIGN = 'campaign_url',
  REORDER = 'reorder_url',
  CUSTOM_URL = 'custom_url',
  SURVEY_FORM = 'form_url',
}

// Display texts for button types
const ButtonTypeDisplayText: Record<ButtonTypeEnum, string> = {
  [ButtonTypeEnum.URL]: 'URL',
  [ButtonTypeEnum.FLOW]: 'Flow',
  [ButtonTypeEnum.QUICK_REPLY]: 'Quick Reply',
};

// Button type constraints
const ButtonTypeConstraints: Record<
  ButtonTypeEnum,
  { maxCount: number; description: string }
> = {
  [ButtonTypeEnum.URL]: { maxCount: 2, description: '2 buttons maximum' },
  [ButtonTypeEnum.FLOW]: { maxCount: 1, description: '1 button maximum' },
  [ButtonTypeEnum.QUICK_REPLY]: {
    maxCount: 2,
    description: '2 replies maximum',
  },
};

const ButtonURLSubTypeDisplayText: Record<ButtonURLSubTypeEnum, string> = {
  [ButtonURLSubTypeEnum.VIEW_CATALOGUE]: 'View Catalogue',
  [ButtonURLSubTypeEnum.VIEW_PRODUCT]: 'View Product',
  [ButtonURLSubTypeEnum.VIEW_ORDER]: 'View Order',
  [ButtonURLSubTypeEnum.VIEW_CAMPAIGN]: 'View Campaign',
  [ButtonURLSubTypeEnum.REORDER]: 'Reorder',
  [ButtonURLSubTypeEnum.CUSTOM_URL]: 'Custom URL',
  [ButtonURLSubTypeEnum.SURVEY_FORM]: 'Form URL',
};

const ButtonURLSubTypeURLTemplate: Record<ButtonURLSubTypeEnum, string> = {
  [ButtonURLSubTypeEnum.VIEW_CATALOGUE]:
    'https://mobile.zotok.ai/{{catalogue_url}}',
  [ButtonURLSubTypeEnum.VIEW_PRODUCT]:
    'https://mobile.zotok.ai/{{product_url}}',
  [ButtonURLSubTypeEnum.VIEW_ORDER]: 'https://mobile.zotok.ai/{{order_url}}',
  [ButtonURLSubTypeEnum.VIEW_CAMPAIGN]:
    'https://mobile.zotok.ai/{{campaign_url}}',
  [ButtonURLSubTypeEnum.REORDER]: 'https://mobile.zotok.ai/{{reorder_url}}',
  [ButtonURLSubTypeEnum.CUSTOM_URL]: '',
  [ButtonURLSubTypeEnum.SURVEY_FORM]: 'https://mobile.zotok.ai/{{form_url}}',
};

// Button interface
interface ButtonType {
  type: ButtonTypeEnum;
  text: string;
  url?: string;
  example?: string[];
  _metadata?: {
    urlSubType?: ButtonURLSubTypeEnum;
    isExpanded?: boolean;
  };
}

interface UIButtonType extends ButtonType {
  id: string; // Temporary ID for drag and drop
  _metadata?: {
    urlSubType?: ButtonURLSubTypeEnum;
    isExpanded?: boolean;
    selectedFormId?: string;
  };
}

// Icons for button types
const ButtonTypeIcons: Record<ButtonTypeEnum, React.ReactElement> = {
  [ButtonTypeEnum.URL]: (
    <CustomSvg
      svg={SHARED_SVGS.External_Link}
      colors={{ fill: '#000000' }}
      width={20}
      height={20}
    />
  ),
  [ButtonTypeEnum.FLOW]: (
    <CustomSvg
      svg={SHARED_SVGS.ListViewComp}
      colors={{ fill: '#000000' }}
      width={20}
      height={20}
    />
  ),
  [ButtonTypeEnum.QUICK_REPLY]: (
    <CustomSvg
      svg={SHARED_SVGS.ReplyComp}
      colors={{ fill: '#000000' }}
      width={20}
      height={20}
    />
  ),
};

// Add reverse mapping utility
const DisplayTextToButtonURLSubTypeEnum = Object.entries(
  ButtonURLSubTypeDisplayText
).reduce(
  (acc, [key, value]) => {
    acc[value] = key as ButtonURLSubTypeEnum;
    return acc;
  },
  {} as Record<string, ButtonURLSubTypeEnum>
);

interface SortableItemProps {
  item: UIButtonType;
  onUpdate: (id: string, updatedItem: Partial<UIButtonType>) => void;
  onDelete: (id: string) => void;
  surveyFormList?: ListSurveyFormsResponseData[];
}

// Sortable item component
const SortableItem: React.FC<SortableItemProps> = ({
  item,
  onUpdate,
  onDelete,
  surveyFormList,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: item.id });

  const [customUrl, setCustomUrl] = useState<string>('');
  const [customText, setCustomText] = useState<string>('');
  const [quickReplyText, setQuickReplyText] = useState<string>('');
  const [selectedFormId, setSelectedFormId] = useState<string>();

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const isExpanded = item._metadata?.isExpanded ?? true;
  const isURLType = item.type === ButtonTypeEnum.URL;
  const isCustomURL =
    isURLType && item._metadata?.urlSubType === ButtonURLSubTypeEnum.CUSTOM_URL;
  const isFormURL =
    isURLType &&
    item._metadata?.urlSubType === ButtonURLSubTypeEnum.SURVEY_FORM;

  const toggleExpand = () => {
    onUpdate(item.id, {
      _metadata: {
        ...item._metadata,
        isExpanded: !isExpanded,
      },
    });
  };

  const handleButtonTypeChange = (event: SelectChangeEvent<ButtonTypeEnum>) => {
    const newType = event.target.value as ButtonTypeEnum;

    // Default values for different button types
    let updatedItem: Partial<UIButtonType> = {
      type: newType,
    };

    // Set appropriate defaults based on new type
    if (newType === ButtonTypeEnum.URL) {
      updatedItem.text =
        ButtonURLSubTypeDisplayText[ButtonURLSubTypeEnum.VIEW_CATALOGUE];
      updatedItem.url =
        ButtonURLSubTypeURLTemplate[ButtonURLSubTypeEnum.VIEW_CATALOGUE];
      updatedItem._metadata = {
        ...item._metadata,
        urlSubType: ButtonURLSubTypeEnum.VIEW_CATALOGUE,
      };
    } else if (newType === ButtonTypeEnum.QUICK_REPLY) {
      updatedItem.text = 'Quick Reply';
      updatedItem.url = undefined;
      updatedItem._metadata = {
        ...item._metadata,
        urlSubType: undefined,
      };
    } else if (newType === ButtonTypeEnum.FLOW) {
      updatedItem.text = 'Flow Button';
      updatedItem.url = undefined;
      updatedItem._metadata = {
        ...item._metadata,
        urlSubType: undefined,
      };
    }

    onUpdate(item.id, updatedItem);
  };

  const handleSubTypeChange = (
    event: SelectChangeEvent<ButtonURLSubTypeEnum>
  ) => {
    const newSubType = event.target.value as ButtonURLSubTypeEnum;
    onUpdate(item.id, {
      text: ButtonURLSubTypeDisplayText[newSubType],
      url:
        newSubType === ButtonURLSubTypeEnum.CUSTOM_URL
          ? ''
          : ButtonURLSubTypeURLTemplate[newSubType],
      _metadata: {
        ...item._metadata,
        urlSubType: newSubType,
      },
    });
  };

  const handleURLChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate(item.id, {
      url: event.target.value,
    });
  };

  const handleTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCustomText(event.target.value);
    setQuickReplyText(event.target.value);
    onUpdate(item.id, {
      ...item,
      text: event.target.value,
    });
  };

  const handleFormUrlFormIdChange = (event: SelectChangeEvent<string>) => {
    setSelectedFormId(event.target.value);
    onUpdate(item.id, {
      _metadata: {
        ...item._metadata,
        selectedFormId: event.target.value,
      },
      example: [`{{form/${event.target.value}}}`],
    });
  };

  const ButtonTypeOptions = [
    { label: 'URL', value: ButtonTypeEnum.URL },
    { label: 'FLOW', value: ButtonTypeEnum.FLOW },
    { label: 'QUICk_REPLY', value: ButtonTypeEnum.QUICK_REPLY },
  ];

  return (
    <div
      ref={setNodeRef}
      style={{
        ...(style || {}),
        display: 'flex',
        width: '100%',
        padding: 0,
        border: 'none',
        boxSizing: 'border-box',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          width: '100%',
          boxSizing: 'border-box',
          paddingBlock: '10px',
          backgroundColor: 'white',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: '4px',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Drag handle */}
            <div
              {...attributes}
              {...listeners}
              style={{
                cursor: 'grab',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
              }}
            >
              <CustomSvg
                svg={SHARED_SVGS.DragHandle}
                width={16}
                height={16}
                colors={{ fill: '#8C8C8C' }}
              />
            </div>
            {/* Button type selector */}
            <FormControl size="small" className="primary-font-regular">
              <Select
                value={item?.type}
                onChange={handleButtonTypeChange}
                displayEmpty
                variant="standard"
                disableUnderline
                IconComponent={() => {
                  return (
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <SHARED_SVGS.DownArrowComp width={16} height={16} />
                    </div>
                  );
                }}
                sx={{
                  '& .MuiSelect-select': {
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '4px',
                    boxSizing: 'border-box',
                  },
                  '& .MuiPaper-root .MuiList-root': {
                    paddingBlock: '8px',
                    borderRadius: '6px',
                  },
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: '4px',
                  boxSizing: 'border-box',
                  padding: '4px 8px',
                  border: 'none',
                  backgroundColor: '#F5F5F5',
                }}
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: 200,
                      minWidth: 120,
                    },
                  },
                }}
              >
                {Object.values(ButtonTypeEnum).map((type) => (
                  <MenuItem
                    key={type}
                    disabled={type === ButtonTypeEnum.FLOW}
                    value={type}
                    sx={{
                      display: 'flex',
                      gap: '12px',
                      alignItems: 'center',
                      padding: '8px 16px',
                      boxSizing: 'border-box',
                      '&:hover': {
                        background: '#EBF6FD',
                      },
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                      }}
                      className="primary-font-regular"
                    >
                      <span
                        className="primary-font-regular"
                        style={{
                          fontSize: '14px',
                          lineHeight: '20px',
                          color: '#000000',
                        }}
                      >
                        {ButtonTypeDisplayText[type]}
                      </span>
                    </div>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>

          {/* Delete button */}
          <div
            onClick={() => onDelete(item.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <SHARED_SVGS.DeleteIcon width={20} height={20} color={'#DD360C'} />
          </div>
        </div>

        {isExpanded && (
          <div
            style={{
              display: 'flex',
              paddingLeft: '20px',
              flexDirection: 'column',
              gap: '8px',
              boxSizing: 'border-box',
              width: '100%',
            }}
          >
            {isURLType && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  width: '100%',
                }}
              >
                <FormControl
                  fullWidth
                  size="small"
                  sx={{
                    '& .MuiInputBase-root': {
                      paddingRight: '12px',
                      boxSizing: 'border-box',
                    },
                  }}
                >
                  <Select
                    value={
                      DisplayTextToButtonURLSubTypeEnum[item?.text] ||
                      item?._metadata?.urlSubType ===
                        ButtonURLSubTypeEnum.SURVEY_FORM
                        ? ButtonURLSubTypeEnum.SURVEY_FORM
                        : ButtonURLSubTypeEnum.CUSTOM_URL
                    }
                    onChange={handleSubTypeChange}
                    IconComponent={() => {
                      return (
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <SHARED_SVGS.DownArrowComp width={16} height={16} />
                        </div>
                      );
                    }}
                    sx={{
                      '& .MuiSelect-select': {
                        display: 'flex',
                        gap: '6px',
                        width: '100%',
                        padding: '10px 12px',
                        boxSizing: 'border-box',
                        borderRadius: '6px',
                        alignItems: 'center',
                      },
                      '& .MuiListItemIcon-root': {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        alignSelf: 'center',
                      },
                      '& .MuiPaper-root .MuiList-root': {
                        paddingBlock: '8px',
                        borderRadius: '6px',
                      },
                    }}
                  >
                    {Object.values(ButtonURLSubTypeEnum).map((subType) => (
                      <MenuItem
                        key={subType}
                        value={subType}
                        sx={{
                          display: 'flex',
                          gap: '12px',
                          alignItems: 'center',
                          padding: '8px 16px',
                          boxSizing: 'border-box',
                          '&:hover': {
                            background: '#EBF6FD',
                          },
                        }}
                      >
                        <ListItemIcon
                          sx={{
                            minWidth: 36,
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {subType !== ButtonURLSubTypeEnum.CUSTOM_URL ? (
                            <CustomSvg
                              svg={SHARED_SVGS.External_Link}
                              width={20}
                              height={20}
                              colors={{ fill: '#000000' }}
                            />
                          ) : (
                            <CustomSvg
                              svg={SHARED_SVGS.link_url}
                              width={20}
                              height={20}
                              colors={{ fill: '#000000' }}
                            />
                          )}
                        </ListItemIcon>
                        {ButtonURLSubTypeDisplayText[subType]}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {(isCustomURL || isFormURL) && (
                  <TextField
                    fullWidth
                    size="small"
                    value={customText || item?.text}
                    onChange={handleTextChange}
                    InputProps={{
                      startAdornment: (
                        <div
                          style={{
                            display: 'flex',
                            gap: '8px',
                            background: '#ffffff',
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}
                        >
                          <CustomSvg
                            svg={SHARED_SVGS.link_url}
                            width={16}
                            height={16}
                            colors={{ fill: '#000' }}
                          />
                          <div
                            style={{
                              height: '20px',
                              borderRadius: '4px',
                              border: '1px solid #D9D9D9',
                              boxSizing: 'border-box',
                              width: '1px',
                              backgroundColor: '#D9D9D9',
                            }}
                          />
                        </div>
                      ),
                    }}
                    sx={{
                      '& .MuiInputBase-root': {
                        display: 'flex',
                        gap: '6px',
                        alignItems: 'center',
                        border: '1px solid #D9D9D9',
                        padding: '10px 12px',
                        borderRadius: '6px',
                        boxSizing: 'border-box',
                      },
                      '& .MuiInputBase-input': {
                        display: 'flex',
                        alignItems: 'center',
                        padding: '10px 12px',
                        boxSizing: 'border-box',
                        width: '100%',
                        gap: '6px',
                      },
                    }}
                  />
                )}

                {isFormURL && (
                  <FormControl
                    fullWidth
                    size="small"
                    sx={{
                      '& .MuiInputBase-root': {
                        paddingRight: '12px',
                        boxSizing: 'border-box',
                        border: '1px solid #D9D9D9',
                      },
                    }}
                  >
                    <Select
                      value={item?._metadata?.selectedFormId}
                      onChange={handleFormUrlFormIdChange}
                      variant="standard"
                      disableUnderline
                      placeholder="Select your form from the list"
                      IconComponent={() => {
                        return (
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            <SHARED_SVGS.DownArrowComp width={16} height={16} />
                          </div>
                        );
                      }}
                      sx={{
                        '& .MuiSelect-select': {
                          display: 'flex',
                          gap: '6px',
                          width: '100%',
                          padding: '10px 12px',
                          boxSizing: 'border-box',
                          borderRadius: '6px',
                          alignItems: 'center',
                        },
                        '& .MuiListItemIcon-root': {
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          alignSelf: 'center',
                        },
                        '& .MuiPaper-root .MuiList-root': {
                          paddingBlock: '8px',
                          borderRadius: '6px',
                        },
                      }}
                    >
                      {surveyFormList?.map((form) => (
                        <MenuItem
                          key={form?.id}
                          disabled={form?.id === selectedFormId}
                          value={form?.id}
                          sx={{
                            display: 'flex',
                            gap: '12px',
                            alignItems: 'center',
                            padding: '8px 16px',
                            boxSizing: 'border-box',
                            '&:hover': {
                              background: '#EBF6FD',
                            },
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '8px',
                            }}
                            className="primary-font-regular"
                          >
                            <span
                              className="primary-font-regular"
                              style={{
                                fontSize: '14px',
                                lineHeight: '20px',
                                color: '#000000',
                              }}
                            >
                              {form?.title}
                            </span>
                          </div>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}

                <TextField
                  fullWidth
                  size="small"
                  value={customUrl || item.url}
                  onChange={(e) => {
                    setCustomUrl(e.target.value);
                    handleURLChange(e as React.ChangeEvent<HTMLInputElement>);
                  }}
                  disabled={!isCustomURL}
                  placeholder={
                    isCustomURL ? 'Please enter your custom url' : undefined
                  } // Added placeholder
                  InputProps={{
                    startAdornment: (
                      <div
                        style={{
                          display: 'flex',
                          gap: '8px',
                          background: '#ffffff',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        <CustomSvg
                          svg={SHARED_SVGS.link_url}
                          width={16}
                          height={16}
                          colors={{ fill: '#000' }}
                        />
                        <div
                          style={{
                            height: '20px',
                            borderRadius: '4px',
                            border: '1px solid #D9D9D9',
                            boxSizing: 'border-box',
                            width: '1px',
                            backgroundColor: '#D9D9D9',
                          }}
                        />
                      </div>
                    ),
                  }}
                  sx={{
                    '& .MuiInputBase-root': {
                      display: 'flex',
                      gap: '6px',
                      alignItems: 'center',
                      border: '1px solid #D9D9D9',
                      padding: '10px 12px',
                      borderRadius: '6px',
                      boxSizing: 'border-box',
                    },
                    '& .MuiInputBase-input': {
                      display: 'flex',
                      alignItems: 'center',
                      padding: '10px 12px',
                      boxSizing: 'border-box',
                      width: '100%',
                      gap: '6px',
                    },
                  }}
                />
              </div>
            )}

            {item.type === ButtonTypeEnum.QUICK_REPLY && (
              <TextField
                fullWidth
                size="small"
                value={quickReplyText || item.text}
                onChange={handleTextChange}
                InputProps={{
                  startAdornment: (
                    <div
                      style={{
                        display: 'flex',
                        gap: '8px',
                        background: '#ffffff',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <CustomSvg
                        svg={SHARED_SVGS.ReplyComp}
                        width={16}
                        height={16}
                        colors={{ fill: '#000' }}
                      />
                      <div
                        style={{
                          height: '20px',
                          borderRadius: '4px',
                          border: '1px solid #D9D9D9',
                          boxSizing: 'border-box',
                          width: '1px',
                          backgroundColor: '#D9D9D9',
                        }}
                      />
                    </div>
                  ),
                }}
                sx={{
                  '& .MuiInputBase-root': {
                    display: 'flex',
                    gap: '6px',
                    alignItems: 'center',
                    padding: '10px 12px',
                    borderRadius: '6px',
                    border: '1px solid #D9D9D9',
                    boxSizing: 'border-box',
                  },
                  '& .MuiInputBase-input': {
                    display: 'flex',
                    alignItems: 'center',
                    padding: '10px 12px',
                    boxSizing: 'border-box',
                    width: '100%',
                    gap: '6px',
                  },
                }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Button Type Option Component for the primary popover
const ButtonTypeOption: React.FC<{
  buttonType: ButtonTypeEnum;
  onSelect: (type: ButtonTypeEnum) => void;
  onHover: (type: ButtonTypeEnum | null) => void;
  disableOption: boolean;
  setShowURLSubTypes: (showUrlSubType: boolean) => void;
  hoveredType: ButtonTypeEnum | null;
  setSubTypeAnchorEl: (element: HTMLElement | null) => void;
}> = ({
  buttonType,
  onSelect,
  onHover,
  disableOption,
  setShowURLSubTypes,
  hoveredType,
  setSubTypeAnchorEl,
}) => {
  const constraints = ButtonTypeConstraints[buttonType];

  return (
    <ListItem disablePadding>
      <ListItemButton
        onClick={() => (!disableOption ? onSelect(buttonType) : {})}
        onMouseEnter={(event) => {
          onHover(buttonType);
          if (buttonType === ButtonTypeEnum.URL) {
            setSubTypeAnchorEl(event.currentTarget);
            setShowURLSubTypes(true);
          } else {
            setShowURLSubTypes(false);
          }
        }}
        onMouseLeave={() => {
          console.log('Mouse Leaved from URL type');
          onHover(null);
          if (!hoveredType || hoveredType !== ButtonTypeEnum.URL) {
            setShowURLSubTypes(false);
          }
          // Delay closing to allow for hover transitions
          // setTimeout(() => {
          //   if (!hoveredType) setShowURLSubTypes(false);
          // }, 100);
        }}
        disabled={disableOption}
        sx={{
          opacity: disableOption ? 0.5 : 1,
          padding: '8px 16px',
          '&:hover': {
            background: '#EBF6FD',
          },
          borderBottom: '1px solid #f0f0f0',
          '&:last-child': { borderBottom: 'none' },
        }}
      >
        <ListItemIcon sx={{ minWidth: 36 }}>
          {ButtonTypeIcons[buttonType]}
        </ListItemIcon>
        <ListItemText
          primary={ButtonTypeDisplayText[buttonType]}
          secondary={constraints.description}
          primaryTypographyProps={{ fontWeight: 500 }}
          secondaryTypographyProps={{ fontSize: '0.75rem' }}
        />
        {buttonType === ButtonTypeEnum.URL && (
          <ArrowForwardIosIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
        )}
      </ListItemButton>
    </ListItem>
  );
};

interface UIButtonType extends Omit<ButtonType, 'id'> {
  id: string; // Temporary ID for dnd-kit
}

interface DraggableButtonListProps {
  items: ButtonType[];
  setItems: (items: ButtonType[]) => void;
  surveyFormList?: ListSurveyFormsResponseData[];
}

// Main component
export const DraggableButtonList: React.FC<DraggableButtonListProps> = ({
  items,
  setItems,
  surveyFormList = [],
}) => {
  // Configure sensors for drag detection
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Popover state
  const [addButtonAnchorEl, setAddButtonAnchorEl] =
    useState<HTMLElement | null>(null);
  const [hoveredType, setHoveredType] = useState<ButtonTypeEnum | null>(null);
  const [subTypeAnchorEl, setSubTypeAnchorEl] = useState<HTMLElement | null>(
    null
  );
  const [showURLSubTypes, setShowURLSubTypes] = useState(false);

  // Count items by type to enforce constraints
  const countByType = items.reduce(
    (acc, item) => {
      acc[item.type] = (acc[item.type] || 0) + 1;
      return acc;
    },
    {} as Record<ButtonTypeEnum, number>
  );

  const uiItems = useMemo<UIButtonType[]>(() => {
    return items.map((item, index) => ({
      ...item,
      id: index.toString(),
      _metadata: {
        ...item._metadata,
        isExpanded: item._metadata?.isExpanded ?? true,
      },
    }));
  }, [items]);

  const handleUIItemsChange = (newUIItems: UIButtonType[]) => {
    const apiItems = newUIItems.map(({ id, _metadata, ...rest }) => ({
      ...rest,
      _metadata: {
        urlSubType: _metadata?.urlSubType,
      },
    }));
    setItems(apiItems);
  };

  // Handle drag end : for drag n drop in the list
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = uiItems.findIndex((item) => item.id === active.id);
      const newIndex = uiItems.findIndex((item) => item.id === over.id);

      const newUIItems = arrayMove(uiItems, oldIndex, newIndex);
      // Convert back to API items before updating
      const newApiItems = newUIItems.map(({ id, ...rest }) => rest);
      setItems(newApiItems);
    }
  };

  // Update handlers to work with UI items
  const handleUpdateItem = (
    id: string,
    updatedProperties: Partial<UIButtonType>
  ) => {
    // Check for duplicate subtypes
    if (updatedProperties._metadata?.urlSubType) {
      const duplicate = uiItems.some(
        (item) =>
          item.id !== id &&
          item._metadata?.urlSubType ===
            updatedProperties?._metadata?.urlSubType
      );
      if (duplicate) return;
    }

    const newUIItems = uiItems.map((item) =>
      item.id === id ? { ...item, ...updatedProperties } : item
    );

    console.log(
      'Changed URL with : ',
      id,
      updatedProperties,
      ' Updated NewURlItem : ',
      newUIItems
    );
    const newApiItems = newUIItems.map(({ id, ...rest }) => rest);

    console.log('new api items : ', newApiItems);
    setItems(newApiItems);
  };

  const handleDeleteItem = (id: string) => {
    const newUIItems = uiItems.filter((item) => item.id !== id);
    const newApiItems = newUIItems.map(({ id, ...rest }) => rest);
    setItems(newApiItems);
  };

  // Open the main "Add Button" popover
  const handleAddButtonClick = (event: React.MouseEvent<HTMLElement>) => {
    setAddButtonAnchorEl(event.currentTarget);
  };

  // Close all popovers
  const handleClosePopovers = () => {
    setAddButtonAnchorEl(null);
    setHoveredType(null);
    setShowURLSubTypes(false);
  };

  // Modify the handleButtonTypeHover function
  const handleButtonTypeHover = (type: ButtonTypeEnum | null) => {
    setHoveredType(type);
    if (type === ButtonTypeEnum.URL && addButtonAnchorEl) {
      setShowURLSubTypes(true);
    }
  };

  // function to handle mouse leave from the main popover
  const handleMainPopoverMouseLeave = () => {
    // Only hide if not hovering over subtype popper
    if (!showURLSubTypes) {
      setShowURLSubTypes(false);
      setHoveredType(null);
    }
  };

  // Add a new button of the selected subtype
  const handleAddURLSubType = (subType: ButtonURLSubTypeEnum) => {
    // Check if subtype already exists
    const exists = items.some((item) => item._metadata?.urlSubType === subType);
    if (exists) return;

    const newId = `url-${Date.now()}`;
    const newItem = {
      id: newId,
      type: ButtonTypeEnum.URL,
      text: ButtonURLSubTypeDisplayText[subType],
      url: ButtonURLSubTypeURLTemplate[subType],
      example:
        subType !== ButtonURLSubTypeEnum.CUSTOM_URL ? [`{{${subType}}}`] : [],
      _metadata: {
        urlSubType: subType,
        isExpanded: true,
      },
    };

    setItems([...items, newItem]);
    handleClosePopovers();
  };

  // Add a new button of the selected type
  const handleAddButtonType = (type: ButtonTypeEnum) => {
    if (type === ButtonTypeEnum.URL) {
      // For URL, we don't add directly as we need to select subtype
      return;
    }

    const newId = `${type.toLowerCase()}-${Date.now()}`;
    setItems([
      ...uiItems,
      {
        id: newId,
        type: type,
        text: type === ButtonTypeEnum.FLOW ? 'Flow Button' : 'Quick Reply',
        _metadata: {
          isExpanded: true,
        },
      },
    ]);
    handleClosePopovers();
  };

  // Check if a button type has reached its limit
  const isButtonTypeLimitReached = (type: ButtonTypeEnum) => {
    return (countByType[type] || 0) >= ButtonTypeConstraints[type].maxCount;
  };

  // Main popover open state
  const isAddButtonPopoverOpen = Boolean(addButtonAnchorEl);
  // Then update the isURLSubTypePopoverOpen logic:
  const isURLSubTypePopoverOpen = Boolean(subTypeAnchorEl) && showURLSubTypes;

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          background: '#ffffff',
          width: '100%',
          gap: '8px',
          alignItems: 'flex-start',
        }}
      >
        {/* Add Button */}
        <Button
          variant="outlined"
          startIcon={<AddCircleOutlineIcon />}
          onClick={handleAddButtonClick}
          sx={{
            borderColor: '#32A7E8',
            color: '#32A7E8',
            textTransform: 'none',
            borderRadius: '4px',
            padding: '12px 16px',
          }}
        >
          Add Button
        </Button>

        {/* Draggable List */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={uiItems.map((item) => item.id)}
            strategy={verticalListSortingStrategy}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                width: '100%',
              }}
            >
              {uiItems?.map((item, idx) => (
                <>
                  <SortableItem
                    key={item.id}
                    item={item}
                    onUpdate={handleUpdateItem}
                    onDelete={handleDeleteItem}
                    surveyFormList={surveyFormList}
                  />
                  {idx < uiItems?.length - 1 && (
                    <div
                      style={{
                        width: '100%',
                        height: '1px',
                        backgroundColor: '#F0F0F0',
                      }}
                    />
                  )}
                </>
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>
      <ClickAwayListener onClickAway={handleClosePopovers}>
        {/* Main Button Type Popover */}
        <>
          <Popover
            open={isAddButtonPopoverOpen}
            anchorEl={addButtonAnchorEl}
            onClose={handleClosePopovers}
            onMouseLeave={handleMainPopoverMouseLeave}
            anchorOrigin={{
              vertical: 'top',
              horizontal: 'left',
            }}
            transformOrigin={{
              vertical: 'bottom', // Changed from 'top' to align with secondary popper
              horizontal: 'left',
            }}
            sx={{
              '& .MuiPaper-root': {
                width: '276px',
                paddingBlock: '8px',
                borderRadius: '6px',
                boxShadow: '0px 0px 12px 0px rgba(0, 0, 0, 0.25)',
              },
            }}
          >
            {Object.values(ButtonTypeEnum).map((type) => (
              <ButtonTypeOption
                key={type}
                buttonType={type}
                onSelect={handleAddButtonType}
                setSubTypeAnchorEl={setSubTypeAnchorEl}
                onHover={
                  type === ButtonTypeEnum.URL
                    ? (type) => {
                        handleButtonTypeHover(type);
                      }
                    : (type) => {}
                }
                disableOption={
                  isButtonTypeLimitReached(type) || type === ButtonTypeEnum.FLOW
                }
                setShowURLSubTypes={setShowURLSubTypes}
                hoveredType={hoveredType}
              />
            ))}
          </Popover>

          {/* URL Subtype Popover */}
          <Popper
            open={isURLSubTypePopoverOpen}
            anchorEl={subTypeAnchorEl}
            placement="right-start"
            modifiers={[
              {
                name: 'offset',
                options: {
                  offset: [0, 0],
                },
              },
              {
                name: 'preventOverflow',
                options: {
                  padding: 8,
                },
              },
              {
                name: 'flip',
                options: {
                  flipVariations: false,
                },
              },
            ]}
            sx={{
              zIndex: 99999,
              width: '228px',
              paddingBlock: '8px',
              borderRadius: '6px',
              background: '#ffffff',
              boxShadow: '0px 0px 12px 0px rgba(0, 0, 0, 0.25)',
              marginLeft: '16px', // Adjust horizontal alignment
              marginTop: '0px', // Adjust vertical alignment
              '&:hover': {
                visibility: 'visible !important', // Keep visible on hover
              },
            }}
          >
            {Object.values(ButtonURLSubTypeEnum).map((subType) => (
              <ListItem key={subType} disablePadding>
                <ListItemButton
                  onClick={() => handleAddURLSubType(subType)}
                  sx={{
                    padding: '8px 16px',
                    background: '#ffffff',
                    '&:hover': {
                      background: '#EBF6FD',
                    },
                    borderBottom: '1px solid #f0f0f0',
                    '&:last-child': { borderBottom: 'none' },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <CustomSvg
                      svg={
                        subType !== ButtonURLSubTypeEnum.CUSTOM_URL
                          ? SHARED_SVGS.External_Link
                          : SHARED_SVGS.link_url
                      }
                      colors={{ fill: '#000000' }}
                      width={20}
                      height={20}
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary={ButtonURLSubTypeDisplayText[subType]}
                    primaryTypographyProps={{ fontWeight: 500 }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </Popper>
        </>
      </ClickAwayListener>
    </>
  );
};
