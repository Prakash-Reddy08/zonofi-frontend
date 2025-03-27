import React, { useState, useRef, useEffect } from 'react';
import './buttons-component-with-markdown.scss';
import {
  ButtonsComponent,
  ButtonType,
  ButtonTypeEnum,
  ButtonURLSubTypeEnum,
  ComponentType,
  ComponentTypeEnum,
  Languages,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '../../assets';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import { DraggableButtonList } from './customDraggableList';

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
              Optional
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
