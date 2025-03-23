// import React, { useState } from 'react';
// import {
//   DndContext,
//   closestCenter,
//   KeyboardSensor,
//   PointerSensor,
//   useSensor,
//   useSensors,
//   DragEndEvent,
// } from '@dnd-kit/core';
// import {
//   arrayMove,
//   SortableContext,
//   sortableKeyboardCoordinates,
//   useSortable,
//   verticalListSortingStrategy,
// } from '@dnd-kit/sortable';
// import { CSS } from '@dnd-kit/utilities';
// import {
//   Box,
//   Paper,
//   Typography,
//   IconButton,
//   TextField,
//   InputAdornment,
//   List,
//   Select,
//   MenuItem,
//   FormControl,
//   InputLabel,
// } from '@mui/material';
// import { SelectChangeEvent } from '@mui/material/Select';
// import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
// import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
// import LinkIcon from '@mui/icons-material/Link';
// import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
// import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
// import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
// import QuestionAnswerOutlinedIcon from '@mui/icons-material/QuestionAnswerOutlined';

// // Button type enums (copied from previous artifact)
// enum ButtonTypeEnum {
//   URL = 'URL',
//   QUICK_REPLY = 'QUICK_REPLY',
// }

// enum ButtonURLSubTypeEnum {
//   VIEW_CATALOGUE = 'view_catalogue',
//   VIEW_PRODUCT = 'view_product',
//   VIEW_ORDER = 'view_order',
//   VIEW_CAMPAIGN = 'view_campaign',
//   REORDER = 'reorder',
//   CUSTOM_URL = 'custom_url',
// }

// const ButtonURLSubTypeDisplayText: Record<ButtonURLSubTypeEnum, string> = {
//   [ButtonURLSubTypeEnum.VIEW_CATALOGUE]: 'View Catalogue',
//   [ButtonURLSubTypeEnum.VIEW_PRODUCT]: 'View Product',
//   [ButtonURLSubTypeEnum.VIEW_ORDER]: 'View Order',
//   [ButtonURLSubTypeEnum.VIEW_CAMPAIGN]: 'View Campaign',
//   [ButtonURLSubTypeEnum.REORDER]: 'Reorder',
//   [ButtonURLSubTypeEnum.CUSTOM_URL]: 'Custom URL',
// };

// const ButtonURLSubTypeURLTemplate: Record<ButtonURLSubTypeEnum, string> = {
//   [ButtonURLSubTypeEnum.VIEW_CATALOGUE]:
//     'app-qa.zono.digital/{{view_catalogue}}',
//   [ButtonURLSubTypeEnum.VIEW_PRODUCT]: 'app-qa.zono.digital/{{view_product}}',
//   [ButtonURLSubTypeEnum.VIEW_ORDER]: 'app-qa.zono.digital/{{view_order}}',
//   [ButtonURLSubTypeEnum.VIEW_CAMPAIGN]: 'app-qa.zono.digital/{{view_campaign}}',
//   [ButtonURLSubTypeEnum.REORDER]: 'app-qa.zono.digital/{{reorder}}',
//   [ButtonURLSubTypeEnum.CUSTOM_URL]: '',
// };

// // Button interface
// interface ButtonType {
//   id: string; // For drag and drop
//   type: ButtonTypeEnum;
//   text: string;
//   url?: string;
//   example?: string[];
//   _metadata?: {
//     urlSubType?: ButtonURLSubTypeEnum;
//     isExpanded?: boolean;
//   };
// }

// // Sortable item component
// const SortableItem = ({
//   item,
//   onUpdate,
//   onDelete,
// }: {
//   item: ButtonType;
//   onUpdate: (id: string, updatedItem: Partial<ButtonType>) => void;
//   onDelete: (id: string) => void;
// }) => {
//   const { attributes, listeners, setNodeRef, transform, transition } =
//     useSortable({ id: item.id });

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//   };

//   const isExpanded = item._metadata?.isExpanded ?? true;
//   const isURLType = item.type === ButtonTypeEnum.URL;
//   const isCustomURL =
//     isURLType && item._metadata?.urlSubType === ButtonURLSubTypeEnum.CUSTOM_URL;

//   const toggleExpand = () => {
//     onUpdate(item.id, {
//       _metadata: {
//         ...item._metadata,
//         isExpanded: !isExpanded,
//       },
//     });
//   };

