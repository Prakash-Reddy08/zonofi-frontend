import { StyleSheet, TouchableOpacity } from 'react-native';
import { BlurView } from '@react-native-community/blur';

interface BlurBackgroundProps {
  onPress?: () => void;
}
export const BlurBackground: React.FC<BlurBackgroundProps> = ({ onPress }) => {
  return (
    <TouchableOpacity
      style={styles.absolute}
      activeOpacity={1}
      onPress={onPress}
    >
      <BlurView
        style={styles.absolute}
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
    bottom: 0,
    right: 0,
  },
});
