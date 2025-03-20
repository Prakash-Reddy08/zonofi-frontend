import { Card, Paper } from '@mui/material';
import './template-preview.scss';
import { Box } from '@mui/system';
import React, { useEffect } from 'react';
import './components/components.scss';
import {
  BodyPreview,
  ButtonPreview,
  DashedLine,
  HeaderPreview,
} from './components';
import {
  BodyComponent,
  ButtonsComponent,
  FooterComponent,
  HeaderComponent,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  getTemplateName,
  getTemplateLanguage,
  getTemplateCategory,
  getTemplateComponents,
} from '@zonofi/seller-rtk-store';
import { parseBodyText } from './components/body-parser';
import { Languages, TemplateCategory } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '../assets';
import { CustomSvg } from '../custom-svg/custom-svg';

interface TemplatePreviewProps {
  wabaUser?: string;
}

export const TemplatePreview: React.FC<TemplatePreviewProps> = ({
  wabaUser,
}) => {
  // Redux states
  const templateName = useAppSelector(getTemplateName);
  const templateLanguage = useAppSelector(getTemplateLanguage);
  const templateCategory = useAppSelector(getTemplateCategory);
  const components = useAppSelector(getTemplateComponents) || [];

  // Extract header, body, footer, and buttons from components
  const headerComponent = components.filter(
    (component) => component.type === 'HEADER'
  ) as HeaderComponent[] | undefined;

  const bodyComponent = components.find(
    (component) => component.type === 'BODY'
  ) as BodyComponent | undefined;

  const footerComponent = components.find(
    (component) => component.type === 'FOOTER'
  ) as FooterComponent | undefined;

  const buttonsComponent = components.find(
    (component) => component.type === 'BUTTONS'
  ) as ButtonsComponent | undefined;

  useEffect(() => {
    console.log('Updated BodyComponent : ', bodyComponent);
  }, [bodyComponent]);

  return (
    // <>
    <div className="primary-font-semibold template-preview-container">
      <div className="template-preview-container-header">
        <div className="template-preview-container-header-arrow">
          <CustomSvg
            svg={SHARED_SVGS.ArrowLeftFC}
            colors={{ fill: '#ffffff' }}
            width={20}
            height={20}
            className="left-back-arrow"
          />
        </div>
        <div className="template-preview-container-header-title">
          {wabaUser && wabaUser}
        </div>
        <div className="template-preview-container-header-end">
          <CustomSvg
            colors={{ fill: '#ffffff' }}
            svg={SHARED_SVGS.KebabMenuIconFC}
            width={20}
            height={20}
            className="kebab-menu-icon"
          />
        </div>
      </div>
      <div className="primary-font-regular template-preview-container-body">
        <div className="template-preview-container-body-template">
          <div className="template-preview-container-body-template-header">
            Dummy header
          </div>
          <div className="template-preview-container-body-template-body">
            {bodyComponent?.text &&
              parseBodyText(bodyComponent?.text, {
                examples: bodyComponent?.example?.body_text,
              })}
          </div>
          <div className="template-preview-container-body-template-footer"></div>
          <div className="template-preview-container-body-template-buttons"></div>
        </div>
      </div>
      <div className="template-preview-container-footer">
        <SHARED_SVGS.TemplatePreviewBottom />
      </div>
    </div>
  );
};
// <Paper
//   variant="outlined"
//   sx={{
//     display: 'flex',
//     flexDirection: 'column',
//     padding: '5px',
//     width: '325px',
//     background: '#FFFFFF',
//     borderRadius: '8px',
//     boxSizing: 'border-box',
//     border: '1px solid #0000001f',
//   }}
// >
//   {/* Header Preview */}
//   {headerComponent && headerComponent.length > 0 ? (
//     <>
//       <HeaderPreview
//         header={headerComponent.map((header) => {
//           return {
//             format: header.format as string,
//             str:
//               header.format === 'TEXT'
//                 ? (header.text as string)
//                 : (header.url as string),
//           };
//         })}
//       />
//       <DashedLine />
//     </>
//   ) : null}

//   {/* Body Preview */}
//   {bodyComponent && bodyComponent.text !== '' ? (
//     <BodyPreview title="Body" text={bodyComponent.text} />
//   ) : null}

//   {/* Footer Preview */}
//   {footerComponent && footerComponent.text !== '' ? (
//     <>
//       <DashedLine />
//       <BodyPreview title="Footer" text={footerComponent.text} />
//     </>
//   ) : null}

//   {/* Buttons Preview */}
//   {buttonsComponent && buttonsComponent.buttons?.length > 0 ? (
//     <ButtonPreview
//       buttons={buttonsComponent.buttons.map((button) => button.text)}
//     />
//   ) : null}
// </Paper>
{
  /* </> */
}
