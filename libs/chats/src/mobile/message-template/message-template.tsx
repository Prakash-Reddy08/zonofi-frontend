import React from 'react';
import { theme } from '@zonofi/common';
import { Avatar } from '../avatar';
import Icon from 'react-native-easy-icon';
import {
  AvatarVariant,
  ChatSVGS,
  FileParams,
  MessageTemplateProps,
  TemplateComponentsProps,
  chatStyles,
  renderComponent,
  useGetMessageData,
} from '../../common';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { conversationStyles } from '../styles';
import { ImageWithAlt } from './image-with-alt';
import { DocumentView } from './document-view';

export const MessageTemplate: React.FC<MessageTemplateProps> = ({
  envelope,
}) => {
  const {
    chat: { message: msgTheme },
  } = theme;
  const {
    variant,
    userId,
    userName,
    avatarVariant,
    userNameColor,
    seen,
    delivered,
    msgTime,
    buttons,
    template,
    isForwarded,
  } = useGetMessageData(envelope);

  const TemplateComponents: TemplateComponentsProps = {
    header: (_: string, text: string) => (
      <Text
        style={[
          styles.header,
          styles[`${variant}Header`],
          chatStyles.fontSemiBold14Primary,
        ]}
      >
        {text}
      </Text>
    ),
    imageHeader: (templateName: string, text: string, file?: FileParams[]) => (
      <View>
        <Text
          style={[
            styles.header,
            styles[`${variant}Header`],
            chatStyles.fontSemiBold14Primary,
          ]}
        >
          {text}
        </Text>
        {file?.map(({ link, fileName }) => (
          <ImageWithAlt
            source={{ uri: link }}
            style={styles.image}
            resizeMode="cover"
            alt={fileName || templateName}
          />
        ))}
      </View>
    ),
    image: (templateName: string, _: string, file?: FileParams[]) => (
      <View>
        {file?.map(({ link, fileName }) => (
          <ImageWithAlt
            source={{ uri: link }}
            style={styles.image}
            resizeMode="cover"
            alt={fileName || templateName}
          />
        ))}
      </View>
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
        <Text style={[styles.body, chatStyles.fontRegular14Primary]}>
          {parseText()}
        </Text>
      );
    },
    document: (templateName: string, _y: string, file?: FileParams[]) => (
      <View>
        {file?.map(({ link, fileName }) => (
          <DocumentView link={link} fileName={fileName || templateName} />
        ))}
      </View>
    ),
    documentHeader: (
      templateName: string,
      text: string,
      file?: FileParams[]
    ) => (
      <View>
        <Text
          style={[
            styles.header,
            styles[`${variant}Header`],
            chatStyles.fontSemiBold14Primary,
          ]}
        >
          {text}
        </Text>
        {file?.map(({ link, fileName }) => (
          <DocumentView link={link} fileName={fileName || templateName} />
        ))}
      </View>
    ),
  };

  return (
    <View
      style={[
        conversationStyles.flexRowAlEnd,
        styles.root,
        styles[`${variant}Root`],
      ]}
    >
      {variant === 'receiver' && (
        <Avatar
          id={userId}
          title={userName}
          variant={avatarVariant as AvatarVariant}
          size="mini"
        />
      )}
      <View
        style={[
          styles.container,
          styles[variant],
          { backgroundColor: msgTheme.background[variant] },
        ]}
      >
        {isForwarded && (
          <View style={[conversationStyles.flexRowAlCenter]}>
            <ChatSVGS.ForwardArrow
              // @ts-ignore
              height={16}
              width={16}
              color={theme.text.secondary}
            />
            <Text style={chatStyles.fontRegular10SecondaryItalic}>
              {'FORWARDED'}
            </Text>
          </View>
        )}
        {variant === 'receiver' && (
          <Text
            style={[
              chatStyles.fontSemiBold12,
              styles.userName,
              { color: userNameColor },
            ]}
          >
            {userName}
          </Text>
        )}
        {renderComponent(template, TemplateComponents)}
        <View style={[conversationStyles.flexRowAlCenter, styles.footer]}>
          <ChatSVGS.Eye
            // @ts-ignore
            height={6}
            width={12}
            color={theme.text.secondary}
          />
          <Text style={[chatStyles.fontRegular10Secondary]}>
            {`${seen}/${delivered}`}
          </Text>
          <Icon
            name="dot-single"
            type="entypo"
            size={12}
            color={theme.text.secondary}
          />
          <Text style={[chatStyles.fontRegular10Secondary]}>{msgTime}</Text>
        </View>
        {buttons.map(({ text, onPress }) => {
          return (
            <TouchableOpacity
              style={[
                conversationStyles.flexRowAlCenterJcCenter,
                styles.actionButton,
              ]}
              onPress={onPress}
            >
              <Text style={[chatStyles.fontSemiBold14Highlight]}>{text}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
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
  header: {
    backgroundColor: '#0000001a',
    margin: -4,
    padding: 8,
  },
  senderHeader: { borderTopLeftRadius: 12, borderTopRightRadius: 12 },
  receiverHeader: { borderRadius: 0 },
  footer: {
    paddingHorizontal: 12,
    marginBottom: 4,
  },
  actionButton: {
    borderTopWidth: 1,
    borderTopColor: '#00000029',
    padding: 12,
    gap: 8,
  },
});
