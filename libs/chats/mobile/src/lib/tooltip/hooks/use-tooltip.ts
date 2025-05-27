import { useFocusEffect } from '@react-navigation/native';
import React, { useLayoutEffect } from 'react';
import { View } from 'react-native';
import { ACTUAL_WIDTH } from '../../styles';

export const useTooltip = (isShowToolTip = true) => {
  const ref = React.useRef<View>(null);
  const [showToolTip, setShowToolTip] = React.useState(false);
  const [tooltipPosition, setToolTipPosition] = React.useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  }>({
    top: 40,
    left: ACTUAL_WIDTH * 0.67,
    width: 200,
    height: 50,
  });

  useFocusEffect(
    React.useCallback(() => {
      setShowToolTip(isShowToolTip);

      const timeout = setTimeout(() => {
        setShowToolTip(false);
      }, 4000);

      return () => {
        clearTimeout(timeout);
      };
    }, [isShowToolTip])
  );

  useLayoutEffect(() => {
    onLayout();
  }, []);

  const onLayout = React.useCallback(() => {
    ref.current?.measureInWindow((x, y, width: number, height: number) => {
      setToolTipPosition({
        left: x,
        top: y,
        width: width,
        height: height,
      });
    });
  }, []);

  const onClose = React.useCallback(() => {
    setShowToolTip(false);
  }, []);

  return React.useMemo(
    () => ({
      ref,
      onClose,
      onLayout,
      showToolTip,
      tooltipPosition,
    }),
    [onClose, onLayout, showToolTip, tooltipPosition]
  );
};
