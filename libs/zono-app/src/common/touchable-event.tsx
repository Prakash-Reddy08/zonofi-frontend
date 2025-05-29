import {
  TrackEventRequest,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import React, { useCallback } from 'react';
import { GestureResponderEvent, TouchableOpacity } from 'react-native';
import { TouchableOpacityProps, Platform } from 'react-native';
import { globalStyles } from '../styles';

interface TouchableEventProps
  extends TouchableOpacityProps,
    Partial<TrackEventRequest> {}

export const TouchableEvent: React.FC<TouchableEventProps> = ({
  children,
  onPress,
  eventType,
  ...props
}) => {
  const [trackEventAPI] = useTrackEventMutation();

  const handlePress = useCallback(
    (event: GestureResponderEvent) => {
      onPress && onPress(event);
      eventType && trackEventAPI({ eventType: `${Platform.OS}_${eventType}` });
    },
    [onPress, eventType, trackEventAPI]
  );

  return (
    <TouchableOpacity
      {...props}
      onPress={handlePress}
      activeOpacity={0.7}
      hitSlop={globalStyles.hitSlopStyle}
    >
      {children}
    </TouchableOpacity>
  );
};
