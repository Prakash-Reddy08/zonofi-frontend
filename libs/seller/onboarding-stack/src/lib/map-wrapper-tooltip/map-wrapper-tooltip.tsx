import { OverlayView } from '@react-google-maps/api';
import { fontConfig } from '@zonofi/shared';
import React from 'react';
import { Animated, Text } from 'react-native';

export const MapWrapperTooltip: React.FC<{
  markerCoordinates: google.maps.LatLngLiteral;
  tooltipVisible: boolean;
}> = ({ markerCoordinates, tooltipVisible }) => {
  const getPixelPositionOffset = (width: number, height: number) => ({
    //applying static values, need to revisit this later
    x: -(width + 84),
    y: -(height + 150),
  });

  const opacityAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (tooltipVisible) {
      // Fade in the tooltip when it appears
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
    } else {
      // Fade out the tooltip when it hides
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }).start();
    }
  }, [tooltipVisible]);

  return (
    <OverlayView
      position={markerCoordinates}
      mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
      getPixelPositionOffset={getPixelPositionOffset}
    >
      <Animated.View
        style={{
          position: 'absolute',
          backgroundColor: '#F7F9FD',
          width: 190,
          borderRadius: 6,
          opacity: opacityAnim,
        }}
      >
        <Text
          style={{
            paddingVertical: 8,
            paddingHorizontal: 16,
            ...fontConfig.default.segoeBold,
            fontSize: 16,
          }}
        >
          Move pin to adjust
        </Text>
        <div
          style={{
            position: 'absolute',
            bottom: '-10px', // Adjust the position of the arrow
            left: '50%',
            transform: 'translateX(-50%)',
            width: '20px',
            height: '15px',
            background: '#F7F9FD',
            clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
          }}
        ></div>
      </Animated.View>
    </OverlayView>
  );
};
