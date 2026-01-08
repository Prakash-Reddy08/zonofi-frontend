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
  ButtonType,
  ButtonTypeEnum,
  ButtonURLSubTypeEnum,
  ButtonURLSubTypeDisplayText,
  useLazyListSurveyFormsQuery,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { GetString, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import { HeaderComponentWithMarkdown } from './component/HeaderComoponentWithMarkdown';
import { FooterComponentWithMarkdown } from './component/FooterComponentWithMarkdown';
import { FileUploadOutput, getConfigValue } from '@zonofi/common';
import { ButtonsComponentWithMarkdown } from './component/ButtonsComponentWithMarkdown';
import Switch from 'react-js-switch';
import './template-form.scss';
// import { Toast } from '../toast';
// import { ToastType } from '../types';
import { globalStyles, SHARED_SVGS, Toast, ToastType } from '@zonofi/shared';
import { CarouselComponentWithMarkdown } from './component/CarouselComponentWithMarkdown';

const ZoTextInput = ZoInputText;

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
  setHeaderMedia: (
    media: {
      url: string;
      type: File['type'];
      file: File | null;
    } | null
  ) => void;
  templateDetails: any;
  uploadedFile: FileUploadOutput | any | undefined;
  setUploadedFile: (files: FileUploadOutput | any | undefined) => void;
  isFileLoading: boolean;
  setIsFileLoading: (arg: boolean) => void;
  cardUploadedFile: FileUploadOutput | any | undefined;
  setCardUploadedFile: (files: FileUploadOutput | any | undefined) => void;
  isCardFileLoading: boolean;
  setIsCardFileLoading: (arg: boolean) => void;
  activeTab: number;
  setActiveTab: (arg: number) => void;
  numberOfCards: string;
  setNumberOfCards: (arg: string) => void;
  isTemplateLoading: boolean;
}

enum ComponentTypeEnum {
  BODY = 'BODY',
  HEADER = 'HEADER',
  FOOTER = 'FOOTER',
  BUTTONS = 'BUTTONS',
  CAROUSEL = 'CAROUSEL',
}

interface BodyComponent {
  type: ComponentTypeEnum.BODY;
  text: string;
  example: { body_text: string[][] };
}

