import React from 'react';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { StyleSheet, Text } from 'react-native';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { TopHeader } from './TopHeader';
import { CustomerInfoHeader } from './CustomerInfoHeader';

export const WebHomeScreen = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
        paddingHorizontal: 20,
      }}
    >
       {/* @ts-ignore */}
      <View style={{ height: '100%', marginTop: 30 }}>
        <TopHeader />
        <CustomerInfoHeader />
        <View style={styles.flexRow}>
          <Text>This is new Home screen</Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  flexRow: {
    flexDirection: 'row',
    width: '100%',
  },
});
