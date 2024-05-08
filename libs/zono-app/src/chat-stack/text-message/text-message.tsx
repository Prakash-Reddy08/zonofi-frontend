import React from 'react';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { displayDateTime } from '@zonofi/pubnub-common';

interface Props {
  isOwn: boolean;
  text: string;
  latestTimeToken: string;
  fname?: string;
  isEdit: boolean;
}

export const TextMessage: React.FC<Props> = ({
  isOwn,
  text,
  fname,
  latestTimeToken,
  isEdit,
}) => {
  const part = isOwn ? 'right' : 'left';

  return (
    <View
      style={[
        globalStyles.gap4,
        isOwn ? globalStyles.mBoxRight : globalStyles.mBoxLeft,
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
      <Text
        style={[
          globalStyles.ttHovesRegular14,
          { color: colors['lightTheme'].chat[part].time },
        ]}
      >
        {displayDateTime(latestTimeToken || '0', 'short')}
      </Text>
    </View>
  );
};

