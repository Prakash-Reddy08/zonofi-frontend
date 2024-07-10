import { MsgTemplate } from '@zonofi/pubnub-common';
import { ThemeContext } from '@zonofi/shared';
import { isEmpty } from 'lodash';
import React, { ReactNode, useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { ImageWithAlt } from '../../common';

type TemplateComponentsType = 'image' | 'header' | 'body' | 'imageWithHeader';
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
    return parameters.map(({ type, text = '', image }) => {
      switch (type) {
        case 'text':
          return text;
        case 'image':
          return image?.link || '';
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
        if (format === 'IMAGE') {
          if (isEmpty(text)) return templateUI['image'](templateName, imgUrl);
          return templateUI['imageWithHeader'](templateName, imgUrl, result);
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

  const TemplateComponents: TemplateComponentsProps = {
    header: (_: string, text: string) => (
      <Text
        style={[
          styles.footer,
          globalStyles.ttHovesDemiBold14,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {text}
      </Text>
    ),
    imageWithHeader: (templateName: string, url: string, text?: string) => (
      <View>
        <Text
          style={[
            styles.footer,
            globalStyles.ttHovesRegular14,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {text}
        </Text>
        <ImageWithAlt
          source={{ uri: url }}
          style={styles.image}
          resizeMode="cover"
          alt={templateName}
        />
      </View>
    ),
    image: (templateName: string, url: string) => (
      <ImageWithAlt
        source={{ uri: url }}
        style={styles.image}
        resizeMode="cover"
        alt={templateName}
      />
    ),
    body: (_: string, text: string) => {
      const parseText = (): React.ReactNode[] => {
        const parts = (text || '').split(/(\*.*?\*)/g);
        return parts.map((part, index) => {
          if (part.startsWith('*') && part.endsWith('*')) {
            return (
              <Text key={index} style={theme.fontConfig.semiBold}>
                {part.slice(1, -1)}
              </Text>
            );
          } else {
            return (
              <Text key={index} style={theme.fontConfig.regular}>
                {part}
              </Text>
            );
          }
        });
      };

      return (
        <Text
          style={[
            styles.body,
            globalStyles.ttHovesRegular14,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {parseText()}
        </Text>
      );
    },
  };

  return (
    <div className="pn-msg message-container bubble template">
      {renderComponent(template, TemplateComponents)}
    </div>
  );
};

export const styles = StyleSheet.create({
  root: {
    marginVertical: 8,
  },
  senderRoot: { justifyContent: 'flex-end' },
  receiverRoot: { justifyContent: 'flex-start' },
  container: {
    borderRadius: 12,
    padding: 4,
    maxWidth: 250,
  },
  sender: {
    borderBottomRightRadius: 0,
  },
  receiver: {
    borderBottomLeftRadius: 0,
  },
  image: {
    width: '100%',
    height: 100,
    borderRadius: 12,
  },
  body: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    lineHeight: 24,
  },
  userName: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  footer: {
    paddingHorizontal: 12,
  },
  actionButton: {
    borderTopWidth: 1,
    borderTopColor: '#00000029',
    padding: 12,
    gap: 8,
  },
});
