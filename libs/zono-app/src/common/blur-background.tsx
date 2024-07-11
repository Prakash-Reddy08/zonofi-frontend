import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { globalStyles } from '../styles';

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
      <View
        style={[
          globalStyles.blurBackgroundStyle,
          styles.absolute,
          { bottom: bottomOffset ? bottomOffset : 0 },
        ]}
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
