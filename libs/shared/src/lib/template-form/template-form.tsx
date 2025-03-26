import React, { useEffect, useMemo, useState } from 'react';
import { BodyComponentWithMarkdown } from './component/BodyComponentWithMarkdown';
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
import { ZoInputText, ZoSelect } from '@zonofi/zo-components';
import { SHARED_SVGS } from '../assets';
import { HeaderComponentWithMarkdown } from './component/HeaderComoponentWithMarkdown';
import { FooterComponentWithMarkdown } from './component/FooterComponentWithMarkdown';
import { FileUploadOutput } from '@zonofi/common';
import { ButtonsComponentWithMarkdown } from './component/ButtonsComponentWithMarkdown';
import { Toast } from '../toast';
import { ToastType } from '../types';

export interface ToastMsgTemplateForm {
  toast: boolean;
  toastType: ToastType;
  title: string;
  msg: string;
  extraComponents?: JSX.Element | null;
}

interface TemplateFormProps {
  screen: 'add' | 'edit' | 'view';
  setUpdatedJson: (json: any) => void;
  updatedJson: any;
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
  templateDetails: any;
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
    subValue: 'Send messages about an existing order or account',
    value: 'UTILITY',
    icon: SHARED_SVGS.NotificationFilled,
  },
  {
    label: 'Marketing',
    subValue: 'Send promotions or information about your product',
    icon: SHARED_SVGS.CampaignFilled,
    value: 'MARKETING',
  },
];

const languageOptions = [
  { label: 'English', value: 'en' },
  { label: 'Hindi', value: 'hi' },
];

export const TemplateForm: React.FC<TemplateFormProps> = ({
  screen,
  setUpdatedJson,
  headerMedia,
  setHeaderMedia,
  templateDetails,
  uploadedFile,
  setUploadedFile,
  isFileLoading,
  setIsFileLoading,
}) => {
  const [toastMsg, setToastMsg] = useState<ToastMsgTemplateForm>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
    extraComponents: null,
  });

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

  const isViewMode = screen === 'view';
  const isEditMode = screen === 'edit';
  const isAddMode = screen === 'add';

  const isMetadataDisabled = isViewMode || isEditMode;
  const isComponentDisabled = isViewMode;

  const handleTemplateNameChange = (value: string) => {
    const updatedValue = value?.split(' ')?.join('')?.toLowerCase();
    dispatch(updateTemplateName(updatedValue));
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
        : { example: { header_handle: [value] } }),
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
                        example: { header_handle: [value] },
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
      buttonsComponent?.buttons.map((b, idx) => ({
        ...b,
        id: `${b?.text}-${idx}`,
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
  }, [components]);

  useEffect(() => {
    console.log('templateName, temlateLanguage and templateCategory : ', {
      templateName,
      templateLanguage,
      templateCategory,
    });
  }, [templateName, templateLanguage, templateCategory]);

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
    setDraggableItems(
      (foundComponentButtons &&
        'buttons' in foundComponentButtons &&
        foundComponentButtons?.buttons) ||
        []
    );
  }, [foundComponentButtons]);

  useEffect(() => {
    console.log('newTest', templateDetails);
    if (
      screen !== 'add' &&
      templateDetails &&
      (templateDetails?.templateData || templateDetails?.templateBody)
    ) {
      const existingComponents =
        templateDetails?.templateData?.components ||
        templateDetails?.templateBody?.components;

      console.log(
        'newTest',
        templateDetails?.templateData?.components ||
          templateDetails?.templateBody?.components
      );
      if (existingComponents)
        dispatch(updateTemplateComponents(existingComponents));
    }
  }, [screen, templateDetails]);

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
                header_handle: component?.example?.header_handle?.[0] || [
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
                  ...(button?.type === ButtonTypeEnum.URL && {
                    url: 'https://app.zono.money/{{1}}',
                  }),
                  ...(button?.type !== ButtonTypeEnum.QUICK_REPLY && {
                    example: [button?.example?.[0] || ''],
                  }),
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
    <>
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
                  selectInputStyle={{}}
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
                    languageOptions.find(
                      (option) => option?.value === templateLanguage
                    )?.label || templateLanguage
                  }
                  singleSelect={true}
                  required={isAddMode}
                  disabled={isMetadataDisabled}
                  customZoContainerStyle={{ alignSelf: 'stretch' }}
                />
              </div>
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
            setToastMsg={setToastMsg}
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

          {/* Footer Component */}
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
        </div>
      </div>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
        extraComponents={toastMsg.extraComponents}
      />
    </>
  );
};
