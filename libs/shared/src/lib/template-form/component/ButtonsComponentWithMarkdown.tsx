import React, { useState, useRef, useEffect } from 'react';
import './buttons-component-with-markdown.scss';
import {
  ButtonsComponent,
  ButtonTypeEnum,
  ComponentType,
  ComponentTypeEnum,
  Languages,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '../../assets';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import { DraggableButtonList } from './customDraggableList';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import QuestionAnswerOutlinedIcon from '@mui/icons-material/QuestionAnswerOutlined';
import FeaturedPlayListOutlinedIcon from '@mui/icons-material/FeaturedPlayListOutlined';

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

// Icons for button types
const ButtonTypeIcons: Record<ButtonTypeEnum, React.ReactElement> = {
  [ButtonTypeEnum.URL]: <DescriptionOutlinedIcon />,
  [ButtonTypeEnum.FLOW]: <FeaturedPlayListOutlinedIcon />,
  [ButtonTypeEnum.QUICK_REPLY]: <QuestionAnswerOutlinedIcon />,
};

export const ButtonsComponentWithMarkdown: React.FC<{
  componentIndex: number;
  isComponentDisabled: boolean;
  isViewMode: boolean;
  templateLanguage: Languages | '';
  foundComponentButtons: ButtonsComponent;
  handleTextChange: (componentType: ComponentTypeEnum, value: string) => void;
  handleAddButtonsComponent: (
    btnType: ButtonTypeEnum,
    text: string,
    url?: string,
    urlSubType?: ButtonURLSubTypeEnum
  ) => void;
  components: ComponentType[];
  items: ButtonType[];
  setItems: (items: ButtonType[]) => void;
}> = ({
  componentIndex,
  isComponentDisabled,
  isViewMode,
  templateLanguage,
  foundComponentButtons,
  handleTextChange,
  components,
  items,
  setItems,
}) => {
  const [buttonsValue, setButtonsValue] = useState(
    foundComponentButtons && 'text' in foundComponentButtons
      ? foundComponentButtons?.text || ''
      : ''
  );

  //   const [isFocused, setIsFocused] = useState(false);
  //   const [uploadedFile, setUploadedFile] = useState<any>();

  //   const toCamelCase = (str) => {
  //     return str
  //       .split(' ')
  //       .map(function (word, index) {
  //         // Upper case the first char and lowercase the rest.
  //         return word?.charAt(0)?.toUpperCase() + word?.slice(1)?.toLowerCase();
  //       })
  //       .join(' ');
  //   };

  // Handle markdown changes
  //   useEffect(() => {
  //     if (
  //       buttonsValue !==
  //       (foundComponentButtons && 'text' in foundComponentButtons
  //         ? foundComponentButtons?.text
  //         : '')
  //     ) {
  //       handleTextChange(ComponentTypeEnum.BUTTONS, buttonsValue);
  //     }
  //   }, [buttonsValue, foundComponentButtons]);

  // render part :
  return (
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
          <div className="primary-font-semibold buttons-title">
            <span
              className="primary-font-semibold"
              style={{ fontSize: '16px', lineHeight: '22px' }}
            >
              Buttons
            </span>
            <span className="primary-font-regular buttons-title-default">
              Default
            </span>
          </div>
          <span
            className="primary-font-regular"
            style={{ fontSize: '14px', lineHeight: '20px', color: '#8c8c8c' }}
          >
            Create buttons that let customers respond to your message or take
            action.{' '}
          </span>
          <span
            className="primary-font-semibold"
            style={{ fontSize: '14px', lineHeight: '20px', color: '#8c8c8c' }}
          >
            <i>
              If you add more than three buttons, they will appear in a list.
            </i>
          </span>
        </div>
        {/* <ZoButton
          className="primary-font-semibold buttons-component-add-button"
          onClick={() => {
            // handleAddButtonComponent(ComponentTypeEnum.BUTTONS);
          }}
          size="small"
          label={'Add Button'}
          disabled={isComponentDisabled}
          startIcon={
            <SHARED_SVGS.AddCircleBlueIconComp width={20} height={20} />
          }
          type="button"
          key={ComponentTypeEnum.BUTTONS}
          style={{
            padding: '12px 16px',
            alignSelf: 'flex-start',
            borderRadius: '4px',
            border: '1px solid #32A7E8',
            color: '#32A7E8',
            background: 'transparent',
            fontSize: '14px',
            lineHeight: '20px',
            height: 'auto',
            width: 'auto',
          }}
        /> */}
        <DraggableButtonList items={items} setItems={setItems} />
      </div>
    </div>
  );
};
