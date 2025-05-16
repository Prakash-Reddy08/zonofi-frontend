import React from 'react';
import { TrackEventType } from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../styles';
import { GradientButton } from './gradient-button';

interface QuantityButtonProps {
  type: 'minus' | 'plus';
  isMoq: boolean;
  isLoading: boolean;
  onPress: () => void;
  eventType?: TrackEventType;
}

export const QuantityButton: React.FC<QuantityButtonProps> = ({
  type,
  isMoq,
  isLoading,
  onPress,
  eventType,
}) => {
  return (
    <GradientButton
      onPress={onPress}
      text=""
      eventType={eventType}
      icon={
        <Icon
          name={type}
          type="antdesign"
          color={
            isLoading || isMoq
              ? colors['lightTheme'].silverSand
              : colors['lightTheme'].white
          }
          size={21}
        />
      }
      containerStyle={[
        globalStyles.padding7,
        globalStyles.borderRd3,
        globalStyles.alignItemsCenter,
        globalStyles.pV3,
        {
          borderWidth: 1,
          borderColor: colors['lightTheme'].transparent,
          borderRadius: 50,
        },
      ]}
      gradientColor={[colors['lightTheme'].black, colors['lightTheme'].black]}
      disabled={isLoading || isMoq}
    />
  );
};
