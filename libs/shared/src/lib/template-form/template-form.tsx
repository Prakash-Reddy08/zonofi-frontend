import React, { useEffect, useMemo, useState } from 'react';
import { BodyComponentWithMarkdown } from './component/BodyComponentWithMarkdown';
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
  Radio,
  RadioGroup,
  FormControlLabel,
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
import { ZoInputText, ZoInputTextArea, ZoSelect } from '@zonofi/zo-components';
import { SHARED_SVGS } from '../assets';

interface TemplateFormProps {
  wabaTemplateDrawer: {
    open: boolean;
    screen: string;
  };
  templateDetails?: any;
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
  url?: string;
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
  text?: string;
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

type ComponentType =
  | BodyComponent
  | HeaderComponent
  | FooterComponent
  | ButtonsComponent;

const categoryOptions = [
  {
    label: 'Utility',
    subValue: 'Send promotions or information about your product',
    value: 'UTILITY',
    icon: SHARED_SVGS.NotificationFilled,
  },
  {
    label: 'Marketing',
    subValue: 'Send messages about an existing order or account',
    icon: SHARED_SVGS.CampaignFilled,
    value: 'MARKETING',
  },
];

const languageOptions = [
  { label: 'English', value: 'en' },
  { label: 'Hindi', value: 'hi' },
];

export const TemplateForm: React.FC<TemplateFormProps> = ({
  wabaTemplateDrawer,
  setUpdatedJson,
  updatedJson,
  templateDetails,
  templateItemData,
}) => {
  const [headerUrl, setHeaderUrl] = useState<string | null>(null);
  const [newButtonText, setNewButtonText] = useState<string | null>(null);
  const [newButtonType, setNewButtonType] = useState<string | null>(null);
  const [newButtonUrl, setNewButtonUrl] = useState<string | null>(null);

  const templateName = useAppSelector(getTemplateName);
  const templateLanguage = useAppSelector(getTemplateLanguage);
  const templateCategory = useAppSelector(getTemplateCategory);
  const components = useAppSelector(getTemplateComponents, shallowEqual) || [];

  const isViewMode = wabaTemplateDrawer.screen === 'view';
  const isEditMode = wabaTemplateDrawer.screen === 'edit';
  const isAddMode = wabaTemplateDrawer.screen === 'add';

  const isMetadataDisabled = isViewMode || isEditMode;
  const isComponentDisabled = isViewMode;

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

  const handleBodyExampleChange = (
    componentIndex: number,
    exampleIndex: number,
    value: string
  ) => {
    const updatedComponents = components?.map((component, index) => {
      if (
        index === componentIndex &&
        component?.type === ComponentTypeEnum.BODY
      ) {
        const bodyComponent = component as BodyComponent;
        return {
          ...bodyComponent,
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

  const addBodyExample = (componentIndex: number) => {
    const updatedComponents = components?.map((component, index) => {
      if (
        index === componentIndex &&
        component?.type === ComponentTypeEnum.BODY
      ) {
        const bodyComponent = component as BodyComponent;
        return {
          ...bodyComponent,
          example: {
            body_text: [...(bodyComponent.example.body_text || []), ['']],
          },
        };
      }
      return component;
    });

    dispatch(updateTemplateComponents(updatedComponents));
  };

  const removeBodyExample = (componentIndex: number, exampleIndex: number) => {
    const updatedComponents = components?.map((component, index) => {
      if (
        index === componentIndex &&
        component?.type === ComponentTypeEnum.BODY
      ) {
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

  const handleHeaderExampleChange = (
    componentIndex: number,
    exampleIndex: number,
    value: string
  ) => {
    const updatedComponents = components?.map((component, index) => {
      if (
        index === componentIndex &&
        component?.type === ComponentTypeEnum.HEADER
      ) {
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

  const addHeaderExample = (componentIndex: number) => {
    const updatedComponents = components?.map((component, index) => {
      if (
        index === componentIndex &&
        component?.type === ComponentTypeEnum.HEADER
      ) {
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

  const removeHeaderExample = (
    componentIndex: number,
    exampleIndex: number
  ) => {
    const updatedComponents = components?.map((component, index) => {
      if (
        index === componentIndex &&
        component?.type === ComponentTypeEnum.HEADER
      ) {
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
      if (
        index === componentIndex &&
        component?.type === ComponentTypeEnum.BUTTONS
      ) {
        const updatedButtons = component?.buttons?.map((button, i) => {
          if (i === buttonIndex) {
            const updatedButton = { ...button, [field]: value };
            if (
              field === 'type' &&
              value === ButtonTypeEnum.URL &&
              !updatedButton?.url
            ) {
              updatedButton.url = '';
            }
            return updatedButton;
          }
          return button;
        });

        return { ...component, buttons: updatedButtons };
      }
      return component;
    });

    dispatch(updateTemplateComponents(updatedComponents));
  };

  const handleButtonExampleChange = (
    componentIndex: number,
    buttonIndex: number,
    exampleIndex: number,
    value: string
  ) => {
    const updatedComponents = components?.map((component, index) => {
      if (
        index === componentIndex &&
        component?.type === ComponentTypeEnum.BUTTONS
      ) {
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

  const addButtonExample = (componentIndex: number, buttonIndex: number) => {
    const updatedComponents = components?.map((component, index) => {
      if (
        index === componentIndex &&
        component?.type === ComponentTypeEnum.BUTTONS
      ) {
        const updatedButtons = component?.buttons?.map((button, i) => {
          if (i === buttonIndex) {
            return {
              ...button,
              example: [...(button?.example || []), ''],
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

  const removeButtonExample = (
    componentIndex: number,
    buttonIndex: number,
    exampleIndex: number
  ) => {
    const updatedComponents = components?.map((component, index) => {
      if (
        index === componentIndex &&
        component?.type === ComponentTypeEnum.BUTTONS
      ) {
        const updatedButtons = component?.buttons?.map((button, i) => {
          if (i === buttonIndex) {
            return {
              ...button,
              example: button?.example?.filter((_, j) => j !== exampleIndex),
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

  const getExamples = (
    component: ComponentType,
    type: 'body' | 'header' | 'buttons',
    buttonIndex?: number
  ): string[] => {
    // Handle BODY component
    if (type === 'body' && component?.type === ComponentTypeEnum.BODY) {
      return component?.example?.body_text?.flat() || []; // Flatten the 2D array
    }

    // Handle HEADER component
    if (type === 'header' && component?.type === ComponentTypeEnum.HEADER) {
      return component?.example?.header_handle || [];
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
      setHeaderUrl(fileUrl);
    }
  };

  const foundComponentButton = useMemo(() => {
    return components.find((c) => c.type === ComponentTypeEnum.BUTTONS);
  }, [components]);

  const foundComponentBody = useMemo(() => {
    return components.find(
      (c) => c.type === ComponentTypeEnum.BODY
    ) as BodyComponent;
  }, [components]);

  const foundComponentHeader = useMemo(() => {
    return components.find((c) => c.type === ComponentTypeEnum.HEADER);
  }, [components]);

  const foundComponentFooter = useMemo(() => {
    return components.find((c) => c.type === ComponentTypeEnum.FOOTER);
  }, [components]);

  useEffect(() => {
    const updatedJsonData = {
      name: templateName,
      language: templateLanguage,
      category: templateCategory,
      components: components
        .map((component) => {
          if (component.type === ComponentTypeEnum.BODY) {
            if (!component?.text?.trim()) {
              return null;
            }
            return {
              type: component?.type,
              text: component?.text,
              example: { body_text: component?.example?.body_text || [''] },
            };
          }

          if (component?.type === ComponentTypeEnum.HEADER) {
            if (!component?.text?.trim() && component?.format === 'TEXT') {
              return null;
            }
            return {
              type: component?.type,
              format: component?.format,
              text: component?.text || '',
              url:
                component?.format && component?.format !== 'TEXT'
                  ? 'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg'
                  : '',
              example: {
                header_handle: component?.example?.header_handle || [''],
              },
            };
          }

          if (component?.type === ComponentTypeEnum.FOOTER) {
            if (!component?.text?.trim()) {
              return null;
            }
            return {
              type: component?.type,
              text: component?.text,
            };
          }

          if (component?.type === ComponentTypeEnum.BUTTONS) {
            const validButtons = component?.buttons
              ?.map((button) => {
                if (!button.text?.trim()) {
                  return null;
                }
                return {
                  type: button?.type,
                  text: button?.text,
                  url: button?.url || '',
                  example: button?.example || [],
                };
              })
              ?.filter(Boolean);

            if (!validButtons?.length) {
              return null;
            }

            return {
              type: component?.type,
              buttons: validButtons,
            };
          }

          return null;
        })
        .filter(Boolean),
    };

    setUpdatedJson(updatedJsonData);
  }, [templateName, templateLanguage, templateCategory, components]);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        maxWidth: '748px',
        flex: 1,
      }}
    >
      <div
        className="primary-font-regular"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          alignItems: 'center',
          padding: '16px',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        {/* Template Name, Language, and Category */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            alignItems: 'flex-start',
            background: 'white',
            padding: '16px',
            boxShadow: '0px 1px 4px 0px rgba(0, 0, 0, 0.16)',
            borderRadius: '8px',
            boxSizing: 'border-box',
            width: '100%',
          }}
        >
          {/* <TextField
            title="Template Name"
            fullWidth
            value={templateName}
            onChange={(e) => handleTemplateNameChange(e.target.value)}
            disabled={isMetadataDisabled}
            variant="outlined"
            required={isAddMode}
            sx={{ mb: 2 }}
          /> */}
          <div
            style={{
              display: 'flex',
              width: '100%',
              flexDirection: 'column',
              gap: '16px',
              alignItems: 'flex-start',
              fontSize: '16px',
              lineHeight: '22px',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
                alignItems: 'flex-start',
              }}
            >
              <span
                className="primary-font-semibold"
                style={{
                  fontSize: '16px',
                  lineHeight: '22px',
                }}
              >
                Name
              </span>
              <span
                style={{
                  fontSize: '14px',
                  lineHeight: '20px',
                  color: '#8c8c8c',
                }}
              >
                Name your message template
              </span>
            </div>
            <ZoInputText
              name="templateName"
              value={templateName}
              required={isAddMode}
              onBlur={(name) => handleTemplateNameChange(name)}
              disabled={isMetadataDisabled}
              varient="outlined"
              placeholder="Enter Template Name"
            />
          </div>
          <div
            style={{
              display: 'flex',
              width: '100%',
              gap: '16px',
              justifyContent: 'space-between',
              fontSize: '16px',
              alignItems: 'center',
            }}
          >
            <div
              className="primary-font-regular"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                flex: 1,
                alignItems: 'flex-start',
                fontSize: '16px',
                lineHeight: '22px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                  alignItems: 'flex-start',
                }}
              >
                <span
                  className="primary-font-semibold"
                  style={{ fontSize: '16px', lineHeight: '22px' }}
                >
                  Category
                </span>
                <span
                  style={{
                    fontSize: '14px',
                    lineHeight: '20px',
                    color: '#8c8c8c',
                  }}
                >
                  Choose a message template category.
                </span>
              </div>
              <ZoSelect
                options={categoryOptions}
                onSelectValue={(val) =>
                  handleTemplateCategoryChange(val as TemplateCategory)
                }
                placeholder="Select"
                value={
                  categoryOptions.find(
                    (option) => option?.value === templateCategory
                  )?.label || ''
                }
                singleSelect={true}
                required={isAddMode}
                disabled={isMetadataDisabled}
                customZoContainerStyle={{ alignSelf: 'stretch' }}
              />
            </div>
            <div
              className="primary-font-regular"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                flex: 1,
                alignItems: 'flex-start',
                fontSize: '16px',
                lineHeight: '22px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                  alignItems: 'flex-start',
                }}
              >
                <span
                  className="primary-font-semibold"
                  style={{ fontSize: '16px', lineHeight: '22px' }}
                >
                  Language
                </span>
                <span
                  style={{
                    fontSize: '14px',
                    lineHeight: '20px',
                    color: '#8c8c8c',
                  }}
                >
                  Choose language for your message template.
                </span>
              </div>
              <ZoSelect
                options={languageOptions}
                onSelectValue={(val) =>
                  handleTemplateLanguageChange(val as Languages)
                }
                placeholder="Select"
                value={
                  categoryOptions.find(
                    (option) => option?.value === templateLanguage
                  )?.label || ''
                }
                singleSelect={true}
                required={isAddMode}
                disabled={isMetadataDisabled}
                customZoContainerStyle={{ alignSelf: 'stretch' }}
              />
            </div>
            {/* <FormControl
              fullWidth
              variant="outlined"
              disabled={isMetadataDisabled}
              required={isAddMode}
              sx={{ mb: 2 }}
            >
              <InputLabel>Template Category</InputLabel>
              <Select
                value={templateCategory}
                onChange={(e) =>
                  handleTemplateCategoryChange(
                    e.target.value as TemplateCategory
                  )
                }
                label="Template Category"
              >
                <MenuItem value="MARKETING">Marketing</MenuItem>
                <MenuItem value="UTILITY">Utility</MenuItem>
              </Select>
            </FormControl> */}
          </div>
        </div>

        {/* Body Component */}
        {/* <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            alignItems: 'flex-start',
            background: 'white',
            padding: '16px',
            boxShadow: '0px 1px 4px 0px rgba(0, 0, 0, 0.16)',
            borderRadius: '8px',
            boxSizing: 'border-box',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              width: '100%',
              flexDirection: 'column',
              gap: '16px',
              alignItems: 'flex-start',
              fontSize: '16px',
              lineHeight: '22px',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
                alignItems: 'flex-start',
              }}
            >
              <span
                className="primary-font-semibold"
                style={{ fontSize: '16px', lineHeight: '22px' }}
              >
                Body
              </span>
              <span style={{ fontSize: '14px', lineHeight: '20px' }}>
                Enter the text for your message in the language that you’ve
                selected.
              </span>
            </div>
            <ZoInputTextArea
              onChange={(e) =>
                handleTextChange(
                  components.findIndex(
                    (c) => c.type === ComponentTypeEnum.BODY
                  ),
                  e.target.value
                )
              }
              disabled={isComponentDisabled}
              required={!isViewMode}
              placeholder={`Enter text in ${
                templateLanguage === 'en' ? 'english' : 'hindi'
              }`}
              value={
                foundComponentBody &&
                ('text' in foundComponentBody ? foundComponentBody?.text : '')
              }
            />
          </div>
          <Typography variant="subtitle2" gutterBottom mt={2}>
            Body Examples
          </Typography>
          {getExamples(
            components.find(
              (c) => c.type === ComponentTypeEnum.BODY
            ) as ComponentType,
            'body'
          )?.map((example, exampleIndex) => (
            <Box key={exampleIndex} display="flex" alignItems="center" mb={1}>
              <TextField
                fullWidth
                label={`Example ${exampleIndex + 1}`}
                value={example}
                onChange={(e) =>
                  handleBodyExampleChange(
                    components.findIndex(
                      (c) => c.type === ComponentTypeEnum.BODY
                    ),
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
                    removeBodyExample(
                      components.findIndex(
                        (c) => c.type === ComponentTypeEnum.BODY
                      ),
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
                addBodyExample(
                  components.findIndex((c) => c.type === ComponentTypeEnum.BODY)
                )
              }
              sx={{ mt: 1 }}
            >
              Add Example
            </Button>
          )}
        </div> */}
        <BodyComponentWithMarkdown
          componentIndex={components.findIndex(
            (c) => c.type === ComponentTypeEnum.BODY
          )}
          isComponentDisabled={isComponentDisabled}
          isViewMode={isViewMode}
          templateLanguage={templateLanguage}
          foundComponentBody={foundComponentBody}
          handleTextChange={handleTextChange}
          handleBodyExampleChange={handleBodyExampleChange}
          addBodyExample={addBodyExample}
          removeBodyExample={removeBodyExample}
          getExamples={getExamples}
          components={components}
        />

        {/* Header Component */}
        <Grid item xs={12}>
          <Box mb={3} p={2} border={1} borderColor="divider" borderRadius={1}>
            <Typography variant="subtitle1" gutterBottom>
              Header
            </Typography>
            <FormControl component="fieldset">
              <RadioGroup
                value={
                  foundComponentHeader && 'format' in foundComponentHeader
                    ? foundComponentHeader?.format
                    : ''
                }
                onChange={(e) =>
                  handleFormatChange(
                    components.findIndex(
                      (c) => c.type === ComponentTypeEnum.HEADER
                    ),
                    e.target.value
                  )
                }
              >
                <FormControlLabel
                  value="TEXT"
                  control={<Radio />}
                  label="Text"
                />
                <FormControlLabel
                  value="IMAGE"
                  control={<Radio />}
                  label="Image"
                />
                <FormControlLabel
                  value="VIDEO"
                  control={<Radio />}
                  label="Video"
                />
                <FormControlLabel
                  value="DOCUMENT"
                  control={<Radio />}
                  label="Document"
                />
                <FormControlLabel
                  value="AUDIO"
                  control={<Radio />}
                  label="Audio"
                />
              </RadioGroup>
            </FormControl>
            {foundComponentHeader &&
              'format' in foundComponentHeader &&
              foundComponentHeader.format === 'TEXT' && (
                <TextField
                  label="Header Text"
                  fullWidth
                  value={
                    foundComponentHeader && 'text' in foundComponentHeader
                      ? foundComponentHeader?.text
                      : ''
                  }
                  onChange={(e) =>
                    handleTextChange(
                      components.findIndex(
                        (c) => c.type === ComponentTypeEnum.HEADER
                      ),
                      e.target.value
                    )
                  }
                  variant="outlined"
                  margin="normal"
                  disabled={isComponentDisabled}
                  required={isAddMode || isEditMode}
                />
              )}
            {foundComponentHeader &&
              'format' in foundComponentHeader &&
              foundComponentHeader.format !== 'TEXT' && (
                <Box>
                  <Typography variant="subtitle2" gutterBottom mt={2}>
                    Uploaded File:{' '}
                    {foundComponentHeader && 'url' in foundComponentHeader
                      ? foundComponentHeader?.url
                      : ''}
                  </Typography>
                </Box>
              )}
            <Typography variant="subtitle2" gutterBottom mt={2}>
              Header Examples
            </Typography>
            {getExamples(
              components.find(
                (c) => c.type === ComponentTypeEnum.HEADER
              ) as ComponentType,
              'header'
            )?.map((example, exampleIndex) => (
              <Box key={exampleIndex} display="flex" alignItems="center" mb={1}>
                <TextField
                  fullWidth
                  label={`Example ${exampleIndex + 1}`}
                  value={example}
                  onChange={(e) =>
                    handleHeaderExampleChange(
                      components.findIndex(
                        (c) => c.type === ComponentTypeEnum.HEADER
                      ),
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
                        components.findIndex(
                          (c) => c.type === ComponentTypeEnum.HEADER
                        ),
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
                  addHeaderExample(
                    components.findIndex(
                      (c) => c.type === ComponentTypeEnum.HEADER
                    )
                  )
                }
                sx={{ mt: 1 }}
              >
                Add Example
              </Button>
            )}
          </Box>
        </Grid>

        {/* Footer Component */}
        <Grid item xs={12}>
          <Box mb={3} p={2} border={1} borderColor="divider" borderRadius={1}>
            <Typography variant="subtitle1" gutterBottom>
              Footer
            </Typography>
            <TextField
              label="Footer Text"
              fullWidth
              value={
                foundComponentFooter &&
                ('text' in foundComponentFooter
                  ? foundComponentFooter?.text
                  : '')
              }
              onChange={(e) =>
                handleTextChange(
                  components.findIndex(
                    (c) => c.type === ComponentTypeEnum.FOOTER
                  ),
                  e.target.value
                )
              }
              variant="outlined"
              margin="normal"
              disabled={isComponentDisabled}
              required={isAddMode || isEditMode}
            />
          </Box>
        </Grid>

        {/* Buttons Component */}
        <Grid item xs={12}>
          <Box mb={3} p={2} border={1} borderColor="divider" borderRadius={1}>
            <Typography variant="subtitle1" gutterBottom>
              Buttons
            </Typography>
            {(foundComponentButton && 'buttons' in foundComponentButton
              ? foundComponentButton.buttons
              : []
            ).map((button, buttonIndex) => (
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
                  fullWidth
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
                        components.findIndex(
                          (c) => c.type === ComponentTypeEnum.BUTTONS
                        ),
                        buttonIndex,
                        'type',
                        e.target.value
                      )
                    }
                    label="Button Type"
                  >
                    <MenuItem value="URL">URL</MenuItem>
                    <MenuItem value="QUICK_REPLY">Quick Reply</MenuItem>
                  </Select>
                </FormControl>
                <TextField
                  label="Button Text"
                  fullWidth
                  value={button.text || ''}
                  onChange={(e) =>
                    handleButtonChange(
                      components.findIndex(
                        (c) => c.type === ComponentTypeEnum.BUTTONS
                      ),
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
                    fullWidth
                    value={button.url || ''}
                    onChange={(e) =>
                      handleButtonChange(
                        components.findIndex(
                          (c) => c.type === ComponentTypeEnum.BUTTONS
                        ),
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
                {getExamples(
                  components.find(
                    (c) => c.type === ComponentTypeEnum.BUTTONS
                  ) as ComponentType,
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
                      fullWidth
                      label={`Example ${exampleIndex + 1}`}
                      value={example}
                      onChange={(e) =>
                        handleButtonExampleChange(
                          components.findIndex(
                            (c) => c.type === ComponentTypeEnum.BUTTONS
                          ),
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
                            components.findIndex(
                              (c) => c.type === ComponentTypeEnum.BUTTONS
                            ),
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
                      addButtonExample(
                        components.findIndex(
                          (c) => c.type === ComponentTypeEnum.BUTTONS
                        ),
                        buttonIndex
                      )
                    }
                    sx={{ mt: 1 }}
                  >
                    Add Example
                  </Button>
                )}
              </Box>
            ))}
          </Box>
        </Grid>
      </div>
    </div>
  );
};