interface HeaderComponent {
  type: ComponentTypeEnum.HEADER;
  format: 'TEXT' | 'IMAGE' | 'VIDEO' | 'LOCATION' | 'DOCUMENT' | 'None';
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

interface CarouselCardType {
  components: ComponentType[];
}
interface CarouselComponent {
  type: ComponentTypeEnum.CAROUSEL;
  cards: CarouselCardType[];
}

type ComponentType =
  | BodyComponent
  | HeaderComponent
  | FooterComponent
  | ButtonsComponent
  | CarouselComponent;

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
  cardUploadedFile,
  setCardUploadedFile,
  isCardFileLoading,
  setIsCardFileLoading,
  activeTab,
  setActiveTab,
  numberOfCards,
  setNumberOfCards,
  isTemplateLoading,
}) => {
  const [toastMsg, setToastMsg] = useState<ToastMsgTemplateForm>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
    extraComponents: null,
  });

  const APP_ENV = process.env['NX_APP_ENV'];

  // Add state for draggable items
  const [draggableItems, setDraggableItems] = useState<ButtonType[]>([]);
  const [draggableCardItems, setDraggableCardItems] = useState<ButtonType[]>(
    []
  );
  const [surveyFormList, setSurveyFormList] = useState<any[]>([]);

  const templateName = useAppSelector(getTemplateName);
  const templateLanguage = useAppSelector(getTemplateLanguage);
  const templateCategory = useAppSelector(getTemplateCategory);
  const components = useAppSelector(getTemplateComponents);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const [listSurveyFormsAPI, listSurveyFormsAPIResponse] =
    useLazyListSurveyFormsQuery();

  console.log('components', components);

  const isViewMode = screen === 'view';
  const isEditMode = screen === 'edit';
  const isAddMode = screen === 'add';

  const isMetadataDisabled = isViewMode || isEditMode;
  const isComponentDisabled = isViewMode;

  const cardComponents = useMemo(() => {
    const carouselComponent = components?.find(
      (component) => component?.type === 'CAROUSEL'
    );
    return carouselComponent?.cards?.[0]?.components ?? [];
  }, [components]) as ComponentType[];

  const getBaseUrl = () => {
    return getConfigValue('APP_ENV') === 'PROD'
      ? 'https://mobile.zotok.ai'
      : 'https://mobile-qa.zotok.ai';
  };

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

  const handleAddCardHeaderComponent = (
    format: HeaderComponent['format'],
    value: string,
    cardIndex: number
  ) => {
    const newComponent = {
      type: ComponentTypeEnum.HEADER,
      format: format,
      ...(format === 'TEXT'
        ? { text: value }
        : { example: { header_handle: [value] } }),
    } as HeaderComponent;

    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.CAROUSEL) {
        const updatedCards = component.cards?.map((card, index) => {
          if (index === cardIndex) {
            if (
              card?.components?.some(
                (c) => c?.type === ComponentTypeEnum.HEADER
              )
            ) {
              return {
                components: card?.components?.map((c) => {
                  if (c?.type === ComponentTypeEnum.HEADER) {
                    return newComponent;
                  }
                  return c;
                }),
              };
            }
            return { components: [...card.components, newComponent] };
          }
          return card;
        });
        return {
          ...component,
          cards: updatedCards,
        };
      }
      return component;
    });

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

  const handleAddCardFooterComponent = (value: string, cardIndex: number) => {
    const newComponent = {
      type: ComponentTypeEnum.FOOTER,
      text: value,
    } as FooterComponent;
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.CAROUSEL) {
        const updatedCards = component?.cards?.map((card, index) => {
          if (index === cardIndex) {
            if (
              card?.components?.some(
                (c) => c?.type === ComponentTypeEnum.FOOTER
              )
            ) {
              return {
                components: card?.components?.map((component) => {
                  if (component?.type === ComponentTypeEnum.FOOTER) {
                    return newComponent;
                  }
                  return component;
                }),
              };
            }
            return { components: [...card.components, newComponent] };
          }
          return card;
        });
        return {
          ...component,
          cards: updatedCards,
        };
      }
      return component;
    });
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
      url: url,
      example:
        urlSubType && urlSubType !== ButtonURLSubTypeEnum.CUSTOM_URL
          ? [`{{${urlSubType}}`]
          : [],
      _metadata: {
        ...(urlSubType && { urlSubType: urlSubType }),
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

  const handleAddCardButtonsComponent = (
    btnType: ButtonTypeEnum,
    text: string,
    cardIndex: number,
    url?: string,
    urlSubType?: ButtonURLSubTypeEnum
  ) => {
    const newButton: ButtonType = {
      type: btnType,
      text: text,
      url: url,
      example:
        urlSubType && urlSubType !== ButtonURLSubTypeEnum.CUSTOM_URL
          ? [`{{${urlSubType}}`]
          : [],
    };

    const exisingComponent = components?.find(
      (component) => component?.type === 'CAROUSEL'
    ) as CarouselComponent;

    const buttonsComponentExists = exisingComponent.cards[
      cardIndex
    ].components.some(
      (component) => component?.type === ComponentTypeEnum.BUTTONS
    );

    let updatedComponents;
    if (buttonsComponentExists) {
      updatedComponents = exisingComponent.cards?.map((card, index) => {
        if (index === cardIndex) {
          return card.components.map((component) => {
            if (component?.type === ComponentTypeEnum.BUTTONS) {
              return {
                ...component,
                buttons: [...(component.buttons || []), newButton],
              };
            }
            return component;
          });
        }
        return card;
      });
    } else {
      const newButtonsComponent = {
        type: ComponentTypeEnum.BUTTONS,
        buttons: [newButton],
      } as ButtonsComponent;
      updatedComponents = components?.map((component) => {
        if (component?.type === ComponentTypeEnum.CAROUSEL) {
          const updatedCards = exisingComponent.cards?.map((card, index) => {
            if (index === cardIndex) {
              return { components: [...card.components, newButtonsComponent] };
            }
            return card;
          });
          return {
            ...component,
            cards: updatedCards,
          };
        }
        return component;
      });
    }
    console.log('check47', updatedComponents);
    dispatch(updateTemplateComponents(updatedComponents as ComponentType[]));
  };

  const handleComponentChange = (
    componentType: ComponentTypeEnum,
    field: string,
    value: any
  ) => {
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

  const handleCarouselComponentChange = (
    componentType: ComponentTypeEnum,
    cardIndex: number,
    field: string,
    value: any
  ) => {
    console.log('triggered', components, field, value);
    const cardComponents = components?.find(
      (component) => component?.type === 'CAROUSEL'
    ) as CarouselComponent;
    const exisingComponent = cardComponents?.cards?.[
      cardIndex
    ]?.components?.find((component) => component?.type === componentType);

    if (exisingComponent) {
      const updatedCardComponents = cardComponents?.cards[
        cardIndex
      ].components?.map((component, index) => {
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
      const updatedComponents = components?.map((component) => {
        if (component?.type === ComponentTypeEnum.CAROUSEL) {
          const updatedCards = cardComponents?.cards?.map((card, index) => {
            if (index === cardIndex) {
              return { components: updatedCardComponents };
            }
            return card;
          });
          return {
            ...component,
            cards: updatedCards,
          };
        }
        return component;
      });
      dispatch(updateTemplateComponents(updatedComponents));
    } else {
      if (field === 'text' && typeof value === 'string') {
        componentType === ComponentTypeEnum.HEADER
          ? handleAddCardHeaderComponent('TEXT', value, cardIndex)
          : componentType === ComponentTypeEnum.FOOTER
            ? handleAddCardFooterComponent(value, cardIndex)
            : handleCardBodyExampleChange(0, value, cardIndex);
      } else {
        handleAddCardHeaderComponent(
          value as HeaderComponent['format'],
          '',
          cardIndex
        );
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

    const existingButtonsIndex = components?.findIndex(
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

  const handleCardItemsChange = (newItems: ButtonType[], cardIndex: number) => {
    const buttons = newItems.map(({ _metadata, ...rest }) => ({
      ...rest,
      _metadata: {
        urlSubType: _metadata?.urlSubType,
      },
    }));

    const exisingComponent = components?.find(
      (component) => component?.type === ComponentTypeEnum.CAROUSEL
    ) as CarouselComponent;

    const buttonsComponentExists = exisingComponent?.cards?.[
      cardIndex
    ].components.some(
      (component) => component?.type === ComponentTypeEnum.BUTTONS
    );

    if (buttonsComponentExists) {
      const updatedCardsComponents = exisingComponent.cards?.map((c, index) =>
        index === cardIndex
          ? {
              components: c?.components?.map((component) => {
                if (component?.type === ComponentTypeEnum.BUTTONS) {
                  return {
                    ...component,
                    buttons: buttons,
                  };
                }
                return component;
              }),
            }
          : c
      );
      const updatedComponents = components?.map((component) => {
        if (component?.type === ComponentTypeEnum.CAROUSEL) {
          return {
            ...component,
            cards: updatedCardsComponents,
          };
        }
        return component;
      });
      dispatch(updateTemplateComponents(updatedComponents as ComponentType[]));
    } else {
      const updatedComponents = components?.map((component) => {
        if (component?.type === ComponentTypeEnum.CAROUSEL) {
          return {
            ...component,
            cards: component.cards?.map((card, index) =>
              index === cardIndex
                ? {
                    ...card,
                    components: [
                      ...card.components,
                      { type: ComponentTypeEnum.BUTTONS, buttons },
                    ],
                  }
                : card
            ),
          };
        }
        return component;
      });

      dispatch(updateTemplateComponents(updatedComponents as ComponentType[]));
    }
  };

  const handleNumberOfCardsChange = (inputValue: string) => {
    const sanitizedValue = inputValue.replace(/[^0-9]/g, '');

    if (!sanitizedValue) {
      setNumberOfCards('');
      return;
    }

    if (sanitizedValue === '1') {
      setNumberOfCards(sanitizedValue);
      return;
    }

    const numericValue = Number(sanitizedValue);

    if (numericValue > 10) {
      setNumberOfCards('10');
      return;
    }

    if (numericValue >= 2) {
      setNumberOfCards(String(numericValue));
    }
  };

  const handleNumberOfCardsBlur = () => {
    const numericValue = Number(numberOfCards);

    if (Number.isNaN(numericValue) || numericValue < 2) {
      setNumberOfCards('2');
      return;
    }

    if (numericValue > 10) {
      setNumberOfCards('10');
    }
  };

  const handleTextChange = (
    componentType: ComponentTypeEnum,
    value: string
  ) => {
    handleComponentChange(componentType, 'text', value);
  };

  const handleCardTextChange = (
    componentType: ComponentTypeEnum,
    cardIndex: number,
    value: string
  ) => {
    handleCarouselComponentChange(componentType, cardIndex, 'text', value);
  };

  const handleURLChange = (
    componentType: ComponentTypeEnum,
    value: HeaderComponent['example']
  ) => {
    handleComponentChange(componentType, 'example', value);
  };

  const handleCardURLChange = (
    componentType: ComponentTypeEnum,
    cardIndex: number,
    value: HeaderComponent['example']
  ) => {
    handleCarouselComponentChange(componentType, cardIndex, 'example', value);
  };

  const handleFormatChange = (value: HeaderComponent['format']) => {
    handleComponentChange(ComponentTypeEnum.HEADER, 'format', value);
  };

  const handleCardFormatChange = (
    value: HeaderComponent['format'],
    cardIndex: number
  ) => {
    handleCarouselComponentChange(
      ComponentTypeEnum.HEADER,
      cardIndex,
      'format',
      value
    );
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

  const handleCardBodyExampleChange = (
    exampleIndex: number,
    value: string,
    cardIndex: number
  ) => {
    const exisingComponent = components?.find(
      (component) => component?.type === 'CAROUSEL'
    ) as CarouselComponent;
    const updatedCards = exisingComponent.cards?.map((card, index) => {
      if (index === cardIndex) {
        if (
          card?.components?.some(
            (component) => component?.type === ComponentTypeEnum.BODY
          )
        ) {
          return {
            ...card,
            components: card.components?.map((component) => {
              if (component?.type === ComponentTypeEnum.BODY) {
                return { ...component, example: { body_text: [value] } };
              }
              return component;
            }),
          };
        }
        return {
          ...card,
          components: [
            ...card.components,
            { type: ComponentTypeEnum.BODY, example: { body_text: [value] } },
          ],
        };
      }
      return card;
    });
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.CAROUSEL) {
        return { ...component, cards: updatedCards };
      }
      return component;
    });
    dispatch(updateTemplateComponents(updatedComponents as ComponentType[]));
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

  const addCardBodyExample = (value: string = '', cardIndex: number) => {
    const exisingComponent = components?.find(
      (component) => component?.type === 'CAROUSEL'
    ) as CarouselComponent;
    const updatedCards = exisingComponent.cards?.map((card, index) => {
      if (index === cardIndex) {
        const updatedCardComponent = card?.components?.map((component) => {
          if (component?.type === ComponentTypeEnum.BODY) {
            return {
              ...component,
              example: {
                body_text: [
                  [...(component.example?.body_text?.[0] || []), value],
                ],
              },
            };
          }
          return component;
        });
        return { ...card, components: updatedCardComponent };
      }
      return card;
    });
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.CAROUSEL) {
        return { ...component, cards: updatedCards };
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

  const removeCardBodyExample = (exampleIndex: number, cardIndex: number) => {
    const exisingComponent = components?.find(
      (component) => component?.type === 'CAROUSEL'
    ) as CarouselComponent;
    const updatedCards = exisingComponent.cards?.map((card, index) => {
      if (index === cardIndex) {
        return {
          ...card,
          components: card.components?.filter(
            (component) => component?.type !== ComponentTypeEnum.BODY
          ),
        };
      }
      return card;
    });
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.CAROUSEL) {
        return { ...component, cards: updatedCards };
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

  const handleCardHeaderExampleChange = (value: string, cardIndex: number) => {
    const exisingComponent = components?.find(
      (component) => component?.type === 'CAROUSEL'
    ) as CarouselComponent;
    const updatedCards = exisingComponent.cards?.map((card, index) => {
      if (index === cardIndex) {
        return {
          ...card,
          components: card.components?.map((component) => {
            if (component?.type === ComponentTypeEnum.HEADER) {
              return { ...component, example: { header_handle: [value] } };
            }
            return component;
          }),
        };
      }
      return card;
    });
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.CAROUSEL) {
        return { ...component, cards: updatedCards };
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

  const addCardHeaderExample = (value: string, cardIndex: number) => {
    const exisingComponent = components?.find(
      (component) => component?.type === 'CAROUSEL'
    ) as CarouselComponent;
    const updatedCards = exisingComponent.cards?.map((card, index) => {
      if (index === cardIndex) {
        return {
          ...card,
          components: card.components?.map((component) => {
            if (component?.type === ComponentTypeEnum.HEADER) {
              return { ...component, example: { header_handle: [value] } };
            }
            return component;
          }),
        };
      }
      return card;
    });
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.CAROUSEL) {
        return { ...component, cards: updatedCards };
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

  const removeCardHeaderExample = (cardIndex: number) => {
    const exisingComponent = components?.find(
      (component) => component?.type === 'CAROUSEL'
    ) as CarouselComponent;
    const updatedCards = exisingComponent.cards?.map((card, index) => {
      if (index === cardIndex) {
        return {
          ...card,
          components: card.components?.map((component) => {
            if (component?.type === ComponentTypeEnum.HEADER) {
              return { ...component, example: { header_handle: [] } };
            }
            return component;
          }),
        };
      }
      return card;
    });
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.CAROUSEL) {
        return { ...component, cards: updatedCards };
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

  const handleCardButtonChange = (
    cardIndex: number,
    buttonIndex: number,
    field: string,
    value: any
  ) => {
    const exisingComponent = components?.find(
      (component) => component?.type === 'CAROUSEL'
    ) as CarouselComponent;
    const updatedCards = exisingComponent.cards?.map((card, index) => {
      if (index === cardIndex) {
        return {
          ...card,
          components: card.components?.map((component) => {
            if (component?.type === ComponentTypeEnum.BUTTONS) {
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
          }),
        };
      }
      return card;
    });
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.CAROUSEL) {
        return { ...component, cards: updatedCards };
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

  const handleCardButtonExampleChange = (
    cardIndex: number,
    componentIndex: number,
    buttonIndex: number,
    exampleIndex: number,
    value: string
  ) => {
    const exisingComponent = components?.find(
      (component) => component?.type === 'CAROUSEL'
    ) as CarouselComponent;
    const updatedCards = exisingComponent.cards?.map((card, index) => {
      if (index === cardIndex) {
        return {
          ...card,
          components: card.components?.map((component, index) => {
            if (
              component?.type === ComponentTypeEnum.BUTTONS &&
              index === componentIndex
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
          }),
        };
      }
      return card;
    });
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.CAROUSEL) {
        return { ...component, cards: updatedCards };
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

  const addCardButtonExample = (
    cardIndex: number,
    componentIndex: number,
    buttonIndex: number
  ) => {
    const exisingComponent = components?.find(
      (component) => component?.type === 'CAROUSEL'
    ) as CarouselComponent;
    const updatedCards = exisingComponent.cards?.map((card, index) => {
      if (index === cardIndex) {
        return {
          ...card,
          components: card.components?.map((component, index) => {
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
          }),
        };
      }
      return card;
    });
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.CAROUSEL) {
        return { ...component, cards: updatedCards };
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

  const removeCardButtonExample = (
    cardIndex: number,
    componentIndex: number,
    buttonIndex: number,
    exampleIndex: number
  ) => {
    const exisingComponent = components?.find(
      (component) => component?.type === 'CAROUSEL'
    ) as CarouselComponent;
    const updatedCards = exisingComponent.cards?.map((card, index) => {
      if (index === cardIndex) {
        return {
          ...card,
          components: card.components?.map((component, index) => {
            if (
              component?.type === ComponentTypeEnum.BUTTONS &&
              index === componentIndex
            ) {
              const updatedButtons = component?.buttons?.map((button, i) => {
                if (i === buttonIndex) {
                  return {
                    ...button,
                    example: button?.example?.filter(
                      (_, j) => j !== exampleIndex
                    ),
                  };
                }
                return button;
              });
              return { ...component, buttons: updatedButtons };
            }
            return component;
          }),
        };
      }
      return card;
    });
    const updatedComponents = components?.map((component) => {
      if (component?.type === ComponentTypeEnum.CAROUSEL) {
        return { ...component, cards: updatedCards };
      }
      return component;
    });
    dispatch(updateTemplateComponents(updatedComponents));
  };

  useEffect(() => {
    if (activeTab === 0) {
      const buttonsComponent = components?.find(
        (c) => c.type === ComponentTypeEnum.BUTTONS
      ) as ButtonsComponent;

      // Generate temporary IDs for existing buttons
      const itemsWithIds =
        buttonsComponent?.buttons.map((b, idx) => ({
          ...b,
          id: `${b?.text}-${idx}`,
        })) || [];

      setDraggableItems(itemsWithIds);
    } else if (activeTab === 1) {
      const buttonsComponent = cardComponents?.find(
        (c) => c.type === ComponentTypeEnum.BUTTONS
      ) as ButtonsComponent;
      const itemsWithIds =
        buttonsComponent?.buttons.map((b, idx) => ({
          ...b,
          id: `${b?.text}-${idx}`,
        })) || [];
      setDraggableCardItems(itemsWithIds);
    }
  }, [components, cardComponents]);

  useEffect(() => {
    if (uploadedFile && uploadedFile?.uri) {
      handleURLChange(ComponentTypeEnum.HEADER, {
        header_handle: [uploadedFile?.uri],
      });
    }
  }, [uploadedFile]);

  useEffect(() => {
    if (cardUploadedFile && cardUploadedFile?.uri) {
      handleCardURLChange(ComponentTypeEnum.HEADER, 0, {
        header_handle: [cardUploadedFile?.uri],
      });
    }
  }, [cardUploadedFile]);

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

  const handleCardFileUpload = async () => {
    handleCardURLChange(ComponentTypeEnum.HEADER, 0, {
      header_handle: [cardUploadedFile?.uri],
    });
  };

  const foundComponentButtons = useMemo(() => {
    return components?.find((c) => c.type === ComponentTypeEnum.BUTTONS);
  }, [components]) as ButtonsComponent;

  const foundCardComponentButtons = useMemo(() => {
    return cardComponents?.find((c) => c.type === ComponentTypeEnum.BUTTONS);
  }, [cardComponents]) as ButtonsComponent;

  const foundComponentHeader = useMemo(() => {
    return components?.find(
      (c) => c.type === ComponentTypeEnum.HEADER
    ) as HeaderComponent;
  }, [components]);

  const foundCardComponentHeader = useMemo(() => {
    return cardComponents?.find((c) => c.type === ComponentTypeEnum.HEADER);
  }, [cardComponents]) as HeaderComponent;

  const foundComponentFooter = useMemo(() => {
    return components?.find((c) => c.type === ComponentTypeEnum.FOOTER);
  }, [components]) as FooterComponent;

  const foundCardComponentFooter = useMemo(() => {
    return cardComponents?.find((c) => c.type === ComponentTypeEnum.FOOTER);
  }, [cardComponents]) as FooterComponent;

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
    setDraggableCardItems(
      (foundCardComponentButtons &&
        'buttons' in foundCardComponentButtons &&
        foundCardComponentButtons?.buttons) ||
        []
    );
  }, [foundCardComponentButtons]);

  useEffect(() => {
    console.log('newTest', templateDetails);
    if (
      screen !== 'add' &&
      templateDetails &&
      (templateDetails?.templateData || templateDetails?.templateBody)
    ) {
      const existingComponents =
        templateDetails?.templateData?.components ??
        templateDetails?.templateBody?.components;

      console.log('found existing components : ', existingComponents);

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
          if (component?.type === ComponentTypeEnum.HEADER && activeTab === 0) {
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
          if (component?.type === ComponentTypeEnum.FOOTER && activeTab === 0) {
            const text = String(component?.text || ''); // Safe conversion
            if (!text.trim()) return null;

            return {
              type: component.type,
              text: text,
            };
          }

          // Buttons Component
          if (
            component?.type === ComponentTypeEnum.BUTTONS &&
            activeTab === 0
          ) {
            const validButtons = component?.buttons
              ?.map((button) => {
                if (button?.text && !button.text?.trim()) {
                  return null;
                }
                let btnUrl;
                let btnExample;
                if (button?.type === ButtonTypeEnum.URL) {
                  if (
                    ![ButtonURLSubTypeEnum.CUSTOM_URL].includes(
                      button?._metadata?.urlSubType!
                    )
                  ) {
                    btnUrl = `${getBaseUrl()}/{{1}}`;
                  } else {
                    btnUrl = button?.url;
                  }
                  btnExample = [button?.example?.[0] || ''];
                }
                return {
                  type: button?.type,
                  text: button?.text,
                  ...(button?.type === ButtonTypeEnum.URL && {
                    url: btnUrl,
                  }),
                  ...(button?.type !== ButtonTypeEnum.QUICK_REPLY && {
                    example: btnExample,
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

          if (
            component?.type === ComponentTypeEnum.CAROUSEL &&
            activeTab === 1
          ) {
            return {
              type: component?.type,
              cards: Array.from({ length: Number(numberOfCards) }).map(
                (_, i) => {
                  return cardComponents?.map((component) => {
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
                          header_handle: component?.example
                            ?.header_handle?.[0] || [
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
                          console.log('valid  buttons');
                          if (button?.text && !button.text?.trim()) {
                            return null;
                          }
                          return {
                            type: button?.type,
                            text: button?.text,
                            ...(button?.type === ButtonTypeEnum.URL && {
                              url: [
                                ButtonURLSubTypeEnum.CUSTOM_URL,
                                ButtonURLSubTypeEnum.SURVEY_FORM,
                              ].includes(button?._metadata?.urlSubType!)
                                ? `${getBaseUrl()}/{{1}}`
                                : button?.url,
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
                    return component;
                  });
                }
              ),
            };
          }
          return null;
        })
        .filter(Boolean),
    };
    setUpdatedJson(updatedJsonData);
  }, [templateName, templateLanguage, templateCategory, components]);

  useEffect(() => {
    listSurveyFormsAPI({
      params: {
        pageNo: 1,
        pageSize: 100,
        sellerWorkspaceId,
        workspaceId: sellerWorkspaceId,
      },
    })
      .unwrap()
      .then((res) => {
        if (res && res.data) {
          setSurveyFormList(res.data);
        }
      });
  }, []);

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
              <ZoTextInput
                name="templateName"
                value={templateName}
                required={isAddMode}
                inputFieldProps={{
                  onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
                    setTimeout(
                      () =>
                        handleTemplateNameChange(
                          e.target.value.split(' ')?.join('_')?.toLowerCase()
                        ),
                      0
                    ),
                }}
                onBlur={(name: string) =>
                  handleTemplateNameChange(
                    name.split(' ')?.join('_')?.toLowerCase()
                  )
                }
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
                    )?.value || ''
                  }
                  selectInputStyle={{}}
                  singleSelect={true}
                  required={isAddMode}
                  disabled={isMetadataDisabled}
                  customZoContainerStyle={{ alignSelf: 'stretch' }}
                  customMenuItemStyles={{
                    '& .MuiMenuItem-root': {
                      '&:hover': { background: '#EBF6FD' },
                    },
                    '&:hover': {
                      backgroundColor: '#EBF6FD',
                    },
                  }}
                  renderValue={(selected) => {
                    if (!selected) {
                      return (
                        <span style={{ color: '#bfbfbf', fontSize: '16px' }}>
                          Select
                        </span>
                      );
                    }
                    return (
                      <span style={{ color: '#8C8C8C', fontSize: '16px' }}>
                        {categoryOptions.find(
                          (option) => option?.value === selected
                        )?.label || ''}
                      </span>
                    );
                  }}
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
                    handleTemplateLanguageChange(
                      languageOptions?.find((lmap) => lmap.value === val)
                        ?.value as Languages
                    )
                  }
                  placeholder="Select"
                  value={
                    languageOptions.find(
                      (option) => option?.value === templateLanguage
                    )?.value || templateLanguage
                  }
                  singleSelect={true}
                  required={isAddMode}
                  disabled={isMetadataDisabled}
                  customZoContainerStyle={{ alignSelf: 'stretch' }}
                  customMenuItemStyles={{
                    '&:hover': {
                      backgroundColor: '#EBF6FD',
                    },
                    '& .MuiList-root .MuiMenuItem-root .Mui-selected': {
                      backgroundColor: '#EBF6FD',
                    },
                  }}
                  renderValue={(selected) => {
                    if (!selected) {
                      return (
                        <span style={{ color: '#bfbfbf', fontSize: '16px' }}>
                          Select
                        </span>
                      );
                    }
                    return (
                      <span style={{ color: '#8C8C8C', fontSize: '16px' }}>
                        {languageOptions.find(
                          (option) => option?.value === selected
                        )?.label || ''}
                      </span>
                    );
                  }}
                />
              </div>
            </div>
          </div>

          <div style={{ width: '100%' }} className="template-container-ele">
            <div className="template-container-ele-tabs">
              <span
                className={`template-container-ele-tabs-frame ${activeTab === 0 ? 'Active' : ''}`}
                onClick={() => setActiveTab(0)}
              >
                One Frame
              </span>
              <span
                className={`template-container-ele-tabs-frame ${activeTab === 1 ? 'Active' : ''}`}
                onClick={() => setActiveTab(1)}
              >
                Carousel
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              background: 'white',
              padding: '16px',
              boxShadow: '0px 1px 4px 0px rgba(0, 0, 0, 0.16)',
              borderRadius: '8px',
              boxSizing: 'border-box',
              width: '100%',
            }}
          >
            {activeTab === 1 && (
              <>
                <BodyComponentWithMarkdown
                  isComponentDisabled={isComponentDisabled}
                  handleTextChange={handleTextChange}
                  handleBodyExampleChange={handleBodyExampleChange}
                  addBodyExample={addBodyExample}
                  removeBodyExample={removeBodyExample}
                  screen={screen}
                  activeTab={activeTab}
                  isCard={false}
                />
                <div
                  style={{ width: '100%', height: 1, background: '#D9D9D9' }}
                />
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenterJcSpaceBetn,
                  }}
                >
                  <div>
                    <GetString
                      text="Carousel Cards"
                      fontSize="16px"
                      fontStyle="semibold"
                      fontColor="#262626"
                    />
                    <GetString
                      text="You can add min 2 max 10 cards"
                      fontSize="14px"
                      fontStyle="regular"
                      fontColor="#8C8C8C"
                    />
                  </div>

                  {/* <div className="carousel-cards-text-container primary-font-regular">
                    <span
                      className={`${
                        staticCarouselCards
                          ? 'carousel-cards-text primary-font-regular'
                          : 'carousel-cards-text-active primary-font-semibold'
                      }`}
                    >
                      Static
                    </span>
                    <Switch
                      value={staticCarouselCards}
                      backgroundColor={{ off: '#2ABB7F', on: '#2ABB7F' }}
                      borderColor={{ off: '#2ABB7F', on: '#2ABB7F' }}
                      color={'#FFFFFF'}
                      size={38}
                      onChange={() => {
                        setStaticCarouselCards(!staticCarouselCards);
                      }}
                    />
                    <span
                      className={`${
                        !staticCarouselCards
                          ? 'carousel-cards-text primary-font-regular'
                          : 'carousel-cards-text-active primary-font-semibold'
                      }`}
                    >
                      Dynamic
                    </span>
                  </div> */}
                </div>
              </>
            )}

            {/* Header Component */}

            {activeTab === 0 ? (
              <>
                <HeaderComponentWithMarkdown
                  componentIndex={components?.findIndex(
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
                  activeTab={activeTab}
                />

                <div
                  style={{ width: '100%', height: 1, background: '#D9D9D9' }}
                />
                {/* Body Component */}
                <BodyComponentWithMarkdown
                  isComponentDisabled={isComponentDisabled}
                  handleTextChange={handleTextChange}
                  handleBodyExampleChange={handleBodyExampleChange}
                  addBodyExample={addBodyExample}
                  removeBodyExample={removeBodyExample}
                  screen={screen}
                  activeTab={activeTab}
                />
                <div
                  style={{ width: '100%', height: 1, background: '#D9D9D9' }}
                />
                <FooterComponentWithMarkdown
                  componentIndex={components?.findIndex(
                    (c) => c.type === ComponentTypeEnum.FOOTER
                  )}
                  isComponentDisabled={isComponentDisabled}
                  isViewMode={isViewMode}
                  templateLanguage={templateLanguage}
                  foundComponentFooter={foundComponentFooter}
                  handleTextChange={handleTextChange}
                  components={components}
                />
                <div
                  style={{ width: '100%', height: 1, background: '#D9D9D9' }}
                />
                <ButtonsComponentWithMarkdown
                  componentIndex={components?.findIndex(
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
                  surveyFormList={surveyFormList}
                />
              </>
            ) : (
              <div
                style={{
                  width: '100%',
                  border: '1px solid #D9D9D9',
                  borderRadius: '8px',
                  gap: '16px',
                }}
              >
                <div
                  style={{
                    backgroundColor: '#F5F5F5',
                    padding: '12px',
                    height: 48,
                    boxSizing: 'border-box',
                    borderRadius: '8px 8px 0 0',
                  }}
                >
                  <GetString
                    text="Card"
                    fontSize="16px"
                    fontStyle="semibold"
                    fontColor="#262626"
                  />
                </div>
                <div style={{ padding: '16px' }}>
                  <HeaderComponentWithMarkdown
                    componentIndex={cardComponents?.findIndex(
                      (c) => c.type === ComponentTypeEnum.HEADER
                    )}
                    isComponentDisabled={isComponentDisabled}
                    isViewMode={isViewMode}
                    templateCategory={templateCategory}
                    templateLanguage={templateLanguage}
                    foundComponentHeader={foundCardComponentHeader}
                    handleTextChange={(componentType, value) => {
                      handleCardTextChange(componentType, 0, value);
                    }}
                    handleHeaderExampleChange={(value) => {
                      handleCardHeaderExampleChange(value, 0);
                    }}
                    addHeaderExample={(value) => {
                      addCardHeaderExample(value, 0);
                    }}
                    removeHeaderExample={() => {
                      removeCardHeaderExample(0);
                    }}
                    getExamples={getExamples}
                    components={cardComponents}
                    handleHeaderFormatChange={(value) => {
                      handleCardFormatChange(value, 0);
                    }}
                    handleFileUpload={handleCardFileUpload}
                    handleURLChange={(componentType, value) => {
                      handleCardURLChange(componentType, 0, value);
                    }}
                    uploadedFile={cardUploadedFile}
                    setUploadedFile={setCardUploadedFile}
                    isFileLoading={isCardFileLoading}
                    setIsFileLoading={setIsCardFileLoading}
                    setHeaderMedia={setHeaderMedia}
                    setToastMsg={setToastMsg}
                    activeTab={activeTab}
                  />
                </div>
                <div
                  style={{ width: '100%', height: 1, background: '#D9D9D9' }}
                />
                {/* Body Component */}
                <div style={{ padding: '16px' }}>
                  <BodyComponentWithMarkdown
                    isComponentDisabled={isComponentDisabled}
                    handleTextChange={(componentType, value) => {
                      handleCardTextChange(componentType, 0, value);
                    }}
                    handleBodyExampleChange={(exampleIndex, value) => {
                      handleCardBodyExampleChange(exampleIndex, value, 0);
                    }}
                    addBodyExample={(value) => {
                      addCardBodyExample(value, 0);
                    }}
                    removeBodyExample={(exampleIndex) => {
                      removeCardBodyExample(exampleIndex, 0);
                    }}
                    screen={screen}
                    activeTab={activeTab}
                    isCard={true}
                  />
                </div>
                {/* <div
                  style={{ width: '100%', height: 1, background: '#D9D9D9' }}
                />
                <div style={{ padding: '16px' }}>
                  <FooterComponentWithMarkdown
                    componentIndex={cardComponents?.findIndex(
                      (c) => c.type === ComponentTypeEnum.FOOTER
                    )}
                    isComponentDisabled={isComponentDisabled}
                    isViewMode={isViewMode}
                    templateLanguage={templateLanguage}
                    foundComponentFooter={foundCardComponentFooter}
                    handleTextChange={(componentType, value) => {
                      handleCardTextChange(componentType, 0, value);
                    }}
                    components={cardComponents}
                  />
                </div> */}
                <div
                  style={{ width: '100%', height: 1, background: '#D9D9D9' }}
                />
                {/* Buttons Component */}
                <div style={{ padding: '16px' }}>
                  <ButtonsComponentWithMarkdown
                    componentIndex={cardComponents?.findIndex(
                      (c) => c.type === ComponentTypeEnum.BUTTONS
                    )}
                    isComponentDisabled={isComponentDisabled}
                    isViewMode={isViewMode}
                    templateLanguage={templateLanguage}
                    foundComponentButtons={foundCardComponentButtons}
                    handleTextChange={(componentType, value) => {
                      handleCardTextChange(componentType, 0, value);
                    }}
                    components={cardComponents}
                    handleAddButtonsComponent={(
                      btnType,
                      text,
                      url,
                      urlSubType
                    ) => {
                      handleAddCardButtonsComponent(
                        btnType,
                        text,
                        0,
                        url,
                        urlSubType
                      );
                    }}
                    items={draggableCardItems}
                    setItems={(newItems) => handleCardItemsChange(newItems, 0)}
                  />
                </div>
                <div
                  style={{
                    width: '100%',
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    gap: '12px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '24px',
                        lineHeight: '16px',
                        color: '#8C8C8C',
                      }}
                    >
                      •
                    </span>
                    <GetString
                      text="Number of cards to be included in this template"
                      fontSize="14px"
                      fontStyle="regular"
                      fontColor="#262626"
                    />
                  </div>
                  <div style={{ width: '72px' }}>
                    <ZoTextInput
                      name="number-of-cards"
                      value={numberOfCards}
                      placeholder="2"
                      disabled={isComponentDisabled}
                      varient="outlined"
                      onBlur={(_: string) => handleNumberOfCardsBlur()}
                      inputFieldProps={{
                        type: 'number',
                        min: 2,
                        max: 10,
                        onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
                          handleNumberOfCardsChange(e.target.value),
                        onKeyDown: (
                          e: React.KeyboardEvent<HTMLInputElement>
                        ) => {
                          if (['e', 'E', '+', '-', '.'].includes(e.key)) {
                            e.preventDefault();
                          }
                        },
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Body Component */}

          {/* Footer Component */}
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
