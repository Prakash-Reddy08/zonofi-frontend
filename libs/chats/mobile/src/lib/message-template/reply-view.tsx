import React from 'react';
import {
  FileParams,
  TemplateComponentsProps,
  theme,
  useRenderTemplateUi,
} from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import {
  MessageTemplateProps,
  chatStyles,
  useGetMessageData,
} from '@zonofi/chats-common';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from '../text';
import { MessageBody } from './message-body';

export const ReplyView: React.FC<MessageTemplateProps> = ({
  envelope,
  scrollToItem = () => {},
}) => {
  const { variant, userName, userNameColor, template, msgId } =
    useGetMessageData(envelope);

  const renderedComponents = useRenderTemplateUi({
    messageId: msgId,
    template,
    templateUI: TemplateComponents,
  });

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
    <Text key={'header'} style={[chatStyles.fontSemiBold14Primary]}>
      {text}
    </Text>
  ),
  image: (_: string, text: string, file: FileParams[] = []) => (
    <View key={'image'}>
      {text.length > 0 && (
        <Text style={[chatStyles.fontSemiBold14Primary]}>{text}</Text>
      )}
      <Text style={[chatStyles.fontRegular14Primary]}>
        <Icon type={'material'} name={'image'} color={theme.text.secondary} />
        {file?.length > 1 ? `${file.length} Images` : 'Image'}
      </Text>
    </View>
  ),
  video: (_: string, text: string, file: FileParams[] = []) => (
    <View key={'video'}>
      {text.length > 0 && (
        <Text style={[chatStyles.fontSemiBold14Primary]}>{text}</Text>
      )}
      <Text style={[chatStyles.fontRegular14Primary]}>
        <Icon type={'entypo'} name={'video'} color={theme.text.secondary} />
        {file?.length > 1 ? `${file.length} Videos` : 'Video'}
      </Text>
    </View>
  ),
  body: (_: string, text: string) => <MessageBody key={'body'} text={text} />,
  footer: (_: string, text: string) => (
    <MessageBody key={'footer'} text={text} />
  ),
  document: (_: string, text: string, file: FileParams[] = []) => (
    <View key={'document'}>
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
  audio: (_: string, text: string, file: FileParams[] = []) => (
    <View key={'audio'}>
      {text.length > 0 && (
        <Text style={[chatStyles.fontSemiBold14Primary]}>{text}</Text>
      )}
      <Text style={[chatStyles.fontRegular14Primary]}>
        <Icon
          type={'material'}
          name={'audio-file'}
          color={theme.text.secondary}
        />
        {file?.length > 1 ? `${file.length} Audio Files` : 'Audio File'}
      </Text>
    </View>
  ),
  location: (_: string, text: string, file: FileParams[] = []) => (
    <View key={'location'}>
      {text.length > 0 && (
        <Text style={[chatStyles.fontSemiBold14Primary]}>{text}</Text>
      )}
      <Text style={[chatStyles.fontRegular14Primary]}>
        <Icon
          type={'material'}
          name={'location-on'}
          color={theme.text.secondary}
        />
        {'Location'}
      </Text>
    </View>
  ),
  contact: (_: string, text: string, file: FileParams[] = []) => (
    <View key={'contact'}>
      {text.length > 0 && (
        <Text style={[chatStyles.fontSemiBold14Primary]}>{text}</Text>
      )}
      <Text style={[chatStyles.fontRegular14Primary]}>
        <Icon
          type={'material'}
          name={'contacts'}
          color={theme.text.secondary}
        />
        {file?.length > 1 ? `${file.length} Contacts` : 'Contact'}
      </Text>
    </View>
  ),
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
