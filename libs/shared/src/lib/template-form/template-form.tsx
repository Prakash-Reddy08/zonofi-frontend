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
import { HeaderComponentWithMarkdown } from './component/HeaderComoponentWithMarkdown';
import { FooterComponentWithMarkdown } from './component/FooterComponentWithMarkdown';
import { FileUploadOutput } from '@zonofi/common';
import { ButtonsComponentWithMarkdown } from './component/ButtonsComponentWithMarkdown';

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
  headerMedia: {
    url: string;
    type: File['type'];
    file: File | null;
  } | null;
  setHeaderMedia: React.Dispatch<
    React.SetStateAction<{
      url: string;
      type: File['type'];
      file: File | null;
    } | null>
  >;
  uploadedFile: FileUploadOutput | any | undefined;
  setUploadedFile: (files: FileUploadOutput | any | undefined) => void;
  isFileLoading: boolean;
  setIsFileLoading: (arg: boolean) => void;
}

enum ComponentTypeEnum {
  BODY = 'BODY',
  HEADER = 'HEADER',
  FOOTER = 'FOOTER',
  BUTTONS = 'BUTTONS',
}

enum ButtonTypeEnum {
  URL = 'URL',
  FLOW = 'FLOW',
  QUICK_REPLY = 'QUICK_REPLY',
}

// New enum for URL button subtypes
enum ButtonURLSubTypeEnum {
  VIEW_CATALOGUE = 'view_catalogue',
  VIEW_PRODUCT = 'view_product',
  VIEW_ORDER = 'view_order',
  VIEW_CAMPAIGN = 'view_campaign',
  REORDER = 'reorder',
  CUSTOM_URL = 'custom_url',
}

// Mapping from subtype to display text
const ButtonURLSubTypeDisplayText: Record<ButtonURLSubTypeEnum, string> = {
  [ButtonURLSubTypeEnum.VIEW_CATALOGUE]: 'View Catalogue',
  [ButtonURLSubTypeEnum.VIEW_PRODUCT]: 'View Product',
  [ButtonURLSubTypeEnum.VIEW_ORDER]: 'View Order',
  [ButtonURLSubTypeEnum.VIEW_CAMPAIGN]: 'View Campaign',
  [ButtonURLSubTypeEnum.REORDER]: 'Reorder',
  [ButtonURLSubTypeEnum.CUSTOM_URL]: 'Custom URL',
};

// Mapping from subtype to URL template
// These URLs use variables in {{variable_name}} format
const ButtonURLSubTypeURLTemplate: Record<ButtonURLSubTypeEnum, string> = {
  [ButtonURLSubTypeEnum.VIEW_CATALOGUE]:
    'app-qa.zono.digital/{{view_catalogue}}',
  [ButtonURLSubTypeEnum.VIEW_PRODUCT]: 'app-qa.zono.digital/{{view_product}}',
  [ButtonURLSubTypeEnum.VIEW_ORDER]: 'app-qa.zono.digital/{{view_order}}',
  [ButtonURLSubTypeEnum.VIEW_CAMPAIGN]: 'app-qa.zono.digital/{{view_campaign}}',
  [ButtonURLSubTypeEnum.REORDER]: 'app-qa.zono.digital/{{reorder}}',
  [ButtonURLSubTypeEnum.CUSTOM_URL]: '', // Empty for custom URL as it will be provided by user
};

interface ButtonType {
  type: ButtonTypeEnum;
  text: string;
  url?: string;
  example?: string[];

  // For internal use
  _metadata?: {
    urlSubType?: ButtonURLSubTypeEnum;
    isExpanded?: boolean;
  };
}

interface BodyComponent {
  type: ComponentTypeEnum.BODY;
  text: string;
  example: { body_text: string[][] };
}

