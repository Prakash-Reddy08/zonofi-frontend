import { View } from 'react-native';
import Animated, {
  Easing,
  SharedValue,
  useAnimatedStyle,
  useDerivedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { globalStyles } from '../styles';

interface AccordionTProps {
  children: React.ReactNode;
  height: SharedValue<number>;
  open: SharedValue<boolean>;
  animatedRef: React.RefObject<View>;
}
export const AccordionT: React.FC<AccordionTProps> = ({
  children,
  animatedRef,
  open,
  height,
}) => {
  const progress = useDerivedValue(() =>
    open.value
      ? withSpring(1)
      : withTiming(0, { duration: 400, easing: Easing.linear })
  );
  const animatedStyle = {
    collapse: useAnimatedStyle(() => {
      return {
        height: 1 + height.value * progress.value,
        opacity: progress.value,
      };
    }, [height]),
  };
  return (
    <Animated.View
      style={[
        animatedStyle.collapse,
        {
          overflow: 'hidden',
        },
      ]}
    >
      <View
        ref={animatedRef}
        collapsable={false}
        style={[globalStyles.posAbsolute, globalStyles.width100]}
      >
        {children}
      </View>
    </Animated.View>
  );
};