//   const handleSubTypeChange = (
//     event: SelectChangeEvent<ButtonURLSubTypeEnum>,
//     child: React.ReactNode
//   ) => {
//     const newSubType = event.target.value as ButtonURLSubTypeEnum;
//     onUpdate(item.id, {
//       text: ButtonURLSubTypeDisplayText[newSubType],
//       url:
//         newSubType === ButtonURLSubTypeEnum.CUSTOM_URL
//           ? ''
//           : ButtonURLSubTypeURLTemplate[newSubType],
//       _metadata: {
//         ...item._metadata,
//         urlSubType: newSubType,
//       },
//     });
//   };

//   const handleURLChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     onUpdate(item.id, {
//       url: event.target.value,
//     });
//   };

//   const handleTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     onUpdate(item.id, {
//       text: event.target.value,
//     });
//   };

//   return (
//     <Box
//       ref={setNodeRef}
//       style={style}
//       sx={{
//         mb: 2,
//       }}
//     >
//       <Paper
//         elevation={0}
//         sx={{
//           p: 2,
//           borderRadius: 1,
//           border: '1px solid #E0E0E0',
//         }}
//       >
//         <Box sx={{ display: 'flex', alignItems: 'center' }}>
//           <Box {...attributes} {...listeners} sx={{ cursor: 'grab', mr: 1 }}>
//             <DragIndicatorIcon sx={{ color: 'text.secondary' }} />
//           </Box>

//           <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
//             {isURLType ? (
//               <DescriptionOutlinedIcon sx={{ mr: 1 }} />
//             ) : (
//               <QuestionAnswerOutlinedIcon sx={{ mr: 1 }} />
//             )}

//             <Typography variant="body1">{item.text}</Typography>
//           </Box>

//           <IconButton sx={{ ml: 'auto' }} onClick={toggleExpand}>
//             {isExpanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
//           </IconButton>

//           <IconButton color="error" onClick={() => onDelete(item.id)}>
//             <DeleteOutlineIcon />
//           </IconButton>
//         </Box>

//         {isExpanded && (
//           <Box sx={{ mt: 2, ml: 4 }}>
//             {isURLType && (
//               <>
//                 <FormControl fullWidth size="small" sx={{ mb: 2 }}>
//                   <InputLabel id={`subtype-select-${item.id}`}>
//                     Button Type
//                   </InputLabel>
//                   <Select
//                     labelId={`subtype-select-${item.id}`}
//                     value={
//                       item._metadata?.urlSubType ||
//                       ButtonURLSubTypeEnum.VIEW_CATALOGUE
//                     }
//                     label="Button Type"
//                     onChange={handleSubTypeChange}
//                   >
//                     {Object.values(ButtonURLSubTypeEnum).map((subType) => (
//                       <MenuItem key={subType} value={subType}>
//                         {ButtonURLSubTypeDisplayText[subType]}
//                       </MenuItem>
//                     ))}
//                   </Select>
//                 </FormControl>

//                 {/* Show text field for custom buttons */}
//                 {isCustomURL && (
//                   <TextField
//                     fullWidth
//                     size="small"
//                     label="Button Text"
//                     value={item.text}
//                     onChange={handleTextChange}
//                     sx={{ mb: 2 }}
//                   />
//                 )}

//                 {/* URL field - read-only for predefined types, editable for custom */}
//                 <TextField
//                   fullWidth
//                   size="small"
//                   label="URL"
//                   value={item.url || ''}
//                   onChange={handleURLChange}
//                   disabled={!isCustomURL}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <LinkIcon fontSize="small" />
//                       </InputAdornment>
//                     ),
//                   }}
//                 />
//               </>
//             )}

//             {/* For QUICK_REPLY type */}
//             {item.type === ButtonTypeEnum.QUICK_REPLY && (
//               <TextField
//                 fullWidth
//                 size="small"
//                 label="Button Text"
//                 value={item.text}
//                 onChange={handleTextChange}
//               />
//             )}
//           </Box>
//         )}
//       </Paper>
//     </Box>
//   );
// };

// // Main component
// export const DraggableButtonList = () => {
//   // Initial items state with proper structure
//   const [items, setItems] = useState<ButtonType[]>([
//     {
//       id: '1',
//       type: ButtonTypeEnum.URL,
//       text: 'View Catalogue',
//       url: 'app-qa.zono.digital/{{view_catalogue}}',
//       _metadata: {
//         urlSubType: ButtonURLSubTypeEnum.VIEW_CATALOGUE,
//         isExpanded: true,
//       },
//     },
//     {
//       id: '2',
//       type: ButtonTypeEnum.URL,
//       text: 'Custom Link',
//       url: 'https://example.com',
//       _metadata: {
//         urlSubType: ButtonURLSubTypeEnum.CUSTOM_URL,
//         isExpanded: true,
//       },
//     },
//     {
//       id: '3',
//       type: ButtonTypeEnum.QUICK_REPLY,
//       text: 'Know More',
//       _metadata: {
//         isExpanded: true,
//       },
//     },
//   ]);

