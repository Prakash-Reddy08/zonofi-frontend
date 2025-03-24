import React, { useState, useRef, useEffect } from 'react';
import './footer-component-with-markdown.scss';
import {
  FooterComponent,
  ComponentType,
  ComponentTypeEnum,
  Languages,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '../../assets';
import { ZoInputText } from '@zonofi/zo-components';
import { UploadToS3, FileUploadOutput, Media } from '@zonofi/common';

export const FooterComponentWithMarkdown: React.FC<{
  componentIndex: number;
  isComponentDisabled: boolean;
  isViewMode: boolean;
  templateLanguage: Languages | '';
  foundComponentFooter: FooterComponent;
  handleTextChange: (componentType: ComponentTypeEnum, value: string) => void;
  components: ComponentType[];
}> = ({
  componentIndex,
  isComponentDisabled,
  isViewMode,
  templateLanguage,
  foundComponentFooter,
  handleTextChange,
  components,
}) => {
  const [footerValue, setFooterValue] = useState(
    foundComponentFooter && 'text' in foundComponentFooter
      ? foundComponentFooter?.text || ''
      : ''
  );
  const [isFocused, setIsFocused] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<any>();

  const toCamelCase = (str) => {
    return str
      .split(' ')
      .map(function (word, index) {
        // Upper case the first char and lowercase the rest.
        return word?.charAt(0)?.toUpperCase() + word?.slice(1)?.toLowerCase();
      })
      .join(' ');
  };

  // Handle markdown changes
  useEffect(() => {
    if (
      footerValue !==
      (foundComponentFooter && 'text' in foundComponentFooter
        ? foundComponentFooter?.text
        : '')
    ) {
      handleTextChange(ComponentTypeEnum.FOOTER, footerValue);
    }
  }, [footerValue]);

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
          <span
            className="primary-font-semibold"
            style={{ fontSize: '16px', lineHeight: '22px' }}
          >
            Footer
          </span>
          <span
            style={{ fontSize: '14px', lineHeight: '20px', color: '#8c8c8c' }}
          >
            Add a short line of text.
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            alignItems: 'center',
            width: '100%',
            background: 'transparent',
          }}
        >
          <ZoInputText
            name={'footer-text'}
            value={footerValue}
            onBlur={(value) => {}}
            disabled={isComponentDisabled || footerValue?.length > 60}
            inputFieldProps={{
              onChange: (e) => {
                setFooterValue(e.target.value);
                handleTextChange(ComponentTypeEnum.FOOTER, footerValue);
              },
            }}
            customZoInputContainerStyle={{
              display: 'flex',
              justifyContent: 'flex-start',
              alignSelf: 'stretch',
              border: '1px solid #d9d9d9',
              borderRadius: '6px',
              backgroundColor: '#ffffff',
              fontSize: '14px',
              boxSizing: 'border-box',
            }}
            placeholder="Ex: Custom Contact Name"
            endAdornment={
              <span
                className="primary-font-regular"
                style={{
                  display: 'flex',
                  alignSelf: 'center',
                  fontSize: '14px',
                  lineHeight: '20px',
                  color: '#8c8c8c',
                }}
              >{`${footerValue?.length || 0}/60`}</span>
            }
          />
        </div>
      </div>
    </div>
  );
};
