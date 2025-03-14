import React, { useEffect, useRef, useState } from 'react';
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Typography,
  Button,
  Paper,
  Grid,
  IconButton,
} from '@mui/material';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import {
  useAppSelector,
  dispatch,
  updateTemplateName,
  updateTemplateLanguage,
  updateTemplateCategory,
  updateTemplateComponents,
  getTemplateName,
  getTemplateCategory,
  getTemplateLanguage,
  getTemplateComponents,
  TemplateCategory,
  Languages,
} from '@zonofi/seller-rtk-store';
import { shallowEqual } from 'react-redux';

interface TemplateFormProps {
  wabaTemplateDrawer: {
    open: boolean;
    screen: string;
  };
  templateDetails?: any; // Template details for viewing or editing
  setUpdatedJson: (json: any) => void;
  updatedJson: any;
  templateName?: string;
  templateItemData?: any;
}

enum ComponentTypeEnum {
  BODY = 'BODY',
  HEADER = 'HEADER',
  FOOTER = 'FOOTER',
  BUTTONS = 'BUTTONS',
}

enum ButtonTypeEnum {
  URL = 'URL',
  QUICK_REPLY = 'QUICK_REPLY',
}

interface ButtonType {
  type: ButtonTypeEnum;
  text: string;
  url?: string; // Optional for QUICK_REPLY, required for URL
  example?: string[];
}

interface BodyComponent {
  type: ComponentTypeEnum.BODY;
  text: string;
  example: { body_text: string[][] };
}

interface HeaderComponent {
  type: ComponentTypeEnum.HEADER;
  format: 'TEXT' | 'IMAGE' | 'VIDEO' | 'AUDIO' | 'DOCUMENT';
  text?: string; // Only if format is TEXT
  example: { header_handle: string[] };
}

interface FooterComponent {
  type: ComponentTypeEnum.FOOTER;
  text: string;
}

interface ButtonsComponent {
  type: ComponentTypeEnum.BUTTONS;
  buttons: ButtonType[];
}

// Discriminated union for ComponentType
type ComponentType =
  | BodyComponent
  | HeaderComponent
  | FooterComponent
  | ButtonsComponent;
