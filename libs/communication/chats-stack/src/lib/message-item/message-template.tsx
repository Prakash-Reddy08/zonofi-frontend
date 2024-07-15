import { COMMS_SVGS } from '@zonofi/communication-components';
import { MsgTemplate } from '@zonofi/pubnub-common';
import { ThemeContext } from '@zonofi/shared';
import { isEmpty } from 'lodash';
import React, { ReactNode, useContext } from 'react';
import DownloadIcon from '@mui/icons-material/Download';
import Icon from 'react-native-easy-icon';

type TemplateComponentsType =
  | 'image'
  | 'header'
  | 'body'
  | 'imageWithHeader'
  | 'document';
type TemplateComponentsProps = Record<
  TemplateComponentsType,
  (templateName: string, text: string, extra?: string) => ReactNode
>;

export const renderComponent = (
  template: MsgTemplate,
  templateUI: TemplateComponentsProps
): ReactNode[] => {
  const templateValues = Object.entries(template)?.[0];
  const templateName = templateValues?.[0] || '';
  const currentTemplate = templateValues?.[1];
  const { components = [], params = [] } = currentTemplate || {};
  const getParams = (type: string): string[] => {
    const { parameters = [] } =
      params.find((x) => x.type === type.toLowerCase()) || {};
    return parameters.map(({ type, text = '', image, document }) => {
      switch (type) {
        case 'text':
          return text;
        case 'image':
          return image?.link || '';
        case 'document':
          return document?.link || '';
        default:
          return '';
      }
    });
  };
  const ui: ReactNode[] = components.map(({ type, format, text = '' }) => {
    switch (type) {
      case 'HEADER': {
        const headerParams = getParams('HEADER');
        const result = replacePlaceholders(text, headerParams);
        const imgUrl = headerParams[0];

        const fileName =
          template[templateName]?.params?.[0]?.parameters?.[0]?.document
            ?.fileName || '';
        console.log(
          templateValues?.toString(),
          template,
          headerParams,
          fileName,
          'templateValues'
        );

        if (format === 'IMAGE') {
          if (isEmpty(text)) return templateUI['image'](templateName, imgUrl);
          return templateUI['imageWithHeader'](templateName, imgUrl, result);
        }
        if (format === 'DOCUMENT') {
          if (isEmpty(text))
            return templateUI['document'](templateName, imgUrl, fileName);
        }
        return templateUI['header'](templateName, result);
      }
      case 'BODY': {
        const bodyParams = getParams('BODY');
        const result = replacePlaceholders(text, bodyParams);

        return templateUI['body'](templateName, result);
      }
      case 'BUTTONS':
      default:
        return null;
    }
  });
  return ui;
};

const replacePlaceholders = (text: string, params: string[]) => {
  params.forEach((param, index) => {
    const placeholder = `{{${index + 1}}}`;
    text = text.split(placeholder).join(param);
  });
  return text;
};

interface MessageTemplateProps {
  template: MsgTemplate;
}

export const MessageTemplate: React.FC<MessageTemplateProps> = ({
  template,
}) => {
  const { theme } = useContext(ThemeContext);
  {
    console.log(template, 'pdf data');
  }

  const TemplateComponents: TemplateComponentsProps = {
    header: (_: string, text: string) => (
      <div
        className="message-header comms-font-size-regular"
        style={{ ...theme.fontConfig.semiBold, color: theme.text.primary }}
      >
        {text} ledger
      </div>
    ),
    imageWithHeader: (templateName: string, url: string, text?: string) => (
      <div>
        <div
          className="message-header comms-font-size-medium"
          style={{ ...theme.fontConfig.regular, color: theme.text.primary }}
        >
          {text}
        </div>
        <img className="template-image" src={url} alt={templateName} />
      </div>
    ),
    image: (templateName: string, url: string) => (
      <img className="template-image" src={url} alt={templateName} />
    ),
    document: (templateName: string, url: string, text) => (
      <button
        style={{
          background: '#D3D3D3',
          color: 'black',
          width: '100%',
          textTransform: 'none',
          padding: '4px',
          borderRadius: 3,
        }}
        onClick={() => {
          window.open(url, '_blank');
        }}
      >
        <span
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'flex-start',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <Icon type={'antdesign'} name="pdffile1" size={24} />
          <span
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              width: '100%',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                marginLeft: 8,
              }}
            >
              {' '}
              <span
                style={theme.fontConfig.regular}
                className="comms-font-size-regular"
              >
                {' '}
                {text || 'Ledger'}
              </span>{' '}
              <span
                style={{
                  ...theme.fontConfig.light,
                  textAlign: 'left',
                  color: 'grey',
                }}
                className="comms-font-size-small"
              >
                {' '}
                PDF{' '}
              </span>{' '}
            </span>
            <span>
              <DownloadIcon
                sx={{ width: 16, height: 16, marginRight: '4px' }}
              />
            </span>
          </span>
        </span>
      </button>
      // <></>
    ),
    body: (_: string, text: string) => {
      const parseText = (): React.ReactNode[] => {
        const parts = (text || '').split(/(\*.*?\*)/g);
        return parts.map((part, index) => {
          if (part.startsWith('*') && part.endsWith('*')) {
            return (
              <span key={index} style={theme.fontConfig.semiBold}>
                {part.slice(1, -1)}
              </span>
            );
          } else {
            return (
              <span key={index} style={theme.fontConfig.regular}>
                {part}
              </span>
            );
          }
        });
      };

      return (
        <div
          className="message-body comms-font-size-regular"
          style={{ ...theme.fontConfig.regular, color: theme.text.primary }}
        >
          {parseText()}
        </div>
      );
    },
  };

  return (
    <div className="pn-msg message-container bubble template">
      {renderComponent(template, TemplateComponents)}
    </div>
  );
};
