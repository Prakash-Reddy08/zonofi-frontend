import React from 'react';
import sampleData from './message-data.json';
import { theme } from '@zonofi/common';
import {
  TemplateComponentsProps,
  renderComponent,
  replacePlaceholders,
} from './message-template-common';
import { Image, View, Text, TouchableOpacity } from 'react-native';
import { messageTemplateStyles } from './message-template.styles';
import { chatStyles } from '../styles';
import { Avatar } from '../avatar';
import { ChatSVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { MessageEnvelope } from '../schema';
import { useGetMessageData } from '../hooks';

export const MessageTemplate: React.FC = () => {
  const envelope = sampleData as unknown as MessageEnvelope;
  const { message: msgTheme } = theme;
  const {
    variant,
    userId,
    userName,
    avatarVariant,
    userNameColor,
    components,
    seen,
    delivered,
    msgTime,
    buttons,
  } = useGetMessageData(envelope);

  return (
    <View style={[chatStyles.flexRowAlEnd]}>
      <Avatar
        id={userId}
        title={userName}
        variant={avatarVariant}
        size="mini"
      />
      <View
        style={[
          messageTemplateStyles.container,
          messageTemplateStyles[variant],
          { backgroundColor: msgTheme.background[variant] },
        ]}
      >
        {variant === 'receiver' && (
          <Text
            style={[
              chatStyles.fontSemiBold12,
              messageTemplateStyles.userName,
              { color: userNameColor },
            ]}
          >
            {userName}
          </Text>
        )}
        {components.map((component) =>
          renderComponent(component, TemplateComponents)
        )}
        <View
          style={[chatStyles.flexRowAlCenter, messageTemplateStyles.footer]}
        >
          <ChatSVGS.Eye height={6} width={12} />
          <Text
            style={[chatStyles.fontRegular10, { color: theme.text.secondary }]}
          >
            {`${seen}/${delivered}`}
          </Text>
          <Icon
            name="dot-single"
            type="entypo"
            size={12}
            color={theme.text.secondary}
          />
          <Text
            style={[chatStyles.fontRegular10, { color: theme.text.secondary }]}
          >
            {msgTime}
          </Text>
        </View>
        {buttons.map((x) => {
          return (
            <TouchableOpacity
              style={[
                chatStyles.flexRowAlCenterJcCenter,
                messageTemplateStyles.actionButton,
              ]}
            >
              <Text
                style={[
                  chatStyles.fontSemiBold14,
                  { color: theme.text.highlight },
                ]}
              >
                {x.text}
              </Text>
              {x.url && (
                <Icon
                  name="external-link"
                  type="feather"
                  size={14}
                  color={theme.text.highlight}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const TemplateComponents: TemplateComponentsProps = {
  header: ({ text = '', parameters = [] }) => {
    const result = replacePlaceholders(text, parameters);
    return (
      <Text
        style={[
          messageTemplateStyles.footer,
          chatStyles.fontSemiBold14,
          {
            color: theme.text.primary,
          },
        ]}
      >
        {result}
      </Text>
    );
  },
  image: ({ parameters = [] }) => {
    return (
      <Image
        source={{ uri: parameters?.[0] }}
        style={messageTemplateStyles.image}
        resizeMode="cover"
        alt={parameters?.[1] || 'template'}
      />
    );
  },
  body: ({ text = '', parameters = [] }) => {
    const result = replacePlaceholders(text, parameters);

    const parseText = (): React.ReactNode[] => {
      const parts = result.split(/(\*.*?\*)/g);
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
          messageTemplateStyles.body,
          chatStyles.fontRegular14,
          {
            color: theme.text.primary,
          },
        ]}
      >
        {parseText()}
      </Text>
    );
  },
};
