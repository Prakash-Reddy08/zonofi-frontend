import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ConsolidatedDataStrip } from './consolidated-data-strip';

export const CompanyHome: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <ScrollView>
      <LinearGradient
        colors={Object.values(theme.linearGradient)}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          flex: 1,
          paddingHorizontal: 15,
          paddingVertical: 8,
        }}
      >
        <ConsolidatedDataStrip />
      </LinearGradient>
    </ScrollView>
  );
};
