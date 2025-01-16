import {
  TrackEventRequest,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import React, { useCallback } from 'react';
import { GestureResponderEvent, TouchableOpacity } from 'react-native';
import { TouchableOpacityProps } from 'react-native';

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
      console.log('eventType => ', eventType);
      onPress && onPress(event);
      eventType && trackEventAPI({ eventType });
    },
    [onPress, eventType, trackEventAPI]
  );

  return (
    <TouchableOpacity {...props} onPress={handlePress}>
      {children}
    </TouchableOpacity>
  );
};
