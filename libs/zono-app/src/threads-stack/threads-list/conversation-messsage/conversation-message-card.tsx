import React from 'react';
import { View } from 'react-native';
import { MsgStats } from '@zonofi/seller-rtk-store';
import { MessagePayload, useRenderTemplateUi } from '@zonofi/common';
import { useGetConversationMessageData } from './hooks';
import { TemplateComponentsCard } from './template-component-card';
import { colors, globalStyles } from '../../../styles';
import { Avatar, Text } from '../../../common';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../../../assets';
import { Strings } from '../../../locales';

export interface ConversationMessageCardProps {
  message: MessagePayload;
  timetoken: string;
  stats?: MsgStats;
  channelId?: string;
}

export const ConversationMessageCard: React.FC<
  ConversationMessageCardProps
> = ({ message, timetoken, stats, channelId }) => {
  const { userId, userName, msgTime, isWhatsapp, template } =
    useGetConversationMessageData({ message, timetoken, channelId });

  const renderedComponents = useRenderTemplateUi(
    template,
    null,
    TemplateComponentsCard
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
                <View
                  style={[
                    globalStyles.p4,
                    globalStyles.borderRd4,
                    { backgroundColor: colors['lightTheme'].whisperBlue },
                  ]}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      { color: colors['lightTheme'].davysGrey },
                    ]}
                  >
                    {Strings.CUSTOMER}
                  </Text>
                </View>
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
          {renderedComponents}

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