//   // Configure sensors for drag detection
//   const sensors = useSensors(
//     useSensor(PointerSensor),
//     useSensor(KeyboardSensor, {
//       coordinateGetter: sortableKeyboardCoordinates,
//     })
//   );

//   // Handle drag end
//   const handleDragEnd = (event: DragEndEvent) => {
//     const { active, over } = event;

//     if (over && active.id !== over.id) {
//       setItems((items) => {
//         const oldIndex = items.findIndex((item) => item.id === active.id);
//         const newIndex = items.findIndex((item) => item.id === over.id);

//         return arrayMove(items, oldIndex, newIndex);
//       });
//     }
//   };

//   // Update item handler
//   const handleUpdateItem = (
//     id: string,
//     updatedProperties: Partial<ButtonType>
//   ) => {
//     setItems(
//       items.map((item) =>
//         item.id === id ? { ...item, ...updatedProperties } : item
//       )
//     );
//   };

//   // Delete item handler
//   const handleDeleteItem = (id: string) => {
//     setItems(items.filter((item) => item.id !== id));
//   };

//   // Add new button handlers
//   const addURLButton = () => {
//     const newId = `url-${Date.now()}`;
//     setItems([
//       ...items,
//       {
//         id: newId,
//         type: ButtonTypeEnum.URL,
//         text: 'View Catalogue',
//         url: 'app-qa.zono.digital/{{view_catalogue}}',
//         _metadata: {
//           urlSubType: ButtonURLSubTypeEnum.VIEW_CATALOGUE,
//           isExpanded: true,
//         },
//       },
//     ]);
//   };

//   const addQuickReplyButton = () => {
//     const newId = `quick-${Date.now()}`;
//     setItems([
//       ...items,
//       {
//         id: newId,
//         type: ButtonTypeEnum.QUICK_REPLY,
//         text: 'Quick Reply',
//         _metadata: {
//           isExpanded: true,
//         },
//       },
//     ]);
//   };

//   // Function to get API-ready data without _metadata
//   const getButtonsForAPI = () => {
//     return items.map(({ id, _metadata, ...rest }) => rest);
//   };

//   return (
//     <Box sx={{ maxWidth: 600, mx: 'auto', p: 2 }}>
//       <DndContext
//         sensors={sensors}
//         collisionDetection={closestCenter}
//         onDragEnd={handleDragEnd}
//       >
//         <SortableContext
//           items={items.map((item) => item.id)}
//           strategy={verticalListSortingStrategy}
//         >
//           <List sx={{ p: 0 }}>
//             {items.map((item) => (
//               <SortableItem
//                 key={item.id}
//                 item={item}
//                 onUpdate={handleUpdateItem}
//                 onDelete={handleDeleteItem}
//               />
//             ))}
//           </List>
//         </SortableContext>
//       </DndContext>

//       {/* Add buttons */}
//       <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
//         <IconButton
//           onClick={addURLButton}
//           sx={{ border: '1px dashed #ccc', borderRadius: 1 }}
//         >
//           <Typography variant="body2" sx={{ mr: 1 }}>
//             Add URL Button
//           </Typography>
//           <DescriptionOutlinedIcon />
//         </IconButton>

//         <IconButton
//           onClick={addQuickReplyButton}
//           sx={{ border: '1px dashed #ccc', borderRadius: 1 }}
//         >
//           <Typography variant="body2" sx={{ mr: 1 }}>
//             Add Quick Reply
//           </Typography>
//           <QuestionAnswerOutlinedIcon />
//         </IconButton>
//       </Box>
//     </Box>
//   );
// };

// //  Complete following today on 23rd March :
// /*
//     1. Add Popovers for Buttons Type and Subtype selection.
//     2. Move Add Buttons to top of the list.
//     3. Complete and correct Buttons related functions in template-form.tsx
//     4. Add the Buttons preview in the template preview
//     5. Move Template Form and preview in a separate screen
//     6. Add toggle button for the template form and json editor switch

// */

import React, { useState } from 'react';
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
  Grow,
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
  id: string; // For drag and drop
  type: ButtonTypeEnum;
  text: string;
  url?: string;
  example?: string[];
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

