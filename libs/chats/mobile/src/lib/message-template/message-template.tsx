import React from 'react';
import {
  BannerTypeKeys,
  colors,
  ContactItem,
  displayDateTime,
  FileParams,
  LocationItem,
  TemplateButtonTypeEnum,
  TemplateComponentsProps,
  theme,
  useRenderTemplateUi,
} from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import {
  ChatSVGS,
  MessageTemplateProps,
  MessageVariant,
  chatStyles,
  isOrderSubTag,
  isPaymentSubTag,
  useGetMessageData,
  useGetTagActions,
  useGetTotalMessageCount,
} from '@zonofi/chats-common';
import { View, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { Text } from '../text';
import { ACTUAL_WIDTH, conversationStyles } from '../styles';
import { ImageView } from './image-view';
import { DocumentView } from './document-view';
import { ReplyView } from './reply-view';
import { MessageLabel } from './message-label';
import { MessageBody } from './message-body';
import { isUndefined } from 'lodash';
import { Divider } from 'react-native-paper';
import { Banner } from './banner';
import { TouchableEvent } from '../touchable-event';
import { ActionButton, MessageTag } from '../message-tags';
import { VideoView } from './video-view';
import { InternalNoteLabel } from './internal-note-label';
import { AudioView } from './audio-view';
import { ContactView } from './contact-view';
import { LocationView } from './location-view';

interface MessageTemplateNativeProps extends MessageTemplateProps {
  onLongPress: () => void;
  navigateToIssueThread?: (id: string) => void;
  onMoreActionsPress: () => void;
}

const MessageTemplateView: React.FC<MessageTemplateNativeProps> = ({
  envelope,
  onLongPress,
  scrollToItem = () => {},
  navigateToIssueThread,
  onMoreActionsPress,
}) => {
  const {
    chat: { message: msgTheme },
  } = theme;

  const {
    variant,
    userName,
    userNameColor,
    msgTime,
    buttons,
    template,
    isForwarded,
    connectedThread,
    repliedForMessage,
    label,
    actionButton,
    bannerData,
    failedToSend,
    waConfigName,
    tagValue,
    subTagValue,
    channelId,
    generateFileUrlPayload,
    isInternalNote,
    msgType,
    locationData,
    contactData,
  } = useGetMessageData(envelope);

  const { messageCount, getMessageCount } = useGetTotalMessageCount();
  const isOrderTag = isOrderSubTag(subTagValue || '');
  const isPaymentTag = isPaymentSubTag(subTagValue || '');
  const tagType = isOrderTag ? 'order' : isPaymentTag ? 'payment' : '';
  const { quick, more } = useGetTagActions({ channelId, tagType });

  React.useEffect(() => {
    if (connectedThread) {
      const { threadId, timetoken } = connectedThread;
      getMessageCount(threadId, timetoken);
    }
  }, [connectedThread]);

  const renderedComponents = useRenderTemplateUi(
    template,
    bannerData,
    TemplateComponents(variant, onLongPress),
    msgType,
    generateFileUrlPayload,
    locationData,
    contactData
  );

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isInternalNote
            ? msgTheme.background.internalNote
            : failedToSend
              ? msgTheme.background.failure
              : msgTheme.background[variant],
        },
        variant === 'receiver'
          ? { borderBottomLeftRadius: 0 }
          : { borderBottomRightRadius: 0 },
      ]}
    >
      <View style={styles.subContainer}>
        {variant === 'receiver' && (
          <View style={[conversationStyles.flexRowAlCenter]}>
            <Text style={[chatStyles.fontSemiBold12, { color: userNameColor }]}>
              {userName}
            </Text>
            {tagValue && (
              <>
                <Text style={[chatStyles.fontRegular12Secondary]}>{' | '}</Text>
                <MessageTag displayName={tagValue} />
                {subTagValue && <MessageTag displayName={subTagValue} />}
              </>
            )}
          </View>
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
        {repliedForMessage && (
          <ReplyView envelope={repliedForMessage} scrollToItem={scrollToItem} />
        )}
        <MessageLabel text={label} />
        {isInternalNote && <InternalNoteLabel />}
        <View style={{ paddingVertical: 4 }}>{renderedComponents}</View>
        {actionButton && (
          <TouchableOpacity
            onPress={actionButton?.onPress}
            style={[
              styles.waAction,
              actionButton?.color === 'green'
                ? { borderColor: '#6BBE4E' }
                : { borderColor: '#4500ff' },
            ]}
          >
            <Text
              style={[
                actionButton?.color === 'green'
                  ? { color: '#6BBE4E' }
                  : { color: '#4500ff' },
                chatStyles.fontRegular12,
              ]}
            >
              {actionButton?.text}
            </Text>
            <Icon
              {...(actionButton?.color === 'green'
                ? {
                    name: 'checkcircle',
                    type: 'antdesign',
                    color: '#6BBE4E',
                  }
                : {
                    name: 'paper-airplane',
                    type: 'octicon',
                    color: '#4500ff',
                  })}
              style={{ transform: 'translateY(1px)' }}
              size={14}
            />
          </TouchableOpacity>
        )}
        {variant === 'sender' && failedToSend && (
          <View style={[conversationStyles.flexRowAlCenter, styles.failed]}>
            <ChatSVGS.WarningRed
              // @ts-ignore
              height={8}
              width={8}
            />
            <Text style={[chatStyles.fontRegular10Failure]}>
              Failed to send
            </Text>
          </View>
        )}
        <View style={[conversationStyles.flexRowAlCenterJcEnd]}>
          <Text
            style={[chatStyles.fontRegular10Secondary, styles.waConfigName]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {variant === 'receiver' && waConfigName && (
              <>
                <Icon
                  type="feather"
                  name="arrow-down-right"
                  color={theme.text.secondary}
                  size={12}
                />
                {waConfigName}
              </>
            )}
          </Text>
          <Text style={[chatStyles.fontRegular10Secondary]}>
            {variant === 'receiver' && waConfigName && ' | '}
            {msgTime}
          </Text>
        </View>
        {quick.length > 0 && (
          <View style={[conversationStyles.gap8, { marginTop: 12 }]}>
            <View
              style={[
                conversationStyles.flexRowAlCenter,
                conversationStyles.gap8,
                { width: ACTUAL_WIDTH * 0.6 },
              ]}
            >
              {quick.map((item) => (
                <ActionButton key={item.id} {...item} />
              ))}
            </View>
            {more.length > 0 && (
              <ActionButton title="More Actions" onPress={onMoreActionsPress} />
            )}
          </View>
        )}
        {buttons.map(({ text, disabled = false, navigateTo, type }, index) => {
          return (
            <TouchableEvent
              key={index}
              style={[
                conversationStyles.flexRowAlCenterJcCenter,
                styles.actionButton,
              ]}
              onPress={() => {
                if (navigateTo) Linking.openURL(navigateTo);
              }}
              disabled={disabled}
            >
              {type !== TemplateButtonTypeEnum.SYSTEM && (
                <Icon
                  name={
                    type === TemplateButtonTypeEnum.INTERACTIVE
                      ? 'list'
                      : type === TemplateButtonTypeEnum.URL
                        ? 'launch'
                        : 'reply'
                  }
                  type={
                    type === TemplateButtonTypeEnum.INTERACTIVE
                      ? 'feather'
                      : type === TemplateButtonTypeEnum.URL
                        ? 'material'
                        : 'entypo'
                  }
                  size={16}
                  color={
                    disabled ? theme.text.secondary : colors.mountainMeadow
                  }
                />
              )}
              <Text
                style={[
                  chatStyles.fontSemiBold14Highlight,
                  {
                    color: disabled
                      ? theme.text.secondary
                      : colors.mountainMeadow,
                  },
                ]}
              >
                {text}
              </Text>
            </TouchableEvent>
          );
        })}
      </View>
      {!isUndefined(connectedThread) && (
        <Divider style={styles.issueThreadDivider} />
      )}
      {!isUndefined(connectedThread) && (
        <TouchableOpacity
          onPress={() =>
            navigateToIssueThread?.(connectedThread?.threadId || '')
          }
          style={[
            styles.issueThread,
            { backgroundColor: msgTheme.background[variant] },
          ]}
        >
          <Text style={[chatStyles.fontMedium12Secondary]}>
            <Text
              style={[chatStyles.fontMedium14Primary, { letterSpacing: -0.14 }]}
            >
              {`${messageCount} replies `}
            </Text>
            {` Last reply ${displayDateTime(
              connectedThread?.latestMessageTimeToken || '0'
            )}`}
          </Text>
          <Icon
            type={'octicon'}
            name={'link-external'}
            size={14}
            color={theme.text.highlight}
            style={styles.redirectIcon}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const TemplateComponents = (
  variant: MessageVariant,
  onLongPress: () => void
): TemplateComponentsProps => ({
  header: (_: string, text: string) =>
    text.length > 0 ? (
      <Text
        key={'header'}
        style={[
          styles.header,
          styles[`${variant}Header`],
          chatStyles.fontSemiBold14Primary,
        ]}
      >
        {text}
      </Text>
    ) : null,
  image: (templateName: string, text: string, file?: FileParams[]) => (
    <View key={'image'}>
      {text.length > 0 && (
        <Text
          style={[
            styles.header,
            styles[`${variant}Header`],
            chatStyles.fontSemiBold14Primary,
          ]}
        >
          {text}
        </Text>
      )}
      {file?.map(({ link, filename, generateLinkParams }, index) => (
        <ImageView
          key={index}
          link={link}
          filename={filename}
          templateName={templateName}
          generateLinkParams={generateLinkParams}
          onLongPress={onLongPress}
        />
      ))}
    </View>
  ),
  video: (_: string, text: string, file?: FileParams[]) => (
    <View key={'video'}>
      {text.length > 0 && (
        <Text
          style={[
            styles.header,
            styles[`${variant}Header`],
            chatStyles.fontSemiBold14Primary,
          ]}
        >
          {text}
        </Text>
      )}
      {file?.map(({ link }, index) => (
        <VideoView key={index} link={link} />
      ))}
    </View>
  ),
  body: (_: string, text: string) => <MessageBody key={'body'} text={text} />,
  footer: (_: string, text: string) => (
    <MessageBody key={'footer'} text={text} />
  ),
  document: (templateName: string, text: string, file?: FileParams[]) => (
    <View key={'document'}>
      {text.length > 0 && (
        <Text
          style={[
            styles.header,
            styles[`${variant}Header`],
            chatStyles.fontSemiBold14Primary,
          ]}
        >
          {text}
        </Text>
      )}
      {file?.map(({ filename, generateLinkParams, link }, index) => (
        <DocumentView
          key={index}
          filename={filename || templateName}
          link={link}
          onLongPress={onLongPress}
          generateLinkParams={generateLinkParams}
        />
      ))}
    </View>
  ),
  banner: (type: string, text: string) => (
    <Banner key={'banner'} type={type as BannerTypeKeys} timetoken={text} />
  ),
  button: (_x: string, _y: string) => null,
  location: (templateName: string, text: string, files?: FileParams[]) => (
    <View key={'location'}>
      <LocationView
        location={files as LocationItem}
        onLongPress={onLongPress}
        templateName={templateName}
      />
    </View>
  ),
  audio: (templateName: string, text: string, file?: FileParams[]) => (
    <View key={'audio'}>
      {text.length > 0 && (
        <Text
          style={[
            styles.header,
            styles[`${variant}Header`],
            chatStyles.fontSemiBold14Primary,
          ]}
        >
          {text}
        </Text>
      )}
      {file?.map(({ link, filename, generateLinkParams }, index) => (
        <AudioView
          key={index}
          link={link}
          filename={filename || templateName}
          generateLinkParams={generateLinkParams}
          onLongPress={onLongPress}
        />
      ))}
    </View>
  ),
  contact: (templateName: string, text: string, files?: FileParams[]) => {
    const contacts: ContactItem[] = Array.isArray(files)
      ? (files as ContactItem[])
      : files
        ? ([files] as ContactItem[])
        : [];

    return (
      <View key="contact">
        {!!text && (
          <Text
            style={[
              styles.header,
              styles[`${variant}Header`],
              chatStyles.fontSemiBold14Primary,
            ]}
          >
            {text}
          </Text>
        )}

        {contacts.length > 0 && (
          <ContactView
            contacts={contacts}
            onLongPress={onLongPress}
            templateName={templateName}
          />
        )}
      </View>
    );
  },
});

export const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    maxWidth: ACTUAL_WIDTH * 0.7,
    gap: 4,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 1,
    elevation: 1, // For Android
  },
  subContainer: {
    padding: 8,
  },
  body: {
    paddingHorizontal: 4,
    lineHeight: 20,
  },
  header: {
    backgroundColor: '#0000001a',
    margin: -4,
    padding: 8,
  },
  senderHeader: { borderTopLeftRadius: 12, borderTopRightRadius: 12 },
  receiverHeader: { borderRadius: 0 },
  actionButton: {
    borderTopWidth: 1,
    borderTopColor: '#00000029',
    padding: 12,
    gap: 8,
  },
  waAction: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    backgroundColor: '#ffffff',
    borderRadius: 74,
    paddingVertical: 6,
    paddingHorizontal: 12,
    gap: 8,
    alignSelf: 'flex-start',
    marginTop: 12,
    marginBottom: 6,
  },
  issueThreadDivider: {
    height: 2,
    backgroundColor: colors.cloudedPearl,
  },
  issueThread: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 8,
    borderRadius: 12,
  },
  redirectIcon: {
    marginTop: 2,
  },
  failed: {
    paddingVertical: 4,
    gap: 4,
  },
  waConfigName: { flexWrap: 'wrap', flexShrink: 1 },
});

export const MessageTemplate = React.memo(MessageTemplateView);
