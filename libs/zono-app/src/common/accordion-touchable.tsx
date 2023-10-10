import { StyleProp, View, ViewStyle } from 'react-native';
import { SharedValue, measure, runOnUI } from 'react-native-reanimated';
import { TouchableOpacity } from 'react-native';

interface AccordionTouchableProps {
  children: React.ReactNode;
  touchableStyle: StyleProp<ViewStyle>;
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
