import { TrackEventType } from '@zonofi/seller-rtk-store';
import _, { isUndefined } from 'lodash';
import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { TouchableEvent } from '../common';
import { colors, globalStyles } from '../styles';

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
  eventType?: TrackEventType;
  needBackgroundConatiner?: boolean;
}

export const ThreeVerticalSectionsCard: React.FC<
  ThreeVerticalSectionsCardProps
> = ({
  firstSection,
  secondSection,
  thirdSection,
  onPress,
  disabled = false,
  containerStyles,
  isShowDefaultContainerStyle = true,
  eventType,
  needBackgroundConatiner = true,
}) => {
  return (
    <TouchableEvent
      activeOpacity={0.8}
      disabled={disabled ? disabled : isUndefined(onPress)}
      onPress={onPress}
      eventType={eventType}
      style={[
        isShowDefaultContainerStyle && globalStyles.pH12,
        isShowDefaultContainerStyle && globalStyles.pV16,
        globalStyles.mV8,
        globalStyles.borderRd8,
        containerStyles,
        {
          backgroundColor: needBackgroundConatiner
            ? colors['lightTheme'].secondary
            : colors['lightTheme'].transparent,
        },
      ]}
    >
      {firstSection}
      {secondSection}
      {thirdSection && thirdSection}
    </TouchableEvent>
  );
};
