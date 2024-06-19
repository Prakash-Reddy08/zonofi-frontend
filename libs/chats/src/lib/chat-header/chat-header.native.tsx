import React from 'react';
import {
  Dimensions,
  ImageBackground,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ChatPNGS, ChatSVGS } from '../assets';
import { chatStyles } from '../styles';
import { chatHeaderStyles } from './chat-header.styles';
import { ChatHeaderProps } from './chat-header-common';
import { theme, titleTruncate } from '@zonofi/common';
import { camelCase, startCase } from 'lodash';
import { useGetChatHeaderData } from '../hooks';

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  onGoBack,
  onOpenDetails,
}) => {
  const ACTUAL_WIDTH = Dimensions.get('screen').width;
  const { channelName, description } = useGetChatHeaderData();

  return (
    <ImageBackground source={ChatPNGS.BlurryBackground} resizeMode="stretch">
      <StatusBar translucent backgroundColor={'transparent'} />
      <View
        style={[
          chatStyles.flexRowAlCenterJcSpaceBetn,
          chatHeaderStyles.container,
        ]}
      >
        <View
          style={[chatStyles.flexRowAlCenter, chatHeaderStyles.leftSection]}
        >
          <TouchableOpacity onPress={onGoBack}>
            <ChatSVGS.BackIcon />
          </TouchableOpacity>
          <View>
            <Text
              style={[
                chatStyles.fontSemiBold20,
                { color: theme.text.primary, maxWidth: ACTUAL_WIDTH * 0.5 },
              ]}
            >
              {titleTruncate(startCase(camelCase(channelName)), 30)}
            </Text>
            {description && (
              <Text
                style={[
                  chatStyles.fontRegular12,
                  { color: theme.text.secondary },
                ]}
              >
                {description}
              </Text>
            )}
          </View>
        </View>
        <View style={[chatStyles.flexRowAlCenter]}>
          <TouchableOpacity onPress={onOpenDetails}>
            <ChatSVGS.InfoIcon color={theme.text.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};
