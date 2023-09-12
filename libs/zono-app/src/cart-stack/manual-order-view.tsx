import React from 'react';
import { ScrollView, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { View } from 'react-native';

interface ManualOrderViewProps {}
export const ManualOrderView: React.FC<ManualOrderViewProps> = () => {
  return (
    <ScrollView contentContainerStyle={[globalStyles.mH12]}>
      <View
        style={[
          globalStyles.borderRd8,
          globalStyles.p12,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        <Text
          style={[
            globalStyles.poppinBold16,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          Manual Order
        </Text>
      </View>
    </ScrollView>
  );
};