interface HeaderComponent {
  type: ComponentTypeEnum.HEADER;
  format: 'TEXT' | 'IMAGE' | 'VIDEO' | 'LOCATION' | 'DOCUMENT';
  text?: string;
  example?: { header_handle: string[] };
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
  headerMedia,
  setHeaderMedia,
  uploadedFile,
  setUploadedFile,
  isFileLoading,
  setIsFileLoading,
}) => {
  const [headerUrl, setHeaderUrl] = useState<string | null>(null);
  const [newButtonText, setNewButtonText] = useState<string | null>(null);
  const [newButtonType, setNewButtonType] = useState<string | null>(null);
  const [newButtonUrl, setNewButtonUrl] = useState<string | null>(null);

  // Add state for draggable items
  const [draggableItems, setDraggableItems] = useState<ButtonType[]>([]);

  const templateName = useAppSelector(getTemplateName);
  const templateLanguage = useAppSelector(getTemplateLanguage);
  const templateCategory = useAppSelector(getTemplateCategory);
  const components = useAppSelector(getTemplateComponents);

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

  const handleAddHeaderComponent = (
    format: HeaderComponent['format'],
    value: string
  ) => {
    const newComponent = {
      type: ComponentTypeEnum.HEADER,
      format: format,
      ...(format === 'TEXT'
        ? { text: value }
        : { example: { header_handle: [`${value}`] } }),
    } as HeaderComponent;

    const updatedComponents = [...components, newComponent] as ComponentType[];

    dispatch(updateTemplateComponents(updatedComponents));
  };

  const handleAddFooterComponent = (value: string) => {
    const newComponent = {
      type: ComponentTypeEnum.FOOTER,
      text: value,
    } as FooterComponent;

    const updatedComponents = [...components, newComponent] as ComponentType[];

    dispatch(updateTemplateComponents(updatedComponents));
  };

  // In your parent component (TemplateForm)
  const handleAddButtonsComponent = (
    btnType: ButtonTypeEnum,
    text: string,
    url?: string,
    urlSubType?: ButtonURLSubTypeEnum
  ) => {
    // Create the new button object WITHOUT id
    const newButton: ButtonType = {
      type: btnType,
      text: text,
      ...(btnType === ButtonTypeEnum.URL && { url }),
      example:
        urlSubType && urlSubType !== ButtonURLSubTypeEnum.CUSTOM_URL
          ? [`{{${urlSubType}}`]
          : [],
      _metadata: {
        urlSubType,
        isExpanded: true,
      },
    };

    // Check if BUTTONS component already exists
    const buttonsComponentExists = components.some(
      (component) => component?.type === ComponentTypeEnum.BUTTONS
    );

    let updatedComponents;

    if (buttonsComponentExists) {
      // Update existing BUTTONS component
      updatedComponents = components.map((component) => {
        if (component?.type === ComponentTypeEnum.BUTTONS) {
          return {
            ...component,
            buttons: [...(component.buttons || []), newButton],
          };
        }
        return component;
      });
    } else {
      // Create a new BUTTONS component
      const newButtonsComponent = {
        type: ComponentTypeEnum.BUTTONS,
        buttons: [newButton],
      } as ButtonsComponent;
      updatedComponents = [...components, newButtonsComponent];
    }

    dispatch(updateTemplateComponents(updatedComponents));
  };

  const handleComponentChange = (
    componentType: ComponentTypeEnum,
    field: string,
    value: any
  ) => {
    console.log(
      'Handle Text Change called hanleComponents change with componentType and field and value : ',
      componentType,
      field,
      value
    );
    const exisingComponent = components?.find(
      (component) => component?.type === componentType
    );
    if (exisingComponent) {
      const updatedComponents = components?.map((component, index) => {
        if (component?.type === componentType) {
          return {
            ...(componentType === ComponentTypeEnum.HEADER
              ? ({
                  ...(field === 'text'
                    ? { ...component, format: 'TEXT', text: `${value}` }
                    : field === 'format'
                    ? {
                        ...component,
                        format: value as HeaderComponent['format'],
                        example: { header_handle: [] },
                      }
                    : {
                        ...component,
                        example: { header_handle: [`${value}`] },
                      }),
                } as HeaderComponent)
              : { ...component, [field]: value }),
          };
        }
        return component;
      });
      dispatch(updateTemplateComponents(updatedComponents));
    } else {
      if (field === 'text' && typeof value === 'string') {
        componentType === ComponentTypeEnum.HEADER
          ? handleAddHeaderComponent('TEXT', value)
          : handleAddFooterComponent(value);
      } else {
        handleAddHeaderComponent(value as HeaderComponent['format'], '');
      }
    }
  };

  // Handle items change
  const handleItemsChange = (newItems: ButtonType[]) => {
    const buttons = newItems.map(({ _metadata, ...rest }) => ({
      ...rest,
      _metadata: {
        urlSubType: _metadata?.urlSubType,
      },
    }));

    const existingButtonsIndex = components.findIndex(
      (c) => c.type === ComponentTypeEnum.BUTTONS
    );

    if (existingButtonsIndex >= 0) {
      const updatedComponents = components.map((c, index) =>
        index === existingButtonsIndex ? { ...c, buttons } : c
      );
      dispatch(updateTemplateComponents(updatedComponents));
    } else {
      dispatch(
        updateTemplateComponents([
          ...components,
          { type: ComponentTypeEnum.BUTTONS, buttons },
        ])
      );
    }
  };

  const handleTextChange = (
    componentType: ComponentTypeEnum,
    value: string
  ) => {
    handleComponentChange(componentType, 'text', value);
  };

  const handleURLChange = (
    componentType: ComponentTypeEnum,
    value: HeaderComponent['example']
  ) => {
    handleComponentChange(componentType, 'example', value);
  };

  const handleFormatChange = (value: HeaderComponent['format']) => {
    handleComponentChange(ComponentTypeEnum.HEADER, 'format', value);
  };

  const handleBodyExampleChange = (exampleIndex: number, value: string) => {
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.BODY) {
        const currentExamples = component.example?.body_text?.[0] || [];
        return {
          ...component,
          example: {
            body_text: [
              currentExamples.map((text, j) =>
                j === exampleIndex ? value : text
              ),
            ],
          },
        };
      }
      return component;
    });
    dispatch(updateTemplateComponents(updatedComponents));
  };

  const addBodyExample = (value: string = '') => {
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.BODY) {
        const currentExamples = component.example?.body_text?.[0] || [];
        return {
          ...component,
          example: {
            body_text: [[...currentExamples, value]],
          },
        };
      }
      return component;
    });
    dispatch(updateTemplateComponents(updatedComponents));
  };

  const removeBodyExample = (exampleIndex: number) => {
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.BODY) {
        return {
          ...component,
          example: {
            body_text: [
              (component.example?.body_text?.[0] || []).filter(
                (_, i) => i !== exampleIndex
              ),
            ],
          },
        };
      }
      return component;
    });
    dispatch(updateTemplateComponents(updatedComponents));
  };

  const handleHeaderExampleChange = (value: string) => {
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.HEADER) {
        const currentExample = component.example?.header_handle?.[0] || [];
        return {
          ...component,
          example: {
            header_handle:
              currentExample === value ? [currentExample] : [value],
          },
        };
      }
      return component;
    });
    dispatch(updateTemplateComponents(updatedComponents));
  };

  const addHeaderExample = (value: string) => {
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.HEADER) {
        return {
          ...component,
          example: {
            header_handle: [value],
          },
        };
      }
      return component;
    });
    dispatch(updateTemplateComponents(updatedComponents));
  };

  const removeHeaderExample = () => {
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.HEADER) {
        return {
          ...component,
          example: {
            header_handle: [],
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

  useEffect(() => {
    const buttonsComponent = components.find(
      (c) => c.type === ComponentTypeEnum.BUTTONS
    ) as ButtonsComponent | undefined;

    // Generate temporary IDs for existing buttons
    const itemsWithIds =
      buttonsComponent?.buttons.map((b) => ({
        ...b,
        id: crypto.randomUUID(),
      })) || [];

    setDraggableItems(itemsWithIds);
  }, [components]);

  useEffect(() => {
    if (uploadedFile && uploadedFile?.uri) {
      handleURLChange(ComponentTypeEnum.HEADER, {
        header_handle: [uploadedFile?.uri],
      });
    }
  }, [uploadedFile]);

  useEffect(() => {
    console.log('addBodyExample called : New Component : ', components);
  }, [addBodyExample]);

  const getExamples = (
    component: ComponentType,
    type: 'body' | 'header' | 'buttons',
    buttonIndex?: number
  ): string[] => {
    // Handle BODY component
    if (type === 'body' && component?.type === ComponentTypeEnum.BODY) {
      return component?.example?.body_text?.[0] || ['']; // Flatten the 2D array
    }

    // Handle HEADER component
    if (type === 'header' && component?.type === ComponentTypeEnum.HEADER) {
      return component?.example?.header_handle || [];
    }

    // Handle BUTTONS component
    if (type === 'buttons' && component?.type === ComponentTypeEnum.BUTTONS) {
      if (buttonIndex !== undefined && component?.buttons?.[buttonIndex]) {
        const button = component.buttons[buttonIndex];
        if (
          button.type === ButtonTypeEnum.URL &&
          button._metadata?.urlSubType
        ) {
          return button.example || [];
        }
        return button?.example || [];
      }
      return [];
    }

    // Default return for unsupported types
    return [];
  };

  // Update your url link.
  const handleFileUpload = async () => {
    handleURLChange(ComponentTypeEnum.HEADER, {
      header_handle: [uploadedFile?.uri],
    });
  };

  const foundComponentButtons = useMemo(() => {
    return components.find((c) => c.type === ComponentTypeEnum.BUTTONS);
  }, [components]) as ButtonsComponent;

  const foundComponentBody = useMemo(() => {
    return components.find(
      (c) => c.type === ComponentTypeEnum.BODY
    ) as BodyComponent;
  }, [components]);

  const foundComponentHeader = useMemo(() => {
    return components.find(
      (c) => c.type === ComponentTypeEnum.HEADER
    ) as HeaderComponent;
  }, [components]);

  const foundComponentFooter = useMemo(() => {
    return components.find((c) => c.type === ComponentTypeEnum.FOOTER);
  }, [components]) as FooterComponent;

  // 4. Cleanup Blob URLs when component unmounts
  useEffect(() => {
    return () => {
      if (headerMedia?.url) {
        URL.revokeObjectURL(headerMedia.url);
      }
    };
  }, [headerMedia]);

  useEffect(() => {
    const updatedJsonData = {
      name: templateName,
      language: templateLanguage,
      category: templateCategory,
      components: components
        ?.map((component) => {
          // Body Component
          if (component?.type === ComponentTypeEnum.BODY) {
            const text = String(component?.text || ''); // Safe conversion
            if (!text.trim()) return null;

            return {
              type: component.type,
              text: text,
              example: {
                body_text: component?.example?.body_text || [['']],
              },
            };
          }

          // Header Component
          if (component?.type === ComponentTypeEnum.HEADER) {
            if (component.format === 'TEXT') {
              const text = String(component?.text || ''); // Safe conversion
              if (!text.trim()) return null;

              return {
                type: component.type,
                format: component.format,
                text: text,
                example: component.example,
              };
            }

            // Media format
            return {
              type: component.type,
              format: component.format,
              example: {
                header_handle: component?.example?.header_handle || [
                  'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg',
                ],
              },
            };
          }

          // Footer Component
          if (component?.type === ComponentTypeEnum.FOOTER) {
            const text = String(component?.text || ''); // Safe conversion
            if (!text.trim()) return null;

            return {
              type: component.type,
              text: text,
            };
          }

          // Buttons Component
          if (component?.type === ComponentTypeEnum.BUTTONS) {
            const validButtons = component?.buttons
              ?.map((button) => {
                if (button?.text && !button.text?.trim()) {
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
                defaultValue={templateLanguage}
                c
                value={
                  categoryOptions.find(
                    (option) => option?.value === templateLanguage
                  )?.label || templateLanguage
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

        {/* Header Component */}
        <HeaderComponentWithMarkdown
          componentIndex={components.findIndex(
            (c) => c.type === ComponentTypeEnum.HEADER
          )}
          isComponentDisabled={isComponentDisabled}
          isViewMode={isViewMode}
          templateCategory={templateCategory}
          templateLanguage={templateLanguage}
          foundComponentHeader={foundComponentHeader}
          handleTextChange={handleTextChange}
          handleHeaderExampleChange={handleHeaderExampleChange}
          addHeaderExample={addHeaderExample}
          removeHeaderExample={removeHeaderExample}
          getExamples={getExamples}
          components={components}
          handleHeaderFormatChange={handleFormatChange}
          handleFileUpload={handleFileUpload}
          handleURLChange={handleURLChange}
          uploadedFile={uploadedFile}
          setUploadedFile={setUploadedFile}
          isFileLoading={isFileLoading}
          setIsFileLoading={setIsFileLoading}
          setHeaderMedia={setHeaderMedia}
        />

        {/* Body Component */}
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
        {/* <Grid item xs={12}>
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
        </Grid> */}
        <FooterComponentWithMarkdown
          componentIndex={components.findIndex(
            (c) => c.type === ComponentTypeEnum.FOOTER
          )}
          isComponentDisabled={isComponentDisabled}
          isViewMode={isViewMode}
          templateLanguage={templateLanguage}
          foundComponentFooter={foundComponentFooter}
          handleTextChange={handleTextChange}
          components={components}
        />

        {/* Footer Component */}
        {/* <Grid item xs={12}>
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
        </Grid> */}

        {/* Buttons Component */}
        <ButtonsComponentWithMarkdown
          componentIndex={components.findIndex(
            (c) => c.type === ComponentTypeEnum.BUTTONS
          )}
          isComponentDisabled={isComponentDisabled}
          isViewMode={isViewMode}
          templateLanguage={templateLanguage}
          foundComponentButtons={foundComponentButtons}
          handleTextChange={handleTextChange}
          components={components}
          handleAddButtonsComponent={handleAddButtonsComponent}
          items={draggableItems}
          setItems={handleItemsChange}
        />
        {/* <Grid item xs={12}>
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
        </Grid> */}
      </div>
    </div>
  );
};
