import React from 'react';
import { View } from 'react-native';
import { MsgStats } from '@zonofi/seller-rtk-store';
import {
  GenerateLinkParams,
  MessagePayload,
  useRenderTemplateUi,
} from '@zonofi/common';
import { useGetConversationMessageData } from './hooks';
import { TemplateComponentsCard } from './template-component-card';
import { colors, globalStyles } from '../../../styles';
import { Avatar, Text } from '../../../common';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../../../assets';
import { Strings } from '../../../locales';

export interface ConversationMessageCardProps {
  pubnubMessage: MessagePayload;
  timetoken: string;
  stats?: MsgStats;
  channelId?: string;
  isInternalNote?: boolean;
  isWidgetChat?: boolean;
  message?: {
    text: string;
  };
}

export const ConversationMessageCard: React.FC<
  ConversationMessageCardProps
> = ({
  pubnubMessage,
  timetoken,
  stats,
  channelId,
  isInternalNote,
  isWidgetChat,
  message,
}) => {
  const {
    userId,
    userName,
    msgTime,
    msgType,
    isWhatsapp,
    locationData,
    template,
  } = useGetConversationMessageData({
    pubnubMessage,
    timetoken,
    channelId,
  });

  const renderedComponents = useRenderTemplateUi(
    template,
    null,
    TemplateComponentsCard,
    msgType,
    (mimeType: 'image' | 'document') => ({}) as GenerateLinkParams,
    locationData
  );

  const Badge = ({
    label,
    backgroundColor,
  }: {
    label: string;
    backgroundColor: string;
  }) => (
    <View
      style={[
        globalStyles.pH4,
        globalStyles.pV2,
        globalStyles.borderRd4,
        { backgroundColor },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          { color: colors['lightTheme'].davysGrey },
        ]}
      >
        {label}
      </Text>
    </View>
  );

  return (
    <View style={[globalStyles.mL24, globalStyles.mB10]}>
      <View
        style={[
          globalStyles.pH24,
          globalStyles.pV16,
          globalStyles.borderRd6,
          {
            backgroundColor:
              stats && stats?.error
                ? colors['lightTheme'].blushPeach
                : isInternalNote
                  ? colors['lightTheme'].lightCream
                  : colors['lightTheme'].white,
          },
        ]}
      >
        <View
          style={[
            globalStyles.posAbsolute,
            { left: isWhatsapp ? -24 : -34, top: 8 },
          ]}
        >
          {isWhatsapp ? (
            <SVGS.ConvoWhatsapp width={44} height={44} />
          ) : (
            <Avatar id={userId} title={userName} size={40} />
          )}
        </View>

        <View style={[globalStyles.mL4]}>
          <View style={[globalStyles.mB6, globalStyles.gap2]}>
            <View style={[globalStyles.flexRowAlCenter, globalStyles.gap6]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {userName}
              </Text>
              {isWhatsapp && (
                <Badge
                  label={Strings.CUSTOMER}
                  backgroundColor={colors['lightTheme'].whisperBlue}
                />
              )}

              {isInternalNote && (
                <Badge
                  label={Strings.INTERNAL_NOTE}
                  backgroundColor={colors['lightTheme'].warmSand}
                />
              )}
            </View>
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].dimGray },
              ]}
            >
              {msgTime}
            </Text>
          </View>
          {isInternalNote || isWidgetChat ? (
            <View>
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {message?.text}
              </Text>
            </View>
          ) : (
            renderedComponents
          )}

          {stats && stats?.error && (
            <View
              style={[
                globalStyles.flexRowAlCenter,
                globalStyles.mT10,
                globalStyles.gap4,
              ]}
            >
              <Icon
                type={'material'}
                name={'info'}
                color={colors['lightTheme'].red70Opacity}
                size={16}
              />

              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  { color: colors['lightTheme'].red70Opacity },
                ]}
              >
                {`${Strings.MESSAGE_FAILED} : `}
                <Text style={[globalStyles.ttHovesMedium14]}>
                  {stats?.error?.description}
                </Text>
              </Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};
