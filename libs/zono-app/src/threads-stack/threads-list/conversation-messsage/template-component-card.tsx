import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Linking,
  StyleSheet,
} from 'react-native';
import { TemplateComponentsProps } from '@zonofi/common/hooks/render-template-ui';
import { FileParams } from '@zonofi/common/types/interface';
import { renderTextWithLinks } from '@zonofi/chats-native';

export const TemplateComponentsCard: TemplateComponentsProps = {
  video: (_x: string, _y: string, file?: FileParams[]) =>
    file ? (
      <View style={styles.msgContentsNode}>
        {file.map(({ link, filename }, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => link && Linking.openURL(link)}
          >
            <Text style={styles.link}>{filename}</Text>
          </TouchableOpacity>
        ))}
      </View>
    ) : null,

  image: (_x: string, _y: string, file?: FileParams[]) =>
    file ? (
      <View style={styles.msgContentsNode}>
        {file.map(({ link, filename }, idx) => (
          <Image
            key={idx}
            source={{ uri: link }}
            style={styles.image}
            accessibilityLabel={filename}
          />
        ))}
      </View>
    ) : null,

  header: (_: string, text: string) => <MessageBody text={text} />,

  body: (templateName: string, text: string) => (
    <MessageBody text={text} templateName={templateName} />
  ),

  document: (_x: string, _y: string, file?: FileParams[]) =>
    file ? (
      <View style={styles.msgContentsNode}>
        {file.map(({ link, filename }, idx) => (
          <TouchableOpacity
            key={idx}
            onPress={() => link && Linking.openURL(link)}
          >
            <Text style={styles.link}>{filename}</Text>
          </TouchableOpacity>
        ))}
      </View>
    ) : null,

  banner: () => null,

  footer: (_: string, text: string) => <MessageBody text={text} />,

  button: () => null,
};

interface MessageBodyProps {
  text: string;
  templateName?: string;
}

const MessageBody: React.FC<MessageBodyProps> = ({ text, templateName }) => {
  if (!text || text.length === 0) return null;
  const parts = text.split(/(\*.*?\*|_.*?_)/g) || [];

  return (
    <View style={styles.msgContentsNodeBody}>
      {parts.map((part, index) => {
        let textStyle;
        if (part.startsWith('*') && part.endsWith('*')) {
          textStyle = styles.fontSemiBold;
        } else if (part.startsWith('_') && part.endsWith('_')) {
          textStyle = [styles.fontRegular, styles.fontItalic];
        } else {
          textStyle =
            templateName?.toLowerCase() === 'unknown'
              ? [styles.fontRegular, styles.fontItalic]
              : styles.fontRegular;
        }
        return (
          <Text key={index} style={textStyle}>
            {renderTextWithLinks(
              (part.startsWith('*') && part.endsWith('*')) ||
                (part.startsWith('_') && part.endsWith('_'))
                ? part.slice(1, -1)
                : part,
            )}
          </Text>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  msgContentsNode: {
    marginVertical: 4,
  },
  msgContentsNodeBody: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  link: {
    color: '#007AFF',
    textDecorationLine: 'underline',
    marginVertical: 2,
  },
  image: {
    width: 200,
    height: 200,
    marginVertical: 4,
    borderRadius: 6,
  },
  fontRegular: {
    fontSize: 14,
    color: '#000',
  },
  fontSemiBold: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  fontItalic: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#000',
  },
});
