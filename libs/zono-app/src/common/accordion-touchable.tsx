import { View } from 'react-native';
import Animated, {
  SharedValue,
  measure,
  runOnUI,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { globalStyles } from '../styles';
import { TouchableOpacity } from 'react-native';

interface AccordionTouchableProps {
  children: React.ReactNode;
  touchableStyle: Object[];
  height: SharedValue<number>;
  open: SharedValue<boolean>;
  animatedRef: React.RefObject<View>;
  sideEffects: () => void;
}
export const AccordionTouchable: React.FC<AccordionTouchableProps> = ({
  children,
  touchableStyle,
  height,
  animatedRef,
  open,
  sideEffects,
}) => {
  return (
    <TouchableOpacity
      onPress={() => {
        if (height.value === 0) {
          runOnUI(() => {
            'worklet';
            const measurement = measure(animatedRef);
            height.value = measurement.height;
          })();
        }
        open.value = !open.value;
        sideEffects();
      }}
      style={touchableStyle}
    >
      {children}
    </TouchableOpacity>
  );
};
