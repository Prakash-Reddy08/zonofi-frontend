import React from 'react';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { displayDateTime, isOwnMessage } from '@zonofi/pubnub-common';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import {
  MessageEnvelope,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { SVGS } from '../../assets';

interface Props {
  isOwn: boolean;
  text: string;
  latestTimeToken?: string;
  fname?: string;
  isEdit: boolean;
  isShowTime?: boolean;
  replyMessageEnvelope?: MessageEnvelope | undefined;
  isForwarded?: boolean;
}

export const TextMessage: React.FC<Props> = ({
  isOwn,
  text,
  fname,
  latestTimeToken,
  isEdit,
  isShowTime = true,
  replyMessageEnvelope,
  isForwarded,
}) => {
  const part = isOwn ? 'right' : 'left';
  const isReplyMessageExist = !isEmpty(replyMessageEnvelope);
  const replyText = replyMessageEnvelope?.message?.text;
  const currentChannel = useAppSelector(getCurrentChannel);
  const isReplyMessageOwn = isOwnMessage(
    replyMessageEnvelope?.message?.sId,
    currentChannel
  );

  const replyMessageTitle = isReplyMessageOwn
    ? Strings.YOU
    : replyMessageEnvelope?.message?.user?.fName || '-';
  return (
    <View
      style={[
        globalStyles.gap4,
        globalStyles.chatBox,
        isOwn ? globalStyles.chatBoxRight : globalStyles.chatBoxLeft,
        {
          maxWidth: ACTUAL_WIDTH * 0.8,
        },
      ]}
    >
      {isForwarded && (
        <View style={[globalStyles.flexRow]}>
          <SVGS.ForwardGray />
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              {
                color: colors['lightTheme'].textSecondary,
                fontStyle: 'italic',
              },
            ]}
          >
            {Strings.FORWARDED}{' '}
          </Text>
        </View>
      )}
      {isReplyMessageExist && (
        <View
          style={[
            globalStyles.m2,
            globalStyles.borderRd4,
            globalStyles.p4,
            {
              borderLeftWidth: 2,
              borderLeftColor: colors['lightTheme'].lynxBlue,
              backgroundColor: colors['lightTheme'].grey25Opacity,
            },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.pH16,
              { color: colors['lightTheme'].secondaryTextBlack },
            ]}
          >
            {replyMessageTitle}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              globalStyles.ttHovesRegular16,
              { color: colors['lightTheme'].textPrimaryGrey },
            ]}
          >
            {replyText}
          </Text>
        </View>
      )}
      {!isOwn && fname && (
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].chat[part].headerName },
          ]}
        >
          {fname}
        </Text>
      )}
      <Text
        style={[
          globalStyles.ttHovesRegular16,
          { color: colors['lightTheme'].chat[part].text },
        ]}
      >
        {text}
      </Text>
      {isShowTime && (
        <Text
          style={[
            globalStyles.ttHovesRegular14,
            globalStyles.alignSelfFlexEnd,
            globalStyles.mT12,
            { color: colors['lightTheme'].chat[part].time },
          ]}
        >
          {displayDateTime(latestTimeToken || '0', 'time')}
        </Text>
      )}
    </View>
  );
};