export const TemplateForm: React.FC<TemplateFormProps> = ({
  wabaTemplateDrawer,
  setUpdatedJson,
  updatedJson,
  templateDetails,
  templateItemData,
}) => {
  const [selectedComponentType, setSelectedComponentType] = useState<
    string | null
  >(null); // Add this line>

  //  General Component Fields for New Components
  const [newComponentText, setNewComponentText] = useState<string | null>(null);
  const [newComponentFormat, setNewComponentFormat] = useState<string | null>(
    null
  );

  //   header states
  const [headerUrl, setHeaderUrl] = useState<string | null>(null);

  //   Button States for New Button
  const [newButtonText, setNewButtonText] = useState<string | null>(null);
  const [newButtonType, setNewButtonType] = useState<string | null>(null);
  const [newButtonUrl, setNewButtonUrl] = useState<string | null>(null);

  //   Redux States
  const templateName = useAppSelector(getTemplateName);
  const templateLanguage = useAppSelector(getTemplateLanguage);
  const templateCategory = useAppSelector(getTemplateCategory);
  const components = useAppSelector(getTemplateComponents, shallowEqual) || [];

  //   View Modes for Template Drawer
  const isViewMode = wabaTemplateDrawer.screen === 'view';
  const isEditMode = wabaTemplateDrawer.screen === 'edit';
  const isAddMode = wabaTemplateDrawer.screen === 'add';

  //   Other States
  const isMetadataDisabled = isViewMode || isEditMode;
  const isComponentDisabled = isViewMode;

  // Count existing header components
  // Count existing header components
  const headerCount = components
    ?.filter((c) => c.type === ComponentTypeEnum.HEADER)
    ?.map((c) => c as HeaderComponent); // Explicitly cast to HeaderComponent[]
  const hasTextHeader = headerCount?.some((h) => h?.format === 'TEXT');
  const hasNonTextHeader = headerCount?.some(
    (h) => h?.format !== 'TEXT' && h?.format !== undefined
  );

  // count existing body components
  const bodyCount =
    components?.filter((c) => c?.type === ComponentTypeEnum.BODY)?.length || 0;

  // count existing footer components
  const footerCount =
    components?.filter((c) => c?.type === ComponentTypeEnum.FOOTER)?.length ||
    0;

  // count existing button components
  const buttonsList = components
    ?.filter((c) => c?.type === ComponentTypeEnum.BUTTONS)
    ?.map((c) => c as ButtonsComponent);

  const UrlButtonsCount =
    buttonsList
      ?.flatMap((b) => b?.buttons)
      ?.filter((b) => b?.type === ButtonTypeEnum.URL).length || 0;
  const QuickReplyButtonsCount =
    buttonsList
      ?.flatMap((b) => b?.buttons)
      ?.filter((b) => b?.type === ButtonTypeEnum.QUICK_REPLY)?.length || 0;

  // Disable non-text formats if a non-text format is already added
  const isNonTextFormatDisabled = hasNonTextHeader;

  // Disable text format if a non-text format is already added and text format is already added
  const isTextFormatDisabled = hasTextHeader && hasNonTextHeader;
  const isHeaderDisabled = isNonTextFormatDisabled && isTextFormatDisabled;
  const isBodyDisabled = bodyCount >= 1;
  const isFooterDisabled = footerCount >= 1;
  const isURLButtonsDisabled = UrlButtonsCount > 1;
  const isQuickReplyButtonsDisabled = QuickReplyButtonsCount > 1;
  const isButtonsDisabled = isURLButtonsDisabled && isQuickReplyButtonsDisabled;

  function isBodyComponent(component: any): component is BodyComponent {
    return (
      component &&
      component.type === ComponentTypeEnum.BODY &&
      component.example &&
      Array.isArray(component.example.body_text)
    );
  }
  function isHeaderComponent(component: any): component is HeaderComponent {
    return (
      component &&
      component.type === ComponentTypeEnum.HEADER &&
      component.example &&
      Array.isArray(component.example.header_handle)
    );
  }

  function isButtonsComponent(component: any): component is ButtonsComponent {
    return (
      component &&
      component.type === ComponentTypeEnum.BUTTONS &&
      Array.isArray(component.buttons)
    );
  }

  const handleTemplateNameChange = (value: string) => {
    dispatch(updateTemplateName(value));
  };

  const handleTemplateLanguageChange = (value: Languages) => {
    dispatch(updateTemplateLanguage(value));
  };

  const handleTemplateCategoryChange = (value: TemplateCategory) => {
    dispatch(updateTemplateCategory(value));
  };

  const handleComponentChange = (index: number, field: string, value: any) => {
    const updatedComponents = [...components];
    updatedComponents[index] = {
      ...updatedComponents[index],
      [field]: value,
    };
    dispatch(updateTemplateComponents(updatedComponents));
  };

  const handleTextChange = (componentIndex: number, value: string) => {
    handleComponentChange(componentIndex, 'text', value);
  };

  const handleFormatChange = (componentIndex: number, value: string) => {
    handleComponentChange(componentIndex, 'format', value);
  };

  // Handle Body Example Change
  const handleBodyExampleChange = (
    componentIndex: number,
    exampleIndex: number,
    value: string
  ) => {
    const updatedComponents = components?.map((component, index) => {
      if (index === componentIndex && isBodyComponent(component)) {
        const bodyComponent = component as BodyComponent; // Type assertion
        return {
          ...bodyComponent, // Now TypeScript knows it's an object
          example: {
            body_text: bodyComponent?.example?.body_text?.map((textArray, i) =>
              i === exampleIndex
                ? textArray?.map((text, j) => (j === 0 ? value : text))
                : textArray
            ),
          },
        };
      }
      return component;
    });

    dispatch(updateTemplateComponents(updatedComponents));
  };

  // Add Body Example
  const addBodyExample = (componentIndex: number) => {
    const updatedComponents = components?.map((component, index) => {
      if (index === componentIndex && isBodyComponent(component)) {
        const bodyComponent = component as BodyComponent; // Type assertion
        return {
          ...bodyComponent,
          example: {
            body_text: [...(bodyComponent.example.body_text || []), ['']], // Add a new array of strings
          },
        };
      }
      return component;
    });

    dispatch(updateTemplateComponents(updatedComponents));
  };
  // Remove Body Example
  const removeBodyExample = (componentIndex: number, exampleIndex: number) => {
    const updatedComponents = components?.map((component, index) => {
      if (index === componentIndex && isBodyComponent(component)) {
        return {
          ...component,
          example: {
            body_text: component?.example?.body_text?.filter(
              (_, i) => i !== exampleIndex
            ),
          },
        };
      }
      return component;
    });

    dispatch(updateTemplateComponents(updatedComponents));
  };

  // Handle Header Example Change
  const handleHeaderExampleChange = (
    componentIndex: number,
    exampleIndex: number,
    value: string
  ) => {
    const updatedComponents = components?.map((component, index) => {
      if (index === componentIndex && isHeaderComponent(component)) {
        return {
          ...component,
          example: {
            header_handle: component?.example?.header_handle?.map((text, i) =>
              i === exampleIndex ? value : text
            ),
          },
        };
      }
      return component;
    });

    dispatch(updateTemplateComponents(updatedComponents));
  };

  // Add Header Example
  const addHeaderExample = (componentIndex: number) => {
    const updatedComponents = components?.map((component, index) => {
      if (index === componentIndex && isHeaderComponent(component)) {
        return {
          ...component,
          example: {
            header_handle: [...(component?.example?.header_handle || []), ''],
          },
        };
      }
      return component;
    });

    dispatch(updateTemplateComponents(updatedComponents));
  };

  // Remove Header Example
  const removeHeaderExample = (
    componentIndex: number,
    exampleIndex: number
  ) => {
    const updatedComponents = components?.map((component, index) => {
      if (index === componentIndex && isHeaderComponent(component)) {
        return {
          ...component,
          example: {
            header_handle: component?.example?.header_handle?.filter(
              (_, i) => i !== exampleIndex
            ),
          },
        };
      }
      return component;
    });

    dispatch(updateTemplateComponents(updatedComponents));
  };

  const handleButtonChange = (
    componentIndex: number,
    buttonIndex: number,
    field: string,
    value: any
  ) => {
    const updatedComponents = components?.map((component, index) => {
      if (index === componentIndex && isButtonsComponent(component)) {
        // Create a deep copy of the buttons array
        const updatedButtons = component?.buttons?.map((button, i) => {
          if (i === buttonIndex) {
            // Update the specific field
            const updatedButton = { ...button, [field]: value };

            // Ensure URL is defined when type is 'URL'
            if (
              field === 'type' &&
              value === ButtonTypeEnum.URL &&
              !updatedButton?.url
            ) {
              updatedButton.url = ''; // Default to an empty string
            }

            return updatedButton;
          }
          return button;
        });

        // Return the updated component with the new buttons array
        return { ...component, buttons: updatedButtons };
      }
      return component;
    });

    dispatch(updateTemplateComponents(updatedComponents));
  };

  // Handle Button Example Change
  const handleButtonExampleChange = (
    componentIndex: number,
    buttonIndex: number,
    exampleIndex: number,
    value: string
  ) => {
    const updatedComponents = components?.map((component, index) => {
      if (index === componentIndex && isButtonsComponent(component)) {
        const updatedButtons = component?.buttons?.map((button, i) => {
          if (i === buttonIndex) {
            return {
              ...button,
              example: button?.example?.map((example, j) =>
                j === exampleIndex ? value : example
              ),
            };
          }
          return button;
        });

        return { ...component, buttons: updatedButtons };
      }
      return component;
    });

    dispatch(updateTemplateComponents(updatedComponents));
  };

  // Add Button Example
  const addButtonExample = (componentIndex: number, buttonIndex: number) => {
    const updatedComponents = components?.map((component, index) => {
      if (index === componentIndex && isButtonsComponent(component)) {
        const updatedButtons = component?.buttons?.map((button, i) => {
          if (i === buttonIndex) {
            return {
              ...button,
              example: [...(button?.example || []), ''], // Add a new empty string to the example array
            };
          }
          return button;
        });

        return { ...component, buttons: updatedButtons };
      }
      return component;
    });

    dispatch(updateTemplateComponents(updatedComponents));
  };
  // Remove Button Example
  const removeButtonExample = (
    componentIndex: number,
    buttonIndex: number,
    exampleIndex: number
  ) => {
    const updatedComponents = components?.map((component, index) => {
      if (index === componentIndex && isButtonsComponent(component)) {
        const updatedButtons = component?.buttons?.map((button, i) => {
          if (i === buttonIndex) {
            return {
              ...button,
              example: button?.example?.filter((_, j) => j !== exampleIndex), // Remove the example at the specified index
            };
          }
          return button;
        });

        return { ...component, buttons: updatedButtons };
      }
      return component;
    });

    dispatch(updateTemplateComponents(updatedComponents));
  };
  const handleAddComponent = () => {
    const newComponent = {
      type: selectedComponentType,
      text: newComponentText,
      format:
        selectedComponentType === ComponentTypeEnum.HEADER
          ? newComponentFormat
          : undefined,
      url:
        selectedComponentType === ComponentTypeEnum.HEADER
          ? headerUrl
          : undefined,
      buttons:
        selectedComponentType === ComponentTypeEnum.BUTTONS
          ? [
              {
                type: newButtonType as ButtonTypeEnum,
                text: newButtonText || '',
                url: newButtonUrl || '',
              },
            ]
          : undefined,
    };

    const updatedNewComponent = [
      ...components,
      {
        ...newComponent,
        example:
          selectedComponentType === ComponentTypeEnum.BODY
            ? { body_text: [['']] } // Initialize body_text as string[][]
            : selectedComponentType === ComponentTypeEnum.HEADER
            ? { header_handle: [''] } // Initialize header_handle as string[]
            : undefined,
      },
    ] as ComponentType[];

    dispatch(updateTemplateComponents(updatedNewComponent));

    // Reset all states
    setSelectedComponentType('');
    setNewComponentText('');
    setNewComponentFormat('');
    setHeaderUrl(null);
    setNewButtonType('');
    setNewButtonText('');
    setNewButtonUrl('');
  };

  //   remove all components
  const handleRemoveAllComponents = () => {
    // Remove all components except BODY
    const updatedComponents = components.filter(
      (component) => component?.type === 'BODY'
    );
    dispatch(updateTemplateComponents(updatedComponents));
  };

  const getExamples = (
    component: ComponentType,
    type: 'body' | 'header' | 'buttons',
    buttonIndex?: number
  ): string[] => {
    // Handle BODY component
    if (type === 'body' && component?.type === ComponentTypeEnum.BODY) {
      return component?.example?.body_text?.flat(); // Flatten the 2D array
    }

    // Handle HEADER component
    if (type === 'header' && component?.type === ComponentTypeEnum.HEADER) {
      return component?.example?.header_handle;
    }

    // Handle BUTTONS component
    if (type === 'buttons' && component?.type === ComponentTypeEnum.BUTTONS) {
      if (buttonIndex !== undefined && component?.buttons?.[buttonIndex]) {
        return component?.buttons?.[buttonIndex]?.example || [];
      }
      return [];
    }

    // Default return for unsupported types
    return [];
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const fileUrl = URL.createObjectURL(file);
      setHeaderUrl(fileUrl); // Update the headerUrl state
    }
  };

  const handleDeleteComponent = (componentIndex: number) => {
    const updatedComponents = components?.filter(
      (_, index) => index !== componentIndex
    );
    dispatch(updateTemplateComponents(updatedComponents));
  };

  //   useEffects :
  const isInitializedRef = useRef(false);

  useEffect(() => {
    if (
      (isViewMode || isEditMode) &&
      templateDetails &&
      !isInitializedRef?.current
    ) {
      const template = templateDetails;
      dispatch(updateTemplateName(template?.name || ''));
      dispatch(
        updateTemplateLanguage(
          template?.language ||
            templateItemData?.language ||
            templateItemData?.templateBody?.language ||
            ''
        )
      );
      dispatch(
        updateTemplateCategory(
          template.category ||
            templateItemData?.category ||
            templateItemData?.templateBody?.category ||
            ''
        )
      );
      dispatch(
        updateTemplateComponents(
          template.components ||
            templateItemData?.templateBody?.components ||
            []
        )
      );
    } else {
      dispatch(updateTemplateName(''));
      dispatch(updateTemplateLanguage(''));
      dispatch(updateTemplateCategory(''));
      dispatch(
        updateTemplateComponents([
          {
            type: ComponentTypeEnum.BODY,
            text: '',
            example: { body_text: [['']] },
          },
        ])
      );
    }
    // Mark initialization as complete
    isInitializedRef.current = true;
  }, [templateDetails]); // Only depends on templateDetails // Removed cleanup function

  useEffect(() => {
    const updatedJsonData = {
      name: templateName,
      language: templateLanguage,
      category: templateCategory,
      components: components
        .map((component) => {
          // Validate BODY component
          if (component.type === ComponentTypeEnum.BODY) {
            if (!component?.text?.trim()) {
              return null; // Skip if text is empty or null
            }
            return {
              type: component?.type,
              text: component?.text,
              example: { body_text: component?.example?.body_text || [''] },
            };
          }

          // Validate HEADER component
          if (component?.type === ComponentTypeEnum.HEADER) {
            if (!component?.text?.trim() && component?.format === 'TEXT') {
              return null; // Skip if text is empty or null for TEXT format
            }
            return {
              type: component?.type,
              format: component?.format,
              text: component?.text || '', // Ensure text is not null
              url:
                /*{component?.url}*/ component?.format &&
                component?.format !== 'TEXT'
                  ? 'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg'
                  : '', // Ensure url is not null
              example: {
                header_handle: component?.example?.header_handle || [''],
              },
            };
          }

          // Validate FOOTER component
          if (component?.type === ComponentTypeEnum.FOOTER) {
            if (!component?.text?.trim()) {
              return null; // Skip if text is empty or null
            }
            return {
              type: component?.type,
              text: component?.text,
            };
          }

          // Validate BUTTONS component
          if (component?.type === ComponentTypeEnum.BUTTONS) {
            const validButtons = component?.buttons
              ?.map((button) => {
                if (!button.text?.trim()) {
                  return null; // Skip if button text is empty or null
                }
                return {
                  type: button?.type,
                  text: button?.text,
                  url: button?.url || '', // Ensure url is not null
                  example: button?.example || [],
                };
              })
              ?.filter(Boolean); // Remove null buttons

            if (!validButtons?.length) {
              return null; // Skip if no valid buttons
            }

            return {
              type: component?.type,
              buttons: validButtons,
            };
          }

          return null; // Skip unknown component types
        })
        .filter(Boolean), // Remove null components
    };

    setUpdatedJson(updatedJsonData);
  }, [templateName, templateLanguage, templateCategory, components]);

  useEffect(() => {}, []);

  return (
    <Box component={Paper} p={3} variant="outlined">
      <Grid container spacing={3}>
        {/* Template Name */}
        <Grid item xs={12} md={4}>
          <TextField
            label="Template Name"
            fullWidth // Ensures the TextField takes the full width of the Grid item
            value={templateName}
            onChange={(e) => handleTemplateNameChange(e.target.value)}
            disabled={isMetadataDisabled}
            variant="outlined"
            required={isAddMode}
          />
        </Grid>

        {/* Template Language */}
        <Grid item xs={12} md={4}>
          <FormControl
            fullWidth // Ensures the FormControl takes the full width of the Grid item
            variant="outlined"
            disabled={isMetadataDisabled}
            required={isAddMode}
          >
            <InputLabel>Template Language</InputLabel>
            <Select
              value={templateLanguage}
              onChange={(e) =>
                handleTemplateLanguageChange(e.target.value as Languages)
              }
              label="Template Language"
              fullWidth // Ensures the Select takes the full width of the FormControl
            >
              <MenuItem value="en">English</MenuItem>
              <MenuItem value="hi">Hindi</MenuItem>
              {/* Add more languages as needed */}
            </Select>
          </FormControl>
        </Grid>

        {/* Template Category */}
        <Grid item xs={12} md={4}>
          <FormControl
            fullWidth // Ensures the FormControl takes the full width of the Grid item
            variant="outlined"
            disabled={isMetadataDisabled}
            required={isAddMode}
          >
            <InputLabel>Template Category</InputLabel>
            <Select
              value={templateCategory}
              onChange={(e) =>
                handleTemplateCategoryChange(e.target.value as TemplateCategory)
              }
              label="Template Category"
              fullWidth // Ensures the Select takes the full width of the FormControl
            >
              <MenuItem value="MARKETING">Marketing</MenuItem>
              <MenuItem value="UTILITY">Utility</MenuItem>
              {/* Add more categories as needed */}
            </Select>
          </FormControl>
        </Grid>

        {/* Components Section */}
        <Grid item xs={12}>
          <Box display="flex" gap={2} mb={3}>
            <FormControl fullWidth variant="outlined">
              <InputLabel>Add Component</InputLabel>
              <Select
                value={selectedComponentType || ''}
                onChange={(e) => setSelectedComponentType(e.target.value)}
                label="Add Component"
                fullWidth // Ensures the Select takes the full width of the FormControl
              >
                <MenuItem value="BODY" disabled={isBodyDisabled}>
                  Body
                </MenuItem>
                <MenuItem value="HEADER" disabled={isHeaderDisabled}>
                  Header
                </MenuItem>
                <MenuItem value="FOOTER" disabled={isFooterDisabled}>
                  Footer
                </MenuItem>
                <MenuItem value="BUTTONS" disabled={isButtonsDisabled}>
                  Buttons
                </MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="contained"
              onClick={handleAddComponent}
              disabled={!selectedComponentType}
            >
              Add Component
            </Button>
            <Button
              variant="outlined"
              color="error"
              onClick={handleRemoveAllComponents}
              disabled={isViewMode}
            >
              Remove All Components
            </Button>
          </Box>
        </Grid>

        {selectedComponentType === 'BODY' && (
          <Grid item xs={12}>
            <TextField
              label="Body Text"
              fullWidth // Ensures the TextField takes the full width of the Grid item
              multiline
              rows={3}
              value={newComponentText}
              onChange={(e) => setNewComponentText(e.target.value)}
              variant="outlined"
              margin="normal"
            />
          </Grid>
        )}

        {selectedComponentType === 'HEADER' && (
          <Grid item xs={12}>
            <FormControl fullWidth variant="outlined" margin="normal">
              <InputLabel>Header Format</InputLabel>
              <Select
                value={newComponentFormat || ''}
                onChange={(e) => setNewComponentFormat(e.target.value)}
                label="Header Format"
                fullWidth // Ensures the Select takes the full width of the FormControl
              >
                <MenuItem value="TEXT" disabled={isTextFormatDisabled}>
                  Text
                </MenuItem>
                <MenuItem value="IMAGE" disabled={isNonTextFormatDisabled}>
                  Image
                </MenuItem>
                <MenuItem value="VIDEO" disabled={isNonTextFormatDisabled}>
                  Video
                </MenuItem>
                <MenuItem value="DOCUMENT" disabled={isNonTextFormatDisabled}>
                  Document
                </MenuItem>
                <MenuItem value="AUDIO" disabled={isNonTextFormatDisabled}>
                  Audio
                </MenuItem>
              </Select>
            </FormControl>

            {newComponentFormat === 'TEXT' && (
              <TextField
                label="Header Text"
                fullWidth // Ensures the TextField takes the full width of the Grid item
                value={newComponentText}
                onChange={(e) => setNewComponentText(e.target.value)}
                variant="outlined"
                margin="normal"
              />
            )}

            {newComponentFormat !== 'TEXT' && (
              <>
                <Button
                  variant="outlined"
                  startIcon={<FileUploadIcon />}
                  onClick={() =>
                    document.getElementById('file-upload')?.click()
                  }
                  sx={{ mt: 2 }}
                >
                  Upload {newComponentFormat}
                </Button>
                {headerUrl && (
                  <Typography variant="subtitle2" gutterBottom mt={2}>
                    Uploaded File: {headerUrl}
                  </Typography>
                )}
              </>
            )}

            <input
              id="file-upload"
              type="file"
              style={{ display: 'none' }}
              onChange={handleFileUpload}
            />
          </Grid>
        )}

        {selectedComponentType === 'FOOTER' && (
          <Grid item xs={12}>
            <TextField
              label="Footer Text"
              fullWidth // Ensures the TextField takes the full width of the Grid item
              value={newComponentText}
              onChange={(e) => setNewComponentText(e.target.value)}
              variant="outlined"
              margin="normal"
            />
          </Grid>
        )}

        {selectedComponentType === 'BUTTONS' && (
          <Grid item xs={12}>
            <FormControl fullWidth variant="outlined" margin="normal">
              <InputLabel>Button Type</InputLabel>
              <Select
                value={newButtonType || ''}
                onChange={(e) => setNewButtonType(e.target.value)}
                label="Button Type"
                fullWidth // Ensures the Select takes the full width of the FormControl
              >
                <MenuItem value="URL" disabled={isURLButtonsDisabled}>
                  URL
                </MenuItem>
                <MenuItem
                  value="QUICK_REPLY"
                  disabled={isQuickReplyButtonsDisabled}
                >
                  Quick Reply
                </MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="Button Text"
              fullWidth // Ensures the TextField takes the full width of the Grid item
              value={newButtonText}
              onChange={(e) => setNewButtonText(e.target.value)}
              variant="outlined"
              margin="normal"
            />

            {newButtonType === 'URL' && (
              <TextField
                label="URL"
                fullWidth // Ensures the TextField takes the full width of the Grid item
                value={newButtonUrl}
                onChange={(e) => setNewButtonUrl(e.target.value)}
                variant="outlined"
                margin="normal"
              />
            )}
          </Grid>
        )}

        {/* Render Components */}
        {components &&
          Array.isArray(components) &&
          components?.map((component, componentIndex) => (
            <Grid item xs={12} key={componentIndex}>
              <Box
                mb={3}
                p={2}
                border={1}
                borderColor="divider"
                borderRadius={1}
              >
                {/* BODY Component */}
                {component?.type === ComponentTypeEnum.BODY && (
                  <>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography variant="subtitle1" gutterBottom>
                        Type: {component?.type}
                      </Typography>
                      <IconButton
                        color="error"
                        onClick={() => handleDeleteComponent(componentIndex)}
                        disabled // Disable delete button for BODY
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                    <TextField
                      label="Text"
                      fullWidth // Ensures the TextField takes the full width of the Box
                      multiline
                      rows={3}
                      value={component?.text || ''}
                      onChange={(e) =>
                        handleTextChange(componentIndex, e.target.value)
                      }
                      variant="outlined"
                      margin="normal"
                      disabled={isComponentDisabled}
                      required={isAddMode || isEditMode}
                    />

                    <Typography variant="subtitle2" gutterBottom mt={2}>
                      Body Examples
                    </Typography>

                    {getExamples(component as ComponentType, 'body')?.map(
                      (example, exampleIndex) => (
                        <Box
                          key={exampleIndex}
                          display="flex"
                          alignItems="center"
                          mb={1}
                        >
                          <TextField
                            fullWidth // Ensures the TextField takes the full width of the Box
                            label={`Example ${exampleIndex + 1}`}
                            value={example}
                            onChange={(e) =>
                              handleBodyExampleChange(
                                componentIndex,
                                exampleIndex,
                                e.target.value
                              )
                            }
                            variant="outlined"
                            size="small"
                            disabled={isComponentDisabled}
                          />
                          {!isComponentDisabled && (
                            <IconButton
                              color="error"
                              onClick={() =>
                                removeBodyExample(componentIndex, exampleIndex)
                              }
                            >
                              <DeleteIcon />
                            </IconButton>
                          )}
                        </Box>
                      )
                    )}

                    {!isComponentDisabled && (
                      <Button
                        startIcon={<AddIcon />}
                        variant="outlined"
                        size="small"
                        onClick={() => addBodyExample(componentIndex)}
                        sx={{ mt: 1 }}
                      >
                        Add Example
                      </Button>
                    )}
                  </>
                )}

                {/* HEADER Component */}
                {component?.type === 'HEADER' && (
                  <>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography variant="subtitle1" gutterBottom>
                        Type: {component?.type}
                      </Typography>
                      <IconButton
                        color="error"
                        onClick={() => handleDeleteComponent(componentIndex)}
                        disabled={isComponentDisabled}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                    <FormControl
                      fullWidth // Ensures the FormControl takes the full width of the Box
                      variant="outlined"
                      margin="normal"
                      disabled={isComponentDisabled}
                      required={isAddMode || isEditMode}
                    >
                      <InputLabel>Format</InputLabel>
                      <Select
                        value={component?.format || ''}
                        onChange={(e) =>
                          handleFormatChange(componentIndex, e.target.value)
                        }
                        label="Format"
                        fullWidth // Ensures the Select takes the full width of the FormControl
                      >
                        <MenuItem value="TEXT" disabled={isTextFormatDisabled}>
                          Text
                        </MenuItem>
                        <MenuItem
                          value="IMAGE"
                          disabled={isNonTextFormatDisabled}
                        >
                          Image
                        </MenuItem>
                        <MenuItem
                          value="VIDEO"
                          disabled={isNonTextFormatDisabled}
                        >
                          Video
                        </MenuItem>
                        <MenuItem
                          value="DOCUMENT"
                          disabled={isNonTextFormatDisabled}
                        >
                          Document
                        </MenuItem>
                        <MenuItem
                          value="AUDIO"
                          disabled={isNonTextFormatDisabled}
                        >
                          Audio
                        </MenuItem>
                      </Select>
                    </FormControl>

                    {component?.format === 'TEXT' && (
                      <TextField
                        label="Header Text"
                        fullWidth // Ensures the TextField takes the full width of the Box
                        value={component?.text || ''}
                        onChange={(e) =>
                          handleTextChange(componentIndex, e.target.value)
                        }
                        variant="outlined"
                        margin="normal"
                        disabled={isComponentDisabled}
                        required={isAddMode || isEditMode}
                      />
                    )}

                    {component?.format !== 'TEXT' && (
                      <Box>
                        <Typography variant="subtitle2" gutterBottom mt={2}>
                          Uploaded File: {component?.url}
                        </Typography>
                      </Box>
                    )}

                    <Typography variant="subtitle2" gutterBottom mt={2}>
                      Header Examples
                    </Typography>

                    {getExamples(component as ComponentType, 'header')?.map(
                      (example, exampleIndex) => (
                        <Box
                          key={exampleIndex}
                          display="flex"
                          alignItems="center"
                          mb={1}
                        >
                          <TextField
                            fullWidth // Ensures the TextField takes the full width of the Box
                            label={`Example ${exampleIndex + 1}`}
                            value={example}
                            onChange={(e) =>
                              handleHeaderExampleChange(
                                componentIndex,
                                exampleIndex,
                                e.target.value
                              )
                            }
                            variant="outlined"
                            size="small"
                            disabled={isComponentDisabled}
                          />
                          {!isComponentDisabled && (
                            <IconButton
                              color="error"
                              onClick={() =>
                                removeHeaderExample(
                                  componentIndex,
                                  exampleIndex
                                )
                              }
                            >
                              <DeleteIcon />
                            </IconButton>
                          )}
                        </Box>
                      )
                    )}

                    {!isComponentDisabled && (
                      <Button
                        startIcon={<AddIcon />}
                        variant="outlined"
                        size="small"
                        onClick={() => addHeaderExample(componentIndex)}
                        sx={{ mt: 1 }}
                      >
                        Add Example
                      </Button>
                    )}
                  </>
                )}

                {/* FOOTER Component */}
                {component?.type === 'FOOTER' && (
                  <>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography variant="subtitle1" gutterBottom>
                        Type: {component?.type}
                      </Typography>
                      <IconButton
                        color="error"
                        onClick={() => handleDeleteComponent(componentIndex)}
                        disabled={isComponentDisabled}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                    <TextField
                      label="Footer Text"
                      fullWidth // Ensures the TextField takes the full width of the Box
                      value={component?.text || ''}
                      onChange={(e) =>
                        handleTextChange(componentIndex, e.target.value)
                      }
                      variant="outlined"
                      margin="normal"
                      disabled={isComponentDisabled}
                      required={isAddMode || isEditMode}
                    />
                  </>
                )}

                {/* BUTTONS Component */}
                {component?.type === 'BUTTONS' && (
                  <>
                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography variant="subtitle1" gutterBottom>
                        Type: {component?.type}
                      </Typography>
                      <IconButton
                        color="error"
                        onClick={() => handleDeleteComponent(componentIndex)}
                        disabled={isComponentDisabled}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                    {(component.buttons || []).map((button, buttonIndex) => (
                      <Box
                        key={buttonIndex}
                        p={2}
                        mb={2}
                        border={1}
                        borderColor="divider"
                        borderRadius={1}
                      >
                        <Typography variant="subtitle2" gutterBottom>
                          Button {buttonIndex + 1}
                        </Typography>

                        <FormControl
                          fullWidth // Ensures the FormControl takes the full width of the Box
                          variant="outlined"
                          margin="normal"
                          disabled={isComponentDisabled}
                          required={isAddMode || isEditMode}
                        >
                          <InputLabel>Button Type</InputLabel>
                          <Select
                            value={button.type || ''}
                            onChange={(e) =>
                              handleButtonChange(
                                componentIndex,
                                buttonIndex,
                                'type',
                                e.target.value
                              )
                            }
                            label="Button Type"
                            fullWidth // Ensures the Select takes the full width of the FormControl
                          >
                            <MenuItem value="URL">URL</MenuItem>
                            <MenuItem value="QUICK_REPLY">Quick Reply</MenuItem>
                          </Select>
                        </FormControl>

                        <TextField
                          label="Button Text"
                          fullWidth // Ensures the TextField takes the full width of the Box
                          value={button.text || ''}
                          onChange={(e) =>
                            handleButtonChange(
                              componentIndex,
                              buttonIndex,
                              'text',
                              e.target.value
                            )
                          }
                          variant="outlined"
                          margin="normal"
                          disabled={isComponentDisabled}
                          required={isAddMode || isEditMode}
                        />

                        {button.type === 'URL' && (
                          <TextField
                            label="URL"
                            fullWidth // Ensures the TextField takes the full width of the Box
                            value={button.url || ''}
                            onChange={(e) =>
                              handleButtonChange(
                                componentIndex,
                                buttonIndex,
                                'url',
                                e.target.value
                              )
                            }
                            variant="outlined"
                            margin="normal"
                            disabled={isComponentDisabled}
                            required={isAddMode || isEditMode}
                          />
                        )}

                        <Typography variant="subtitle2" gutterBottom mt={2}>
                          Button Examples
                        </Typography>

                        {/* Use getExamples to render button examples */}
                        {getExamples(
                          component as ComponentType,
                          'buttons',
                          buttonIndex
                        )?.map((example, exampleIndex) => (
                          <Box
                            key={exampleIndex}
                            display="flex"
                            alignItems="center"
                            mb={1}
                          >
                            <TextField
                              fullWidth // Ensures the TextField takes the full width of the Box
                              label={`Example ${exampleIndex + 1}`}
                              value={example}
                              onChange={(e) =>
                                handleButtonExampleChange(
                                  componentIndex,
                                  buttonIndex,
                                  exampleIndex,
                                  e.target.value
                                )
                              }
                              variant="outlined"
                              size="small"
                              disabled={isComponentDisabled}
                            />
                            {!isComponentDisabled && (
                              <IconButton
                                color="error"
                                onClick={() =>
                                  removeButtonExample(
                                    componentIndex,
                                    buttonIndex,
                                    exampleIndex
                                  )
                                }
                              >
                                <DeleteIcon />
                              </IconButton>
                            )}
                          </Box>
                        ))}

                        {!isComponentDisabled && (
                          <Button
                            startIcon={<AddIcon />}
                            variant="outlined"
                            size="small"
                            onClick={() =>
                              addButtonExample(componentIndex, buttonIndex)
                            }
                            sx={{ mt: 1 }}
                          >
                            Add Example
                          </Button>
                        )}
                      </Box>
                    ))}
                  </>
                )}
              </Box>
            </Grid>
          ))}
      </Grid>
    </Box>
  );
};
