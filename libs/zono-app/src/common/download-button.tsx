import React from 'react';
import { TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';

interface DownloadButtonProps {
  onPressDownload: () => void;
}
const ICON_SIZE = 15;

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  onPressDownload,
}) => {
  return (
    <TouchableOpacity
      onPress={onPressDownload}
      style={[
        globalStyles.p5,
        globalStyles.borderRd15,
        {
          backgroundColor: colors['lightTheme'].brandiesBlue10PercentOpacity,
        },
      ]}
    >
      <Icon
        name="download"
        type="feather"
        color={colors['lightTheme'].brandiesBlue}
        size={ICON_SIZE}
      />
    </TouchableOpacity>
  );
};
