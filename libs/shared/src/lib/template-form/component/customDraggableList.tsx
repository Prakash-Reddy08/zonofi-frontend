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
  Typography,
  IconButton,
  TextField,
  InputAdornment,
  List,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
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
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import LinkIcon from '@mui/icons-material/Link';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import QuestionAnswerOutlinedIcon from '@mui/icons-material/QuestionAnswerOutlined';
import FeaturedPlayListOutlinedIcon from '@mui/icons-material/FeaturedPlayListOutlined';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { SHARED_SVGS } from '../../assets';
import { CustomSvg } from '../../custom-svg/custom-svg';
import { ZoSelect } from '@zonofi/zo-components';

// Button type enums
enum ButtonTypeEnum {
  URL = 'URL',
  FLOW = 'FLOW',
  QUICK_REPLY = 'QUICK_REPLY',
}

enum ButtonURLSubTypeEnum {
  VIEW_CATALOGUE = 'view_catalogue',
  VIEW_PRODUCT = 'view_product',
  VIEW_ORDER = 'view_order',
  VIEW_CAMPAIGN = 'view_campaign',
  REORDER = 'reorder',
  CUSTOM_URL = 'custom_url',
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
};

const ButtonURLSubTypeURLTemplate: Record<ButtonURLSubTypeEnum, string> = {
  [ButtonURLSubTypeEnum.VIEW_CATALOGUE]:
    'app-qa.zono.digital/{{view_catalogue}}',
  [ButtonURLSubTypeEnum.VIEW_PRODUCT]: 'app-qa.zono.digital/{{view_product}}',
  [ButtonURLSubTypeEnum.VIEW_ORDER]: 'app-qa.zono.digital/{{view_order}}',
  [ButtonURLSubTypeEnum.VIEW_CAMPAIGN]: 'app-qa.zono.digital/{{view_campaign}}',
  [ButtonURLSubTypeEnum.REORDER]: 'app-qa.zono.digital/{{reorder}}',
  [ButtonURLSubTypeEnum.CUSTOM_URL]: '',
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
  };
}

// Icons for button types
const ButtonTypeIcons: Record<ButtonTypeEnum, React.ReactElement> = {
  [ButtonTypeEnum.URL]: <DescriptionOutlinedIcon />,
  [ButtonTypeEnum.FLOW]: <FeaturedPlayListOutlinedIcon />,
  [ButtonTypeEnum.QUICK_REPLY]: <QuestionAnswerOutlinedIcon />,
};

interface SortableItemProps {
  item: UIButtonType;
  onUpdate: (id: string, updatedItem: Partial<UIButtonType>) => void;
  onDelete: (id: string) => void;
}

