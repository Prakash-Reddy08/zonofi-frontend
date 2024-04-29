import React from 'react';
import { TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';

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
        color={
          UltimateConfig.APP === AppName.PHARMCONNECT
            ? colors['lightTheme'].brandiesBlue
            : colors['lightTheme'].primary
        }
        size={ICON_SIZE}
      />
    </TouchableOpacity>
  );
};
