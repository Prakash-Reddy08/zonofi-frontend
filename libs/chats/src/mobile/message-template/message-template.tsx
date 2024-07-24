import React, { useRef, useState } from 'react';
import { theme } from '@zonofi/common';
import { Avatar } from '../avatar';
import Icon from 'react-native-easy-icon';
import {
  AvatarVariant,
  ChatSVGS,
  FileParams,
  MessageTemplateProps,
  MessageVariant,
  TemplateComponentsProps,
  chatStyles,
  renderComponent,
  useGetCurrentChannelData,
  useGetMessageData,
} from '../../common';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Vibration,
  Pressable,
} from 'react-native';
import { conversationStyles } from '../styles';
import { ImageView } from './image-view';
import { DocumentView } from './document-view';
import { MessageActions } from '../message-actions';

interface Position {
  x: number;
  y: number;
}

const MessageTemplateView: React.FC<MessageTemplateProps> = ({ envelope }) => {
  const {
    chat: { message: msgTheme },
  } = theme;

  const ref = useRef<View>(null);
  const [itemWidth, setItemWidth] = useState(0);
  const [position, setPosition] = useState<Position>({
    y: 0,
    x: 0,
  });

  const [showActions, setShowActions] = useState(false);
  const onShowActions = () => setShowActions(true);
  const onHideActions = () => setShowActions(false);

  const updatePosition = () => {
    if (ref.current) {
      ref.current.measure((_x, _y, _width, _height, pageX, pageY) => {
        setPosition({
          x: pageX + itemWidth,
          y: pageY,
        });
      });
    }
  };

  const onLongPress = () => {
    updatePosition();
    if (msgActions.length > 0) {
      Vibration.vibrate(200);
      setTimeout(() => onShowActions(), 10);
    }
  };

  const { isApp } = useGetCurrentChannelData();

  const {
    deleted,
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
    isIssue,
    msgActions,
  } = useGetMessageData(envelope);

  if (deleted) return null;

  return (
    <Pressable
      ref={ref}
      style={[
        conversationStyles.flexRowAlEnd,
        styles.root,
        styles[`${variant}Root`],
        showActions && styles.shadow,
      ]}
      onLongPress={onLongPress}
    >
      <View
        style={[conversationStyles.flexRowAlEnd]}
        onLayout={(e) => {
          setItemWidth(e.nativeEvent.layout.width);
        }}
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
          {isForwarded && (
            <View style={[conversationStyles.flexRowAlCenter]}>
              <ChatSVGS.Forward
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
          {renderComponent(template, TemplateComponents(variant))}
          <View style={[conversationStyles.flexRowAlCenter, styles.footer]}>
            {variant === 'sender' && (
              <>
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
              </>
            )}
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
      {!isApp && !isIssue && (
        <MessageActions
          show={showActions}
          onClose={onHideActions}
          posX={position.x}
          posY={position.y}
          actions={msgActions}
          variant={variant}
        />
      )}
    </Pressable>
  );
};

const TemplateComponents = (
  variant: MessageVariant
): TemplateComponentsProps => ({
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
      {file?.map(({ link, filename }) => (
        <ImageView
          link={link}
          filename={filename}
          templateName={templateName}
        />
      ))}
    </View>
  ),
  image: (templateName: string, _: string, file?: FileParams[]) => (
    <View>
      {file?.map(({ link, filename }) => (
        <ImageView
          link={link}
          filename={filename}
          templateName={templateName}
        />
      ))}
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
      {file?.map(({ link, filename }) => (
        <DocumentView link={link} filename={filename || templateName} />
      ))}
    </View>
  ),
  documentHeader: (templateName: string, text: string, file?: FileParams[]) => (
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
      {file?.map(({ link, filename }) => (
        <DocumentView link={link} filename={filename || templateName} />
      ))}
    </View>
  ),
});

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
  shadow: {
    borderRadius: 4,
    backgroundColor: `${theme.text.secondary}33`,
  },
});

export const MessageTemplate = React.memo(MessageTemplateView);