// Sortable item component
const SortableItem: React.FC<SortableItemProps> = ({
  item,
  onUpdate,
  onDelete,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const isExpanded = item._metadata?.isExpanded ?? true;
  const isURLType = item.type === ButtonTypeEnum.URL;
  const isCustomURL =
    isURLType && item._metadata?.urlSubType === ButtonURLSubTypeEnum.CUSTOM_URL;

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
    onUpdate(item.id, {
      text: event.target.value,
    });
  };

  const ButtonTypeOptions = [
    { label: 'URL', value: ButtonTypeEnum.URL },
    { label: 'FLOW', value: ButtonTypeEnum.FLOW },
    { label: 'QUICk_REPLY', value: ButtonTypeEnum.QUICK_REPLY },
  ];

  return (
    // <Box
    //   ref={setNodeRef}
    //   style={style}
    //   sx={{
    //     mb: 2,
    //   }}
    // >
    //   <Paper
    //     elevation={0}
    //     sx={{
    //       p: 2,
    //       borderRadius: 1,
    //       border: '1px solid #E0E0E0',
    //     }}
    //   >
    //     <Box sx={{ display: 'flex', alignItems: 'center' }}>
    //       <Box {...attributes} {...listeners} sx={{ cursor: 'grab', mr: 1 }}>
    //         <DragIndicatorIcon sx={{ color: 'text.secondary' }} />
    //       </Box>

    //       <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
    //         {/* Replace text with dropdown for button type */}
    //         <FormControl size="small" sx={{ minWidth: 120 }}>
    //           <Select
    //             value={item.type}
    //             onChange={handleButtonTypeChange}
    //             displayEmpty
    //             variant="standard"
    //             disableUnderline
    //             sx={{
    //               '& .MuiSelect-select': {
    //                 display: 'flex',
    //                 alignItems: 'center',
    //                 pl: 0,
    //               },
    //             }}
    //             renderValue={() => (
    //               <Box sx={{ display: 'flex', alignItems: 'center' }}>
    //                 {ButtonTypeIcons[item.type]}
    //                 <Typography variant="body1" sx={{ ml: 1 }}>
    //                   {ButtonTypeDisplayText[item.type]}
    //                 </Typography>
    //               </Box>
    //             )}
    //             MenuProps={{
    //               PaperProps: {
    //                 sx: {
    //                   maxHeight: 200,
    //                   width: 'auto',
    //                   minWidth: 120,
    //                 },
    //               },
    //             }}
    //           >
    //             {Object.values(ButtonTypeEnum).map((type) => (
    //               <MenuItem key={type} value={type}>
    //                 <Box sx={{ display: 'flex', alignItems: 'center' }}>
    //                   {ButtonTypeIcons[type]}
    //                   <Typography variant="body1" sx={{ ml: 1 }}>
    //                     {ButtonTypeDisplayText[type]}
    //                   </Typography>
    //                 </Box>
    //               </MenuItem>
    //             ))}
    //           </Select>
    //         </FormControl>

    //         {/* Display the button text next to the dropdown */}
    //         <Typography variant="body1" sx={{ ml: 2 }}>
    //           {item.text}
    //         </Typography>
    //       </Box>

    //       <IconButton sx={{ ml: 'auto' }} onClick={toggleExpand}>
    //         {isExpanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
    //       </IconButton>

    //       <IconButton color="error" onClick={() => onDelete(item.id)}>
    //         <DeleteOutlineIcon />
    //       </IconButton>
    //     </Box>

    //     {isExpanded && (
    //       <Box sx={{ mt: 2, ml: 4 }}>
    //         {isURLType && (
    //           <>
    //             <FormControl fullWidth size="small" sx={{ mb: 2 }}>
    //               <InputLabel id={`subtype-select-${item.id}`}>
    //                 Button Type
    //               </InputLabel>
    //               <Select
    //                 labelId={`subtype-select-${item.id}`}
    //                 value={
    //                   item._metadata?.urlSubType ||
    //                   ButtonURLSubTypeEnum.VIEW_CATALOGUE
    //                 }
    //                 label="Button Type"
    //                 onChange={handleSubTypeChange}
    //               >
    //                 {Object.values(ButtonURLSubTypeEnum).map((subType) => (
    //                   <MenuItem key={subType} value={subType}>
    //                     {ButtonURLSubTypeDisplayText[subType]}
    //                   </MenuItem>
    //                 ))}
    //               </Select>
    //             </FormControl>

    //             {/* Show text field for custom buttons */}
    //             {isCustomURL && (
    //               <TextField
    //                 fullWidth
    //                 size="small"
    //                 label="Button Text"
    //                 value={item?.text}
    //                 onChange={handleTextChange}
    //                 sx={{ mb: 2 }}
    //               />
    //             )}

    //             {/* URL field - read-only for predefined types, editable for custom */}
    //             <TextField
    //               fullWidth
    //               size="small"
    //               label="URL"
    //               value={item.url || ''}
    //               onChange={handleURLChange}
    //               disabled={!isCustomURL}
    //               InputProps={{
    //                 startAdornment: (
    //                   <InputAdornment position="start">
    //                     <LinkIcon fontSize="small" />
    //                   </InputAdornment>
    //                 ),
    //               }}
    //             />
    //           </>
    //         )}

    //         {/* For QUICK_REPLY type */}
    //         {item.type === ButtonTypeEnum.QUICK_REPLY && (
    //           <TextField
    //             fullWidth
    //             size="small"
    //             label="Button Text"
    //             value={item.text}
    //             onChange={handleTextChange}
    //           />
    //         )}

    //         {/* For FLOW type */}
    //         {item.type === ButtonTypeEnum.FLOW && (
    //           <TextField
    //             fullWidth
    //             size="small"
    //             label="Button Text"
    //             value={item.text}
    //             onChange={handleTextChange}
    //           />
    //         )}
    //       </Box>
    //     )}
    //   </Paper>
    // </Box>
    <div
      ref={setNodeRef}
      style={{
        ...(style || {}),
      }}
    >
      <div
        style={{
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
              style={{ cursor: 'grab', marginRight: '8px' }}
            >
              <DragIndicatorIcon style={{ color: '#666' }} />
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
                  },
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  borderRadius: '4px',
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
                  <MenuItem key={type} value={type}>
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
            <CustomSvg
              svg={SHARED_SVGS.DeleteIconComponent}
              width={20}
              height={20}
              colors={{ fill: '#DD360C' }}
            />
          </div>
        </div>

        {isExpanded && (
          <div style={{ marginTop: '16px', marginLeft: '32px' }}>
            {isURLType && (
              <>
                <FormControl
                  fullWidth
                  size="small"
                  style={{ marginBottom: '16px' }}
                >
                  <Select
                    value={
                      item._metadata?.urlSubType ||
                      ButtonURLSubTypeEnum.VIEW_CATALOGUE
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
                      width: '100%',
                      paddingRight: '12px',
                      border: '1px solid #d9d9d9',
                    }}
                  >
                    {Object.values(ButtonURLSubTypeEnum).map((subType) => (
                      <MenuItem key={subType} value={subType}>
                        {ButtonURLSubTypeDisplayText[subType]}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {isCustomURL && (
                  <TextField
                    fullWidth
                    size="small"
                    value={item?.text}
                    onChange={handleTextChange}
                    sx={{ width: '100%' }}
                  />
                )}

                <TextField
                  fullWidth
                  size="small"
                  value={item.url || ''}
                  onChange={handleURLChange}
                  disabled={!isCustomURL}
                  InputProps={{
                    startAdornment: (
                      <div
                        style={{
                          display: 'flex',
                          gap: '6px',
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
                            height: '100%',
                            width: '1px',
                            backgroundColor: '#D9D9D9',
                          }}
                        />
                      </div>
                    ),
                  }}
                  sx={{
                    display: 'flex',
                    gap: '6px',
                    alignItems: 'center',
                    width: '100%',
                    paddingRight: '12px',
                  }}
                />
              </>
            )}

            {(item.type === ButtonTypeEnum.QUICK_REPLY ||
              item.type === ButtonTypeEnum.FLOW) && (
              <TextField
                fullWidth
                size="small"
                value={item.text}
                onChange={handleTextChange}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Button Type Option Component for the primary popover
const ButtonTypeOption = ({
  buttonType,
  onSelect,
  onHover,
  disableOption,
}: {
  buttonType: ButtonTypeEnum;
  onSelect: (type: ButtonTypeEnum) => void;
  onHover: (type: ButtonTypeEnum | null) => void;
  disableOption: boolean;
}) => {
  const constraints = ButtonTypeConstraints[buttonType];

  return (
    <ListItem disablePadding sx={{ opacity: disableOption ? 0.5 : 1 }}>
      <ListItemButton
        onClick={() => !disableOption && onSelect(buttonType)}
        onMouseEnter={() =>
          buttonType === ButtonTypeEnum.URL && onHover(buttonType)
        }
        onMouseLeave={() => onHover(null)}
        disabled={disableOption}
        sx={{
          py: 2,
          borderBottom: '1px solid #f0f0f0',
          '&:last-child': { borderBottom: 'none' },
          bgcolor: 'background.paper',
          borderRadius: 1,
          '&:hover': {
            bgcolor: '#f5f5f5',
          },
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
}

// Main component
export const DraggableButtonList: React.FC<DraggableButtonListProps> = ({
  items,
  setItems,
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
  const countByType = items.reduce((acc, item) => {
    acc[item.type] = (acc[item.type] || 0) + 1;
    return acc;
  }, {} as Record<ButtonTypeEnum, number>);

  const uiItems = useMemo<UIButtonType[]>(() => {
    return items.map((item) => ({
      ...item,
      id: item._metadata?.urlSubType || crypto.randomUUID(),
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
    const newUIItems = uiItems.map((item) =>
      item.id === id ? { ...item, ...updatedProperties } : item
    );
    const newApiItems = newUIItems.map(({ id, ...rest }) => rest);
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
      setSubTypeAnchorEl(addButtonAnchorEl);
      setShowURLSubTypes(true);
    }
  };

  // function to handle mouse leave from the main popover
  const handleMainPopoverMouseLeave = () => {
    // Don't immediately hide the URL subtypes
    setHoveredType(null);
  };

  // Add a new button of the selected subtype
  const handleAddURLSubType = (subType: ButtonURLSubTypeEnum) => {
    const newId = `url-${Date.now()}`;
    const newItem = {
      id: newId,
      type: ButtonTypeEnum.URL,
      text: ButtonURLSubTypeDisplayText[subType],
      url: ButtonURLSubTypeURLTemplate[subType],
      example:
        subType !== ButtonURLSubTypeEnum.CUSTOM_URL ? [`{{${subType}}`] : [],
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
    <Box sx={{ width: '100%' }}>
      {/* Add Button */}
      <Box sx={{ mb: 2 }}>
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
        <ClickAwayListener onClickAway={handleClosePopovers}>
          {/* Main Button Type Popover */}
          <>
            <Popover
              open={isAddButtonPopoverOpen}
              anchorEl={addButtonAnchorEl}
              onClose={handleClosePopovers}
              onMouseLeave={handleMainPopoverMouseLeave}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              sx={{
                '& .MuiPaper-root': {
                  width: 250,
                  mt: 1,
                  boxShadow: '0px 5px 15px rgba(0, 0, 0, 0.1)',
                  borderRadius: '8px',
                  overflow: 'visible',
                },
              }}
            >
              {Object.values(ButtonTypeEnum).map((type) => (
                <ButtonTypeOption
                  key={type}
                  buttonType={type}
                  onSelect={handleAddButtonType}
                  onHover={handleButtonTypeHover}
                  disableOption={isButtonTypeLimitReached(type)}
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
                    offset: [10, 0],
                  },
                },
              ]}
              sx={{ zIndex: 1301 }}
            >
              <Paper
                elevation={3}
                sx={{
                  width: 250,
                  borderRadius: '8px',
                  boxShadow: '0px 5px 15px rgba(0, 0, 0, 0.1)',
                }}
              >
                <List>
                  {Object.values(ButtonURLSubTypeEnum).map((subType) => (
                    <ListItem key={subType} disablePadding>
                      <ListItemButton
                        onClick={() => handleAddURLSubType(subType)}
                        sx={{
                          py: 1.5,
                          borderBottom: '1px solid #f0f0f0',
                          '&:last-child': { borderBottom: 'none' },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <DescriptionOutlinedIcon />
                        </ListItemIcon>
                        <ListItemText
                          primary={ButtonURLSubTypeDisplayText[subType]}
                          primaryTypographyProps={{ fontWeight: 500 }}
                        />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              </Paper>
            </Popper>
          </>
        </ClickAwayListener>
      </Box>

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
    </Box>
  );
};
