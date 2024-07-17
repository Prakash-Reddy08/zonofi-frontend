import { MsgTemplate } from '@zonofi/pubnub-common';
import { isEmpty } from 'lodash';
import React, { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { DownloadItem, ImageWithAlt } from '../../common';
import { ACTUAL_WIDTH } from '../../constants';
import { SVGS } from '../../assets';
import { displayDateTime } from '@zonofi/common';

type TemplateComponentsType =
  | 'image'
  | 'header'
  | 'body'
  | 'imageWithHeader'
  | 'file';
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
        if (format === 'IMAGE') {
          if (isEmpty(text)) return templateUI['image'](templateName, imgUrl);
          return templateUI['imageWithHeader'](templateName, imgUrl, result);
        }
        if (format === 'DOCUMENT') {
          if (isEmpty(text)) return templateUI['file'](templateName, imgUrl);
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
  isOwn: boolean;
  latestTimeToken?: string;
  fname?: string;
}

export const MessageTemplate: React.FC<MessageTemplateProps> = ({
  template,
  isOwn,
  fname,
  latestTimeToken,
}) => {
  const part = isOwn ? 'right' : 'left';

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
    file: (templateName: string, url: string, text?: string) => (
      <View
        style={[
          globalStyles.borderRd4,
          globalStyles.pH12,
          globalStyles.pV16,
          globalStyles.flexRowAlCenter,
          globalStyles.gap12,
        ]}
      >
        <SVGS.PdfIcon />
        <View style={[globalStyles.gap4]}>
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              {
                color: colors['lightTheme'].black,
              },
            ]}
          >
            {(text || templateName || '') + '.pdf'}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              { color: colors['lightTheme'].grey },
            ]}
          >
            {'PDF'}
          </Text>
        </View>
        <DownloadItem
          fileName={text || templateName}
          format={'pdf'}
          onClose={() => {}}
          apiEndPoint={url}
          isUrl={true}
          isShowText={false}
          iconColor={colors['lightTheme'].grey}
          isSignedUrl={true}
        />
      </View>
    ),
    body: (_: string, text: string) => {
      const parseText = (): React.ReactNode[] => {
        const parts = (text || '').split(/(\*.*?\*)/g);
        return parts.map((part, index) => {
          if (part.startsWith('*') && part.endsWith('*')) {
            return (
              <Text key={index} style={[globalStyles.ttHovesDemiBold14]}>
                {part.slice(1, -1)}
              </Text>
            );
          } else {
            return <Text key={index}>{part}</Text>;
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
    <View
      style={[
        globalStyles.gap4,
        globalStyles.chatBox,
        isOwn ? globalStyles.chatBoxRight : globalStyles.chatBoxLeft,
        {
          maxWidth: ACTUAL_WIDTH * 0.8,
        },
      ]}
    >
      {!isOwn && fname && (
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].chat[part].headerName },
          ]}
        >
          {fname}
        </Text>
      )}
      {renderComponent(template, TemplateComponents)}
      <Text
        style={[
          globalStyles.ttHovesRegular14,
          globalStyles.mT4,
          { color: colors['lightTheme'].chat[part].time },
        ]}
      >
        {displayDateTime(latestTimeToken || '0', 'time')}
      </Text>
    </View>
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
