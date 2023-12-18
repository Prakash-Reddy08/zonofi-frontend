import React from 'react';
import { Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { ACTUAL_WIDTH } from '../constants';
import { globalStyles } from '../styles';

interface ShimmerTextProps {
  children: JSX.Element;
  visible: boolean;
}
const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const ShimmerText: React.FC<ShimmerTextProps> = ({
  children,
  visible,
}) => {
  return (
    <ShimmerPlaceholder
      visible={visible}
      height={20}
      width={ACTUAL_WIDTH * 0.2}
      style={[globalStyles.borderRd8]}
    >
      {children}
    </ShimmerPlaceholder>
  );
};
