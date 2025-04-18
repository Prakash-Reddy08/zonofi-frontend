import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Divider } from '.';

interface MediaReferencesProps {
  title?: string;
  actionText?: string;
  onActionPress: () => void;
  containerStyle?: object;
  titleStyle?: object;
  actionStyle?: object;
}

export const MediaReferences: React.FC<MediaReferencesProps> = ({
  title = 'References',
  actionText = 'View',
  onActionPress,
  containerStyle = {},
  titleStyle = {},
  actionStyle = {},
}) => {
  return (
    <View
      style={[
        globalStyles.p12,
        globalStyles.borderRd12,
        globalStyles.mT16,
        globalStyles.mH16,
        { backgroundColor: colors['lightTheme'].white },
        containerStyle,
      ]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].black },
            titleStyle,
          ]}
        >
          {title}
        </Text>

        <TouchableOpacity
          activeOpacity={0.7}
          hitSlop={globalStyles.hitSlopStyle}
          onPress={onActionPress}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].brandiesBlue },
              actionStyle,
            ]}
          >
            {actionText}
          </Text>
        </TouchableOpacity>
      </View>
      <Divider
        style={[
          globalStyles.mV12,
          { backgroundColor: colors['lightTheme'].mistGray },
        ]}
      />
    </View>
  );
};
