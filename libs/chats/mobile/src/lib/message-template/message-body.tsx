import React from 'react';
import { chatStyles, MessageBodyProps } from '@zonofi/chats-common';
import { Linking, StyleSheet } from 'react-native';
import { Text } from '../text';
import { extractLinks } from '@zonofi/common';

export const MessageBody: React.FC<MessageBodyProps> = ({ text }) => {
  if (text.length === 0) return null;
  const parts = (text || '')?.split(/(\*.*?\*|_.*?_)/g) || [];

  return (
    <Text style={[styles.body]}>
      {parts.map((part, index) => {
        if (part.startsWith('*') && part.endsWith('*')) {
          return (
            <Text key={index} style={chatStyles.fontSemiBold14Primary}>
              {renderTextWithLinks(part.slice(1, -1))}
            </Text>
          );
        } else if (part.startsWith('_') && part.endsWith('_')) {
          return (
            <Text
              key={index}
              style={[chatStyles.fontRegular14Primary, { fontStyle: 'italic' }]}
            >
              {renderTextWithLinks(part.slice(1, -1))}
            </Text>
          );
        } else {
          return (
            <Text key={index} style={chatStyles.fontRegular14Primary}>
              {renderTextWithLinks(part)}
            </Text>
          );
        }
      })}
    </Text>
  );
};

export const renderTextWithLinks = (text: string): JSX.Element[] => {
  const links = extractLinks(text);
  if (!links) {
    return [<Text key={text}>{text}</Text>];
  }

  const elements: JSX.Element[] = [];
  let lastIndex = 0;

  links.forEach((link, index) => {
    const startIndex = text.indexOf(link, lastIndex);
    const beforeLink = text.substring(lastIndex, startIndex);

    if (beforeLink) {
      elements.push(<Text key={`text-${index}`}>{beforeLink}</Text>);
    }

    elements.push(
      <Text
        key={`link-${index}`}
        style={[styles.link, chatStyles.fontRegular14Highlight]}
        onPress={() => Linking.openURL(link)}
      >
        {link}
      </Text>
    );

    lastIndex = startIndex + link.length;
  });

  const remainingText = text.substring(lastIndex);
  if (remainingText) {
    elements.push(<Text key={`text-end`}>{remainingText}</Text>);
  }

  return elements;
};

const styles = StyleSheet.create({
  body: {
    paddingHorizontal: 4,
    lineHeight: 20,
    flexWrap: 'wrap',
    flexShrink: 1,
  },
  link: {
    textDecorationLine: 'underline',
  },
});
