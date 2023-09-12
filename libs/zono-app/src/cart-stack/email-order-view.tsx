import React from 'react';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';

interface EmailOrderViewProps {}
export const EmailOrderView: React.FC<EmailOrderViewProps> = () => {
  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].tertiary },
      ]}
    >
      <Text>Email Order View</Text>
    </View>
  );
};
