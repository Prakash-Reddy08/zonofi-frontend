import { StyleSheet, TouchableOpacity } from 'react-native';
import { BlurView } from '@react-native-community/blur';

interface BlurBackgroundProps {
  onPress?: () => void;
  bottomOffset?: number;
}
export const BlurBackground: React.FC<BlurBackgroundProps> = ({
  onPress,
  bottomOffset,
}) => {
  return (
    <TouchableOpacity
      style={[styles.absolute, { bottom: bottomOffset ? bottomOffset : 0 }]}
      activeOpacity={1}
      onPress={onPress}
    >
      <BlurView
        style={[styles.absolute, { bottom: bottomOffset ? bottomOffset : 0 }]}
        blurType="dark"
        blurAmount={7}
        reducedTransparencyFallbackColor="white"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
});
