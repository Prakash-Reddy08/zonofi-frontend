import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from './colors';

interface GradiantButtonProps {
  colors: string[];
  text: string;
  onPress: () => void;
}

export const SmartFilterGradiantButton: React.FC<GradiantButtonProps> = ({
  colors,
  text,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        <Text style={styles.text}>{text}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 12,
    textAlign: 'center',
    color: colors.white,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
  },
  container: {
    paddingVertical: 8,
    borderRadius: 6,
    marginHorizontal: 20,
    marginVertical: 10,
  },
});
