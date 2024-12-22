import React from 'react';
import { theme } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import {
  FileParams,
  MessageTemplateProps,
  TemplateComponentsProps,
  chatStyles,
  useGetMessageData,
  useRenderComponent,
} from '@zonofi/chats-common';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from '../text';

export const ReplyView: React.FC<MessageTemplateProps> = ({
  envelope,
  scrollToItem = () => {},
}) => {
  const { variant, userName, userNameColor, template, msgId } =
    useGetMessageData(envelope);

  const renderedComponents = useRenderComponent(
    template,
    null,
    TemplateComponents
  );

  return (
    <TouchableOpacity
      style={[styles.container, { borderLeftColor: userNameColor }]}
      onPress={() => scrollToItem(msgId)}
    >
      <Text style={[chatStyles.fontSemiBold12, { color: userNameColor }]}>
        {variant === 'sender' ? 'You' : userName}
      </Text>
      {renderedComponents}
    </TouchableOpacity>
  );
};

const TemplateComponents: TemplateComponentsProps = {
  header: (_: string, text: string) => (
    <Text style={[chatStyles.fontSemiBold14Primary]}>{text}</Text>
  ),
  image: (_: string, text: string, file: FileParams[] = []) => (
    <View>
      {text.length > 0 && (
        <Text style={[chatStyles.fontSemiBold14Primary]}>{text}</Text>
      )}
      <Text style={[chatStyles.fontRegular14Primary]}>
        <Icon type={'material'} name={'image'} color={theme.text.secondary} />
        {file?.length > 1 ? `${file.length} Images` : 'Image'}
      </Text>
    </View>
  ),
  body: (_: string, text: string) => {
    if (text.length === 0) return null;
    const parseText = (): React.ReactNode[] => {
      const parts = (text || '').split(/(\*.*?\*)/g);
      return parts.map((part, index) => {
        if (part.startsWith('*') && part.endsWith('*')) {
          return (
            <Text key={index} style={theme.fontConfig.semiBold}>
              {part.slice(1, -1)} Hi
            </Text>
          );
        } else {
          return (
            <Text key={index} style={theme.fontConfig.regular}>
              {part} Hello
            </Text>
          );
        }
      });
    };

    return (
      <Text style={[chatStyles.fontRegular14Primary]}>{parseText()}HOo</Text>
    );
  },
  document: (_: string, text: string, file: FileParams[] = []) => (
    <View>
      {text.length > 0 && (
        <Text style={[chatStyles.fontSemiBold14Primary]}>{text}</Text>
      )}
      <Text style={[chatStyles.fontRegular14Primary]}>
        <Icon
          type={'material-community'}
          name={'file'}
          color={theme.text.secondary}
        />
        {file?.length > 1 ? `${file.length} Documents` : 'Document'}
      </Text>
    </View>
  ),
  banner: (_x: string, _y: string) => null,
  button: (_x: string, _y: string) => null,
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 4,
    backgroundColor: '#0000001a',
    borderLeftWidth: 3,
    paddingHorizontal: 8,
    paddingVertical: 4,
    maxHeight: 75,
    overflow: 'hidden',
  },
});
