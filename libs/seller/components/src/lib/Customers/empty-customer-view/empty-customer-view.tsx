import React, { useContext } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ThemeContext, colors } from '@zonofi/shared';
import { PNGS } from '../../Assets';

export const EmptyCustomerView: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={[
        styles.container,
      ]}
    >
      <View style={styles.column}>
        <Image source={{ uri: PNGS.People }} style={styles.image} />
        <Text style={[styles.text, { color: theme.text.primary }]}>
          No customers added.
        </Text>
        <Text style={[styles.subText, { color: theme.text.secondary }]}>
          Need some content here.
        </Text>
        <TouchableOpacity>
          <Text style={styles.buttonText}>Add Customer</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  column: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  image: {
    width: 64,
    height: 56,
  },
  text: {
    fontWeight: '600',
    fontSize: 16,
    marginTop: 10,
  },
  subText: {
    fontSize: 12,
  },
  buttonText: {
    color: colors.steelBlue.color,
    marginTop: 40,
    fontWeight: '600',
  },
});
export default EmptyCustomerView