// Sortable item component
const SortableItem = ({
  item,
  onUpdate,
  onDelete,
}: {
  item: ButtonType;
  onUpdate: (id: string, updatedItem: Partial<ButtonType>) => void;
  onDelete: (id: string) => void;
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

  return (
    <Box
      ref={setNodeRef}
      style={style}
      sx={{
        mb: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 2,
          borderRadius: 1,
          border: '1px solid #E0E0E0',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Box {...attributes} {...listeners} sx={{ cursor: 'grab', mr: 1 }}>
            <DragIndicatorIcon sx={{ color: 'text.secondary' }} />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            {ButtonTypeIcons[item.type]}
            <Typography variant="body1" sx={{ ml: 1 }}>
              {item.text}
            </Typography>
          </Box>

          <IconButton sx={{ ml: 'auto' }} onClick={toggleExpand}>
            {isExpanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>

          <IconButton color="error" onClick={() => onDelete(item.id)}>
            <DeleteOutlineIcon />
          </IconButton>
        </Box>

        {isExpanded && (
          <Box sx={{ mt: 2, ml: 4 }}>
            {isURLType && (
              <>
                <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                  <InputLabel id={`subtype-select-${item.id}`}>
                    Button Type
                  </InputLabel>
                  <Select
                    labelId={`subtype-select-${item.id}`}
                    value={
                      item._metadata?.urlSubType ||
                      ButtonURLSubTypeEnum.VIEW_CATALOGUE
                    }
                    label="Button Type"
                    onChange={handleSubTypeChange}
                  >
                    {Object.values(ButtonURLSubTypeEnum).map((subType) => (
                      <MenuItem key={subType} value={subType}>
                        {ButtonURLSubTypeDisplayText[subType]}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {/* Show text field for custom buttons */}
                {isCustomURL && (
                  <TextField
                    fullWidth
                    size="small"
                    label="Button Text"
                    value={item.text}
                    onChange={handleTextChange}
                    sx={{ mb: 2 }}
                  />
                )}

                {/* URL field - read-only for predefined types, editable for custom */}
                <TextField
                  fullWidth
                  size="small"
                  label="URL"
                  value={item.url || ''}
                  onChange={handleURLChange}
                  disabled={!isCustomURL}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LinkIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                />
              </>
            )}

            {/* For QUICK_REPLY type */}
            {item.type === ButtonTypeEnum.QUICK_REPLY && (
              <TextField
                fullWidth
                size="small"
                label="Button Text"
                value={item.text}
                onChange={handleTextChange}
              />
            )}

            {/* For FLOW type */}
            {item.type === ButtonTypeEnum.FLOW && (
              <TextField
                fullWidth
                size="small"
                label="Button Text"
                value={item.text}
                onChange={handleTextChange}
              />
            )}
          </Box>
        )}
      </Paper>
    </Box>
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

// Main component
export const DraggableButtonList = () => {
  // Initial items state with proper structure
  const [items, setItems] = useState<ButtonType[]>([
    {
      id: '1',
      type: ButtonTypeEnum.URL,
      text: 'View Catalogue',
      url: 'app-qa.zono.digital/{{view_catalogue}}',
      _metadata: {
        urlSubType: ButtonURLSubTypeEnum.VIEW_CATALOGUE,
        isExpanded: true,
      },
    },
    {
      id: '2',
      type: ButtonTypeEnum.QUICK_REPLY,
      text: 'Know More',
      _metadata: {
        isExpanded: true,
      },
    },
  ]);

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

  // Handle drag end
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setItems((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  // Update item handler
  const handleUpdateItem = (
    id: string,
    updatedProperties: Partial<ButtonType>
  ) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, ...updatedProperties } : item
      )
    );
  };

  // Delete item handler
  const handleDeleteItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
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
    setItems([
      ...items,
      {
        id: newId,
        type: ButtonTypeEnum.URL,
        text: ButtonURLSubTypeDisplayText[subType],
        url: ButtonURLSubTypeURLTemplate[subType],
        _metadata: {
          urlSubType: subType,
          isExpanded: true,
        },
      },
    ]);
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
      ...items,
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
          items={items.map((item) => item.id)}
          strategy={verticalListSortingStrategy}
        >
          <List sx={{ p: 0 }}>
            {items.map((item) => (
              <SortableItem
                key={item.id}
                item={item}
                onUpdate={handleUpdateItem}
                onDelete={handleDeleteItem}
              />
            ))}
          </List>
        </SortableContext>
      </DndContext>
    </Box>
  );
};
