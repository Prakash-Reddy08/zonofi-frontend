import React from 'react';
import { TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Divider } from 'react-native-paper';
import _ from 'lodash';

interface ThreeVerticalSectionsCardProps {
  firstSection: React.ReactNode;
  secondSection: React.ReactNode;
  thirdSection: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
}

export const ThreeVerticalSectionsCard: React.FC<
  ThreeVerticalSectionsCardProps
> = ({
  firstSection,
  secondSection,
  thirdSection,
  onPress,
  disabled = false,
}) => {
  return (
    <TouchableOpacity
      disabled={disabled ? disabled : _.isUndefined(onPress)}
      onPress={onPress}
      style={[
        globalStyles.pH12,
        globalStyles.pV16,
        globalStyles.mV12,
        globalStyles.borderRd8,
        {
          backgroundColor: colors['lightTheme'].secondary,
        },
      ]}
    >
      {firstSection}
      <Divider style={globalStyles.divider} />
      {secondSection}
      <Divider style={globalStyles.divider} />
      {thirdSection}
    </TouchableOpacity>
  );
};
