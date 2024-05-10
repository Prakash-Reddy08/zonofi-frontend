import React from 'react';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { displayDateTime } from '@zonofi/pubnub-common';
import { ACTUAL_WIDTH } from '../../constants';

interface Props {
  isOwn: boolean;
  text: string;
  latestTimeToken?: string;
  fname?: string;
  isEdit: boolean;
  isShowTime?: boolean;
}

export const TextMessage: React.FC<Props> = ({
  isOwn,
  text,
  fname,
  latestTimeToken,
  isEdit,
  isShowTime = true,
}) => {
  const part = isOwn ? 'right' : 'left';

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
