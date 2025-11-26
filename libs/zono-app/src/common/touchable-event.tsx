import { useCallback, forwardRef } from 'react';
import {
  GestureResponderEvent,
  TouchableOpacity,
  View,
  Platform,
  TouchableOpacityProps,
} from 'react-native';
import { globalStyles } from '../styles';
import {
  TrackEventRequest,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';

interface TouchableEventProps
  extends TouchableOpacityProps,
    Partial<TrackEventRequest> {}

export const TouchableEvent = forwardRef<View, TouchableEventProps>(
  ({ children, onPress, eventType, ...props }, ref) => {
    const [trackEventAPI] = useTrackEventMutation();

    const handlePress = useCallback(
      (event: GestureResponderEvent) => {
        onPress && onPress(event);
        eventType &&
          trackEventAPI({ eventType: `${Platform.OS}_${eventType}` });
      },
      [onPress, eventType, trackEventAPI]
    );

    return (
      <TouchableOpacity
        {...props}
        ref={ref}
        onPress={handlePress}
        activeOpacity={0.7}
        hitSlop={globalStyles.hitSlopStyle}
      >
        {children}
      </TouchableOpacity>
    );
  }
);
