import { Card, Paper } from '@mui/material';
import { Box } from '@mui/system';
import React from 'react';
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
import { Languages, TemplateCategory } from '@zonofi/seller-rtk-store';

export const TemplatePreview: React.FC = () => {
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

  return (
    <Paper
      variant="outlined"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        padding: '5px',
        width: '325px',
        background: '#FFFFFF',
        borderRadius: '8px',
        boxSizing: 'border-box',
        border: '1px solid #0000001f',
      }}
    >
      {/* Header Preview */}
      {headerComponent && headerComponent.length > 0 ? (
        <>
          <HeaderPreview
            header={headerComponent.map((header) => {
              return {
                format: header.format as string,
                str:
                  header.format === 'TEXT'
                    ? (header.text as string)
                    : (header.url as string),
              };
            })}
          />
          <DashedLine />
        </>
      ) : null}

      {/* Body Preview */}
      {bodyComponent && bodyComponent.text !== '' ? (
        <BodyPreview title="Body" text={bodyComponent.text} />
      ) : null}

      {/* Footer Preview */}
      {footerComponent && footerComponent.text !== '' ? (
        <>
          <DashedLine />
          <BodyPreview title="Footer" text={footerComponent.text} />
        </>
      ) : null}

      {/* Buttons Preview */}
      {buttonsComponent && buttonsComponent.buttons?.length > 0 ? (
        <ButtonPreview
          buttons={buttonsComponent.buttons.map((button) => button.text)}
        />
      ) : null}
    </Paper>
  );
};
