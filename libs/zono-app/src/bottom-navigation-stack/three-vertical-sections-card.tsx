import React from 'react';
import { Pressable } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Divider } from 'react-native-paper';
import _ from 'lodash';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';

interface ThreeVerticalSectionsCardProps {
  firstSection: React.ReactNode;
  secondSection: React.ReactNode;
  thirdSection: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  border?: boolean;
}

export const ThreeVerticalSectionsCard: React.FC<
  ThreeVerticalSectionsCardProps
> = ({
  firstSection,
  secondSection,
  thirdSection,
  onPress,
  disabled = false,
  border = false,
}) => {
  return (
    <Pressable
      disabled={disabled ? disabled : _.isUndefined(onPress)}
      onPress={onPress}
      style={[
        globalStyles.pH12,
        globalStyles.pV16,
        globalStyles.mV8,
        globalStyles.borderRd8,
        {
          backgroundColor: colors['lightTheme'].secondary,
        },
        UltimateConfig.APP === AppName.ZONO_DIGITAL &&
          border &&
          globalStyles.shadowGrey90Effect,
        border && globalStyles.borderSolid,
        { borderColor: colors['lightTheme'].gainsboro },
      ]}
    >
      {firstSection}
      <Divider style={[globalStyles.divider, globalStyles.mT10]} />
      {secondSection}
      <Divider style={[globalStyles.divider, globalStyles.mT10]} />
      {thirdSection}
    </Pressable>
  );
};
