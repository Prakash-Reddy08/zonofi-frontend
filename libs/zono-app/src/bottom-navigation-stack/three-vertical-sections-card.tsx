import React from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Divider } from 'react-native-paper';
import _ from 'lodash';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';

interface ThreeVerticalSectionsCardProps {
  firstSection: React.ReactNode;
  secondSection: React.ReactNode;
  thirdSection?: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  border?: boolean;
  containerStyles?: StyleProp<ViewStyle>;
  isShowDefaultContainerStyle?: boolean;
  showShadow?: boolean;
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
  containerStyles,
  isShowDefaultContainerStyle = true,
  showShadow = false,
}) => {
  return (
    <Pressable
      disabled={disabled ? disabled : _.isUndefined(onPress)}
      onPress={onPress}
      style={[
        isShowDefaultContainerStyle && globalStyles.pH12,
        isShowDefaultContainerStyle && globalStyles.pV16,
        globalStyles.mV8,
        globalStyles.borderRd8,
        containerStyles,
        {
          backgroundColor: colors['lightTheme'].secondary,
        },
        UltimateConfig.APP === AppName.ZONO_DIGITAL &&
          showShadow &&
          globalStyles.shadowGrey90Effect,
        border && globalStyles.borderSolid,
        { borderColor: colors['lightTheme'].gainsboro },
      ]}
    >
      {firstSection}
      <Divider style={[globalStyles.divider, globalStyles.mT8]} />
      {secondSection}
      {thirdSection && (
        <>
          <Divider style={[globalStyles.divider, globalStyles.mT8]} />
          {thirdSection}
        </>
      )}
    </Pressable>
  );
};
